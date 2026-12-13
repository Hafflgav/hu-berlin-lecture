#!/usr/bin/env bash
# Maintainers only: regenerates docs/img by running the whole workshop on a scratch copy of this folder.
# Needs Docker, JDK 21 or newer, Node 22 or newer and the Camunda Desktop Modeler 5.54.
#   MODELER       path to the Modeler executable (default: the macOS app in /Applications)
#   MVN_SETTINGS  a settings.xml for Maven, if your ~/.m2/settings.xml routes downloads through a mirror you cannot reach
#   OUT           where the pictures go (default: ../../docs/img)
#   FROM, WORK    resume after a failure: FROM=2 WORK=<the scratch folder the failed run printed> starts at block 2
# Stops and resets the workshop stacks (docker compose down -v): run it on a machine without workshop data you need.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
ws=$(cd "$here/../.." && pwd)
out=${OUT:-$ws/docs/img}
work=${WORK:-$(mktemp -d)}
start_at=${FROM:-0}
mvn=("$work/mvnw" -B -q)
if [ -n "${MVN_SETTINGS:-}" ]; then mvn+=(-s "$MVN_SETTINGS"); fi

mkdir -p "$out"
if [ -z "${WORK:-}" ]; then
  cp -R "$ws/pom.xml" "$ws/mvnw" "$ws/.mvn" "$ws/trip-app" "$ws/traffic-generator" "$ws/solutions" "$work/"
  rm -rf "$work/trip-app/target" "$work/traffic-generator/target"
fi
echo "Scratch folder: $work"
process_dir="$work/trip-app/src/main/resources/process"
state="$work/state.json"
profile="$work/modeler-profile"

cleanup() {
  pkill -f "$work/trip-app/target/classes" 2>/dev/null || true
  pkill -f "$work/traffic-generator/target/classes" 2>/dev/null || true
}
trap cleanup EXIT

step() { printf '\n== %s\n' "$*"; }
from() { [ "$1" -ge "$start_at" ]; }

start_app() {
  (cd "$work" && "${mvn[@]}" -pl trip-app spring-boot:run > "$work/app.log" 2>&1) &
  app_pid=$!
  for _ in $(seq 1 180); do
    if [ "$(grep -c 'Starting job worker' "$work/app.log" 2>/dev/null || true)" -ge 4 ]; then return 0; fi
    sleep 1
  done
  echo "The trip app did not start, see $work/app.log" >&2
  exit 1
}

stop_app() {
  pkill -f "$work/trip-app/target/classes" || true
  wait "$app_pid" 2>/dev/null || true
  cp "$work/app.log" "$work/app-$1.log"
}

if from 0; then
  step "Block 0: fresh light stack, deploy the stub from the Modeler"
  (cd "$ws/stack" && docker compose -f docker-compose-optimize.yaml down -v && docker compose down -v && docker compose up -d --wait)
  node "$here/shoot-modeler.mjs" block0 "$process_dir" "$out" "$profile"
fi

if from 1; then
  step "Block 1: link the form, deploy, request and approve a trip"
  start_app
  node "$here/shoot-modeler.mjs" block1 "$process_dir" "$out" "$profile"
  node "$here/shoot-web.mjs" block1 "$out" "$state"
  stop_app block1
fi

if from 2; then
  step "Block 2: catch up with the finished worker"
  (cd "$work" && "${mvn[@]}" -pl trip-app antrun:run@catch-up -Dblock=2)
  start_app
  node "$here/shoot-web.mjs" block2 "$out" "$state"
  stop_app block2
fi

if from 3; then
  step "Block 3: catch up with the finished model"
  (cd "$work" && "${mvn[@]}" -pl trip-app antrun:run@catch-up -Dblock=3)
  start_app
  node "$here/shoot-modeler.mjs" block3 "$process_dir" "$out" "$profile"
  node "$here/shoot-web.mjs" block3 "$out" "$state"
  stop_app block3
fi

if from 4; then
  step "Block 4: switch to the stack with Optimize, keep the data, generate trips"
  (cd "$ws/stack" && docker compose down && docker compose -f docker-compose-optimize.yaml up -d --wait)
  versions=$(curl -s -X POST localhost:8080/v2/process-definitions/search -H 'Content-Type: application/json' \
    -d '{"filter":{"processDefinitionId":"business-trip"}}' | grep -o '"version":[0-9]*' | wc -l | tr -d ' ')
  echo "Versions of business-trip after the switch: $versions"
  if [ "$versions" -lt 3 ]; then echo "The deployed versions did not survive the switch" >&2; exit 1; fi
  (cd "$work" && "${mvn[@]}" -pl traffic-generator spring-boot:run > "$work/generator.log" 2>&1) &
  generator_pid=$!
  until grep -q 'All 300 trips are started' "$work/generator.log"; do sleep 5; done
  sleep 90 # Optimize imports in the background: give the last trips time to arrive
  node "$here/shoot-optimize.mjs" "$out"
  sleep 10 # lets the retried airline bookings finish
  pkill -f "$work/traffic-generator/target/classes" || true
  wait "$generator_pid" 2>/dev/null || true
fi

step "Model pictures"
node "$here/render-bpmn.mjs" "$out"

echo
echo "Done. Logs of the app and the generator: $work"
