# Block 0: check in

> **Time:** 7 minutes · **Tools:** Docker, your IDE, Desktop Modeler · **Code:** none, you only run it

## Goals

- The engine runs on your laptop, and you can log in to Operate and Tasklist.
- The trip app runs and has registered its four job workers with the engine.
- The Desktop Modeler is connected to the engine and has deployed the process.

All commands run in the `workshop` folder. On Windows, write `.\mvnw.cmd` where it says `./mvnw`.

## Steps

### 1. Start the engine

```bash
docker compose -f stack/docker-compose.yaml up -d --wait
```

After about 30 seconds the command ends with `Container camunda-workshop-orchestration-1 Healthy`. This light stack is one container: the engine (Zeebe) together with Operate, Tasklist and the REST API on port 8080, and the gRPC API on port 26500, which the trip app uses.

Do you want Optimize in block 4, and does your laptop have 16 GB of RAM? Then start the stack with Optimize instead. It contains everything the light stack has:

```bash
docker compose -f stack/docker-compose-optimize.yaml up -d --wait
```

It needs 2 to 4 minutes. Run only one of the two stacks at a time; they use the same ports and share the engine data, so you can switch later without losing your trips: stop one with `down`, start the other.

### 2. Open Operate and Tasklist

| App | URL | Login |
|---|---|---|
| Operate: see and repair running processes | http://localhost:8080/operate | `demo` / `demo` |
| Tasklist: work on user tasks | http://localhost:8080/tasklist | the same login |

Both are still empty. Keep them open in two browser tabs.

### 3. Start the trip app

The trip app is a Spring Boot application without a web server. It only runs job workers: small pieces of Java that the engine hands work to.

- **IntelliJ IDEA:** **File > Open**, choose the `workshop` folder (the one with `pom.xml`), open it as a Maven project. Then run `TripApplication` in `trip-app/src/main/java/io/miragon/workshop/trip/`.
- **VS Code:** open the `workshop` folder, wait until the Java extension has imported the project, then run `TripApplication`.
- **Terminal:** `./mvnw -pl trip-app spring-boot:run`

The app logs one line per job worker:

```text
Starting job worker: bookFlightWorker#bookFlight with type trip.bookFlight on client 'default'
```

and the same for `trip.bookHotel`, `trip.cancelFlight` and `trip.remindApprover`. Keep the app running.

### 4. Open the process in the Desktop Modeler

In the Modeler, choose **File > Open File** and open `trip-app/src/main/resources/process/business-trip.bpmn`.

![The process in the Desktop Modeler, connected to the local engine](img/0-modeler-project.png)

Look at the status bar at the bottom:

- The blue folder icon on the left says *This file is part of a project*. The folder holds a file `camunda.json`, so the Modeler treats the process and its two forms as one project and deploys them together.
- `Camunda 8.10` is the engine version the Modeler checks your model against.
- `c8run (local)` with a green tick is the connection to your engine at `http://localhost:8080`. It is the Modeler's default connection, so you do not have to set anything up.
- `0` errors, `1` warning. The warning is your task in block 1. Ignore it for now.

### 5. Deploy the process

Click the rocket in the status bar. The Modeler offers to deploy the whole project:

![Deploy project: 3 files will be deployed](img/0-modeler-deploy.png)

Click **Deploy project**. A message confirms it:

![Project deployed](img/0-modeler-deployed.png)

The three files are the process and its two forms. In Operate, **Processes** now lists *Business trip* in version 1.

## Self-check

- [ ] The stack is healthy: `docker compose -f stack/docker-compose.yaml ps` shows the orchestration container as `healthy`.
- [ ] The app log shows four job workers: `trip.bookFlight`, `trip.bookHotel`, `trip.cancelFlight`, `trip.remindApprover`.
- [ ] The Modeler status bar shows `c8run (local)` with a green tick.
- [ ] Operate lists *Business trip*, version 1.

## Hints

<details>
<summary>The connection in the status bar is not green</summary>

Click `c8run (local)` and check the connection: Target **Camunda 8 Self-Managed**, **Connection URL** `http://localhost:8080/v2`, **Authentication** None. Is the stack running and healthy? Port 8080 must not be taken by another program; see [Troubleshooting](troubleshooting.md).
</details>

<details>
<summary>The app stops right after the start</summary>

Usually the JDK is older than 21, or your IDE uses an older one: look for `UnsupportedClassVersionError` or `release version 21 not supported` in the output, and see [Troubleshooting](troubleshooting.md#building-and-running-the-app). A stack that is not running does not stop the app: it keeps running and logs `Failed to activate jobs` until the engine is up.
</details>

## Next

[Block 1: request and approve](1-request-and-approve.md)
