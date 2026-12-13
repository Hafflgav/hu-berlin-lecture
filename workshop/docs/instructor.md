# Instructor notes

For whoever runs the workshop. Students do not need this page.

## Timeline

| Minutes | Block | Students | Instructor |
|---:|---|---|---|
| 0 to 5 | Kick-off | Find a partner | The story, the four blocks, pairs (one types, both think, at least one coder per pair), help in the chat, catch-up |
| 5 to 12 | [0 Check in](0-setup.md) | Stack, app, Modeler, first deploy | Watch the chat. Most problems are ports, Docker memory or a Maven mirror: [troubleshooting](troubleshooting.md) |
| 12 to 30 | [1 Request and approve](1-request-and-approve.md) | Link the form, request, approve, follow it in Operate | Show the Operate incident when the first pairs get there |
| 30 to 33 | Checkpoint | Compare with your screen | Share the expected Operate screen. Pairs with the stack with Optimize start the traffic generator now (the end of block 1 tells them), so their trips are there in block 4 |
| 33 to 53 | [2 Book the hotel](2-book-the-hotel.md) | Write the worker, retry, Paris | Remind them to restart the app. Code the worker live for those who follow |
| 53 to 63 | [3 No hotel](3-no-hotel.md) | Boundary event, compensation | Discuss why cancelling in Operate does not cancel the flight |
| 63 to 77 | [4 A month of trips](4-optimize.md) | Optimize | Show Optimize on your screen; pairs with their own Optimize follow on theirs. Collect answers in the chat |
| 77 to 85 | Debrief | | The table below, then reveal [PATTERNS.md](../traffic-generator/PATTERNS.md) |

Behind schedule? Show block 3 instead of letting pairs build it, and keep block 4 to the instant dashboard and the task analysis. Ahead of schedule? Point fast pairs to the [extras](extras.md).

## Before the lecture

- **A week ahead:** send the repository link and ask everyone to finish [Check your setup](../README.md#check-your-setup-before-the-lecture) by the day before. Ask them to report problems in the course chat before the lecture, not during it.
- **The day before:** run the workshop once yourself on the light stack (blocks 0 to 3 take about 25 minutes with the catch-up commands) and once block 4 on the stack with Optimize. Pull the images, so nothing downloads during the session.
- **30 minutes before:** on your laptop, start the stack with Optimize and the traffic generator:
  ```bash
  docker compose -f stack/docker-compose-optimize.yaml up -d --wait
  ./mvnw -pl traffic-generator spring-boot:run
  ```
  The generator needs about 4 minutes for its 300 trips and then keeps its workers running; leave it on until the end. It deploys its own process, `business-trip-sim`, so it never takes the students' jobs or tasks, and you can still show blocks 1 to 3 on the same stack.
- **Open in tabs:** Operate, Tasklist, Optimize (logged in), the Modeler with the process, the IDE with the trip app, this repository.
- **Teams:** test sharing a single window, so the chat stays visible to you.

## What students run into

| Symptom | Cause | Fix |
|---|---|---|
| `port is already allocated` or `Ports are not available` | Another program or an old stack on 8080 | [Troubleshooting](troubleshooting.md#docker-and-the-stack) |
| Maven downloads hang | A `settings.xml` from a job routes downloads through an unreachable mirror | `-s empty-settings.xml`, see troubleshooting |
| The task in Tasklist has no form | The trip started on version 1, before the form was linked | Start a new trip after deploying version 2 |
| `FORM_NOT_FOUND` incident at *Approve trip* | The process was deployed without its forms | Deploy the whole project, then **Retry** |
| The retry in block 2 fails again | The app still runs the old code | Restart the app |
| Block 3: the Paris trip still has an incident | The boundary event floats next to the task instead of on its edge | Drop it again exactly on the edge |
| Optimize shows nothing | The light stack runs, or the import has not caught up | Use the stack with Optimize; wait a minute |
| Tasklist shows tasks without a form, Operate shows hundreds of trips | The traffic generator runs since the checkpoint | Leave the *Business trip (simulated)* tasks alone; filter Operate by *Business trip* |

## Debrief

Go through the four places from the lecture, one line each:

| In the lecture | Who showed it | Who fixes it |
|---|---|---|
| State gets lost | Operate: the second trip waits in *Approve trip*, even when the app is stopped | Nobody needs to: the engine keeps it |
| Retries are missing | Operate: the incident after three attempts, and the retry | The engine retries; a person decides when to give up |
| No way back | Operate: the path through *Trip cancelled* and *Cancel flight* | The model; cancelling by hand does not undo anything |
| No overview | Optimize: Paris causes most cancellations and the slowest bookings | The process owner, with data instead of a gut feeling |

Then open [PATTERNS.md](../traffic-generator/PATTERNS.md): it lists what the generator hid in the data. Ask which patterns the room found and which they missed.

## Questions you may get

- **Why does the incident take 20 seconds?** The model gives every job 3 retries, and `application.yaml` makes the engine wait 10 seconds between two attempts (`retry-backoff: PT10S`). Without that line it would retry at once.
- **Why cancel the stuck Paris trip in block 3 instead of moving it to version 3?** Operate can migrate a running trip to a newer version (**Migrate**). Tested on 8.10.13: after migrating the stuck version 2 trip to version 3 and retrying it, the trip ends in *Trip cancelled*, but *Cancel flight* does not run, so the flight booked under version 2 stays booked. The way back does not survive the migration. Cancelling is the honest option in the workshop; migration is a topic of its own.
- **What is the difference between a BPMN error and a job error?** Extra [E2](extras.md#e2-not-every-error-deserves-a-retry) ends with a table of the three answers a worker can give.

## Fallbacks

- **No Docker on a laptop:** the [SaaS fallback](0-setup-saas.md), or the partner's laptop. One working setup per pair is enough.
- **Optimize too heavy for the laptops:** everyone follows block 4 on your screen. Only the instructor laptop needs the stack with Optimize.
- **The build fails on a laptop:** the pair works on the other laptop; the catch-up commands get everyone back on track at the start of each block.

## Regenerating the pictures

`scripts/screenshots/shoot-all.sh` runs the whole workshop against both stacks and writes every picture in `docs/img/`, see the comments at the top of the script. It needs Docker, Node 22 or newer and the Desktop Modeler, and it resets the workshop stacks.

## Open points

- Prework mail: channel and date (proposal: send about 18 December, setup done by 2 January).
- A dry run on a Windows laptop with 8 GB of RAM. CI only builds the Maven project on Windows.
- The SaaS fallback is not rehearsed with a fresh trial: the Optimize import delay and the default variable filter are taken from the documentation.
- Teams: breakout rooms, a teaching assistant, and whether "Give control" works in the university tenant.
- Later, with the slides: the workshop chapter of the deck, and the deck model's engine version (8.8 there, 8.10 here).
- Operate, Tasklist and Optimize show "Non-production license" and "Non-commercial license" badges. That is expected for the free use of the Camunda images; say so before someone asks.
