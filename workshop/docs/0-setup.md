# Block 0: check in

> **Tools:** Docker, your IDE with the Modeler · **Code:** none, you only run it

## Goals

- The engine runs on your laptop, and you can log in to Operate and Tasklist.
- The trip app runs and has registered its four job workers with the engine.
- The Modeler in your IDE has deployed the process and its two forms to the engine.

All commands run in the `workshop` folder. On Windows, write `.\mvnw.cmd` where it says `./mvnw`.

## Steps

### 1. Start the engine

```bash
docker compose -f stack/docker-compose.yaml up -d --wait
```

After about 30 seconds the command ends with `Container camunda-workshop-orchestration-1 Healthy`. This light stack is one container: the engine (Zeebe) together with Operate, Tasklist and the REST API on port 8080, and the gRPC API on port 26500, which the trip app uses.

Do you want Optimize in block 4? Then start the stack with Optimize instead. It contains everything the light stack has:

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

### 4. Open the process in the Modeler

In your IDE, open `trip-app/src/main/resources/process/business-trip.bpmn`. It opens as a diagram in the Modeler, with the properties panel on the right. In VS Code, the Modeler stays off while the status bar shows **Restricted Mode**: click it and trust the folder.

![The process in the Modeler in VS Code](img/0-modeler-project.png)

- `Camunda 8 (8.10.0)` in the status bar at the bottom is the engine version the Modeler checks your model against.
- The **Lint** counts at the bottom of the canvas show `0` errors and `1` warning. The rules come with the workshop, in `.camunda/.bpmnlintrc`. The warning is your task in block 1. Ignore it for now.

The file opens as XML text? See [Troubleshooting](troubleshooting.md#modeler).

### 5. Deploy the process

Open the **Deploy** view: in VS Code, click the rocket in the activity bar on the left (it shows while a diagram is open); in IntelliJ, open the tool window **BPMN Modeler** on the right and its tab **Deploy**.

1. At the top, choose the target `local`. It comes with the workshop, in `.camunda/deployment-targets.json`, and points to your engine at `http://localhost:8080`, without login.
2. Next to **Include additional files**, click **+** and tick `approve-trip.form` and `request-trip.form` (in VS Code, type `form` to shorten the list). Confirm with **OK**. The engine needs the two forms once; later versions of the process find them by their ID.
3. Click **Deploy**.

The view reports `Deployment 'business-trip' succeeded.`:

![The Deploy view with the target local, both forms and the success message](img/0-modeler-deploy.png)

In the picture, the sections **Connection** and **Authentication** are folded away: they only show what the target `local` fills in. In Operate, **Processes** now lists *Business trip* in version 1. Did you deploy in the setup check already? It stays version 1: the engine keeps a file that has not changed, and only adds the two forms.

<details>
<summary>Using the Camunda Desktop Modeler instead</summary>

Open the same file with **File > Open File**. The folder holds a file `camunda.json`, so the Desktop Modeler treats the process and its two forms as one project. Its default connection, `c8run (local)` in the status bar, points to your engine. Click the rocket in the status bar and **Deploy project**: it deploys all three files. In the blocks, use **Deploy project** wherever they say to deploy, and the problem counter in the status bar wherever they mention the **Lint** counts.
</details>

## Self-check

- [ ] The stack is healthy: `docker compose -f stack/docker-compose.yaml ps` shows the orchestration container as `healthy`.
- [ ] The app log shows four job workers: `trip.bookFlight`, `trip.bookHotel`, `trip.cancelFlight`, `trip.remindApprover`.
- [ ] The Deploy view reported `Deployment 'business-trip' succeeded.`, with both forms under **Include additional files**.
- [ ] Operate lists *Business trip*, version 1.

## Hints

<details>
<summary>The deploy fails</summary>

Is the stack running and healthy? Check the target: `local` is chosen, **REST Endpoint** under **Connection** reads `http://localhost:8080`, and **Method** under **Authentication** is None. Port 8080 must not be taken by another program; see [Troubleshooting](troubleshooting.md#docker-and-the-stack).
</details>

<details>
<summary>The target local is not in the list</summary>

The Modeler finds it in the folder `.camunda` of the workshop, searching from the diagram up to the folder you opened in your IDE. Open the `workshop` folder, not `trip-app` alone.
</details>

<details>
<summary>The app stops right after the start</summary>

Usually the JDK is older than 21, or your IDE uses an older one: look for `UnsupportedClassVersionError` or `release version 21 not supported` in the output, and see [Troubleshooting](troubleshooting.md#building-and-running-the-app). A stack that is not running does not stop the app: it keeps running and logs `Failed to activate jobs` until the engine is up.
</details>

## Next

[Block 1: request and approve](1-request-and-approve.md)
