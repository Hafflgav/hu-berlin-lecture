# Workshop: automate the business trip with Camunda 8

In the lecture you saw the business trip break in four quiet places: lost state, missing retries, no way back, no overview. In these 85 minutes you run the same trip on a process engine and see each of those four places handled. You link a form, write one job worker, model the way back and look at a month of trips in Optimize.

You work in pairs: one person types, both think. Coding experience helps in block 2, but one coder per pair is enough.

![The finished process: Trip requested, Approve trip (a 2 days timer on it starts Remind approver), the gateway Approved? (No ends in Trip rejected), Book flight, Book hotel, Trip booked. The error boundary event No hotel available on Book hotel leads to the compensation end event Trip cancelled, which runs Cancel flight](docs/img/model-block-3.svg)

## Requirements

Install this before the lecture. Downloads take a while, so do it at home, not in the session.

| What | Version | Note |
|---|---|---|
| Git | any recent | To clone this repository |
| JDK | 21 or newer | Tested with 21 and 25, for example [Eclipse Temurin](https://adoptium.net/) |
| IDE | IntelliJ IDEA (Community is enough) or VS Code with the Extension Pack for Java | Any Java IDE works if you know it |
| Docker | Docker Desktop (Windows, macOS) or Docker Engine with the Compose plugin (Linux), with Compose 2.23.1 or newer | Give Docker at least 2 GB of memory. Ports 8080, 26500 and 9600 must be free |
| Camunda Desktop Modeler | 5.52 or newer | Tested with 5.54.0, [download](https://camunda.com/download/modeler/). The zip and tar.gz versions run without admin rights |
| Browser | current Chrome, Edge or Firefox | |
| Disk space | about 4 GB | about 10 GB with Optimize |

You need neither Maven nor Node: the Maven wrapper in this folder (`mvnw`) downloads Maven itself.

**Optional, for block 4 on your own laptop:** the stack with Optimize. Give Docker at least 6 GB of memory for it: it uses 3.4 GB idle and 4.0 GB while the traffic generator runs, and needs some headroom. That suits laptops with 16 GB of RAM. Ports 8083 and 18080 must be free as well. Without it you follow block 4 on the instructor's screen.

**No Docker on your laptop?** Use a free Camunda SaaS trial instead (30 days, no engine to install): [SaaS fallback](docs/0-setup-saas.md). It is a fallback, not the main path.

## Check your setup before the lecture

Takes about 25 minutes, most of it downloads. Run the commands in a terminal; on Windows use PowerShell and write `.\mvnw.cmd` where it says `./mvnw`.

1. Clone the repository and go to the workshop folder:
   ```bash
   git clone https://github.com/Hafflgav/hu-berlin-lecture.git
   cd hu-berlin-lecture/workshop
   ```
2. `java -version` prints 21 or higher.
3. `./mvnw -B verify` ends with `BUILD SUCCESS`. The first run downloads Maven and the libraries.
4. `docker compose version` prints 2.23.1 or newer. `docker compose -f stack/docker-compose.yaml up -d --wait` ends with `Container camunda-workshop-orchestration-1 Healthy`. The first run downloads the engine image (1.2 GB on disk).
5. http://localhost:8080/operate shows the Operate login. Log in with `demo` / `demo`.
6. Open the `workshop` folder in your IDE as a Maven project and run `TripApplication` in `trip-app/src/main/java/io/miragon/workshop/trip/` (or run `./mvnw -pl trip-app spring-boot:run`). The log shows four `Starting job worker` lines. Stop the app again.
7. The Desktop Modeler starts, and **Help > About** shows 5.52 or newer. Open `trip-app/src/main/resources/process/business-trip.bpmn`: the status bar shows `c8run (local)` with a green tick.

Stop the stack again with `docker compose -f stack/docker-compose.yaml down`. If you want Optimize, download its images now as well: `docker compose -f stack/docker-compose-optimize.yaml pull` (about 5 GB more on disk).

Something fails? [Troubleshooting](docs/troubleshooting.md) covers the usual suspects. If it still fails, write in the course chat before the lecture, so we can fix it in time.

## The blocks

| Block | Minutes | You | Tools | Code |
|---|---:|---|---|---|
| [0 Check in](docs/0-setup.md) | 7 | Start the engine and the app, deploy the process | Docker, IDE, Modeler | run only |
| [1 Request and approve](docs/1-request-and-approve.md) | 18 | Link the approval form, request a trip, approve it, follow it in Operate | Modeler, Tasklist, Operate | none |
| Checkpoint | 3 | Compare with the instructor's screen. With the stack with Optimize: start the traffic generator | | |
| [2 Book the hotel](docs/2-book-the-hotel.md) | 20 | Write the hotel booking worker, retry the failed trip | IDE, Modeler, Tasklist, Operate | about 10 lines of Java |
| [3 No hotel](docs/3-no-hotel.md) | 10 | Model what happens when no room is free: the flight gets cancelled | Modeler, Tasklist, Operate | none |
| [4 A month of trips](docs/4-optimize.md) | 14 | Find the problem in 300 simulated trips | Optimize | none |
| [Extras](docs/extras.md) | | For pairs who finish early | | |

Each block replays one of the four places from the lecture:

| In the lecture | In the workshop | Who handles it |
|---|---|---|
| State gets lost | Block 1: the trip waits for the approval, for days if needed | The engine keeps every running trip |
| Retries are missing | Block 1 and 2: the hotel booking fails three times, then waits for you | The engine retries and raises an incident |
| No way back | Block 3: no hotel, so the flight gets cancelled | The model describes the way back |
| No overview | Block 4: which trips fail, and why | Operate and Optimize show it |

## Stuck?

- Load the solution of a block and go on from there:
  ```bash
  ./mvnw -pl trip-app antrun:run@catch-up -Dblock=2
  ```
  Use `-Dblock=1`, `2` or `3`. Your own files are kept in `.catch-up-backup/`. Each block page says what to do after the catch-up.
- [Troubleshooting](docs/troubleshooting.md)
- Ask in the chat. Pairs help pairs.

## What is in this folder

| Path | What it is |
|---|---|
| `stack/` | The local Camunda 8.10 engine: `docker-compose.yaml` (light, the default) and `docker-compose-optimize.yaml` (with Optimize) |
| `trip-app/` | The Spring Boot app with the job workers and the process. **The only folder you change** |
| `trip-app/src/main/resources/process/` | The process and its two forms. Open `business-trip.bpmn` from here in the Modeler |
| `traffic-generator/` | Starts 300 simulated trips for block 4. Ready-made, see [PATTERNS.md](traffic-generator/PATTERNS.md) after block 4 |
| `solutions/` | The solution of each block, used by the catch-up command |
| `saas.properties.example` | Template for the SaaS fallback |
| `docs/` | The block pages, troubleshooting and the [instructor notes](docs/instructor.md) |
| `scripts/screenshots/` | For maintainers: regenerates the pictures in `docs/img/` |

## Sources and licence

The layout follows Miragon's [process engine blueprints](https://github.com/Miragon/process-engine-blueprints), the job worker style comes from the [Camunda 8 developer training](https://github.com/miragon-trainings/c8-developer-training-exercises), and the catch-up command from the [CIB seven developer training](https://github.com/miragon-trainings/cibseven-developer-training-exercises). The engine runs from Camunda's official Docker Compose files; [NOTICE](NOTICE) lists what was taken over and changed.

The workshop is under the [MIT licence](LICENSE), except the stack files, derived from Camunda's distribution, and the Maven Wrapper: both are under the [Apache License 2.0](LICENSE-APACHE-2.0.txt), see [NOTICE](NOTICE). The Docker images come from Camunda, Elastic and the Docker Official Images (postgres) under their own licences. The Camunda images may be used free of charge for development and testing, which is why the web apps show "Non-production license" and "Non-commercial license" badges.
