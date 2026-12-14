# Troubleshooting

Sorted by where it hurts. Each entry names the symptom first, then the fix. All commands run in the `workshop` folder; on Windows write `.\mvnw.cmd` where it says `./mvnw`.

## Docker and the stack

- **`Cannot connect to the Docker daemon`** (or `error during connect` on Windows)

  Docker is not running. Start Docker Desktop and wait until it says it is running.

- **`port is already allocated`**, or **`Ports are not available`** with `address already in use` (on Windows: `Only one usage of each socket address`)

  Another program uses the port: a Tomcat, a Jenkins, another Camunda, a stack from an earlier course. Find it with `lsof -i :8080` (macOS, Linux) or `netstat -ano | findstr :8080` (Windows) and stop it. The same goes for 26500 and 9600, and with Optimize for 8083 and 18080. Only one of the two workshop stacks can run at a time.

- **`Additional property content is not allowed`**, or another error about the compose file itself

  Your Docker Compose is too old: the stack needs 2.23.1 or newer. Check with `docker compose version` and update Docker Desktop, or the Compose plugin on Linux.

- **`--wait` never ends, or the container is `unhealthy`**

  Look at the log: `docker compose -f stack/docker-compose.yaml logs orchestration --tail 50`. Most often Docker has too little memory: give it more in **Docker Desktop > Settings > Resources**. On Windows, Docker Desktop usually runs on WSL 2, and that page has no memory setting: WSL 2 gives Docker half of your RAM unless the file `%UserProfile%\.wslconfig` says otherwise. Create that file if it is missing (saved as `.wslconfig`, not `.wslconfig.txt`), with the line `[wsl2]` and below it `memory=<n>GB`, where `<n>` is more than half of your RAM. Run `wsl --shutdown` and start Docker Desktop again. The stack with Optimize needs 2 to 4 minutes to become healthy; that is normal.

- **Start over with an empty engine**

  `docker compose -f stack/docker-compose.yaml down -v` deletes all trips and deployments (`-v` removes the data volumes). Start the stack again and deploy the process with both forms, as in [block 0](0-setup.md#5-deploy-the-process).

- **Switching between the light stack and the stack with Optimize**

  Stop one with `down` (without `-v`) before you start the other. Both keep the engine data in the same place: your deployed versions and your trips are still there after the switch. The stack with Optimize adds Elasticsearch, Optimize and its login (Identity, Keycloak, Postgres).

## Building and running the app

- **`./mvnw: Permission denied`** (macOS, Linux)

  `chmod +x mvnw`, then try again.

- **`release version 21 not supported`, `invalid target release: 21` or `UnsupportedClassVersionError`**

  Maven or your IDE runs on an older JDK. Check `java -version` and `JAVA_HOME`. In IntelliJ, also set **File > Project Structure > SDK** to 21 or newer.

- **Downloads fail, or Maven waits for a server you have never heard of**

  A `~/.m2/settings.xml` from a job or another course may route every download through a mirror you cannot reach from home. Run the build with an empty settings file instead: create a file `empty-settings.xml` with the content `<settings/>` and add `-s empty-settings.xml` to the command, for example `./mvnw -s empty-settings.xml -B verify`. Behind a company proxy, set up the proxy in that file. Git ignores it, so a proxy password in it stays on your laptop.

- **The app keeps logging `Failed to activate jobs for worker ...` with `UNAVAILABLE` or `Connection refused`**

  The engine is not reachable: the stack does not run, or it is not healthy yet. The app does not stop by itself. Start the stack, wait for `Healthy`, then stop the app and start it again.

- **The app runs, but a task never gets done**

  The app logs one `Starting job worker` line per worker: are there four? The job type of the service task (Modeler: **Task definition > Job type**) must match the `type` in `@JobWorker` exactly.

- **I stopped the app while it worked on a job, and now the trip does not move**

  The engine still waits for the stopped app's answer. After the job timeout (5 minutes) it hands the job to the next worker, so start the app again and give it those minutes.

## Modeler

- **The `.bpmn` file opens as XML text, or there is no Deploy view**

  The BPMN Modeler is missing or disabled: install it as in the [requirements](../README.md#requirements). In VS Code, the Modeler is off in Restricted Mode: if the status bar shows **Restricted Mode**, click it and trust the folder (or run **Workspaces: Manage Workspace Trust** from the Command Palette). Then right-click the file, choose **Open With...** and pick **BPMN Modeler**; the rocket of the Deploy view only shows while a diagram is open. In IntelliJ, the Deploy view is the tab **Deploy** of the tool window **BPMN Modeler**.

- **The deploy fails**

  Is the stack running and healthy? Check the target in the Deploy view: `local` is chosen, **REST Endpoint** reads `http://localhost:8080` (nothing after the port), and **Method** is None. Without a target, the view fills in an address for Camunda 7, which does not work here.

- **The target `local` is not in the list**

  The Modeler reads it from `.camunda/deployment-targets.json`, searching from the diagram's folder up to the folder you opened in your IDE. Open the `workshop` folder, not `trip-app` alone. In VS Code, **Miragon BPMN Modeler: Switch Deployment Target** in the Command Palette reads the file again.

- **The trip has a `FORM_NOT_FOUND` incident at *Approve trip***

  The form is not on the engine, for example after you started over with `down -v`. Deploy again with both forms under **Include additional files**, as in [block 0](0-setup.md#5-deploy-the-process). Then click **Retry** on the incident: the task appears in Tasklist with its form.

- **I saved, but the engine still runs the old model**

  Saving does not deploy. Click **Deploy** in the Deploy view; Operate shows the new version number. Trips that already run stay on their version.

- **IntelliJ opens a `.form` file as a GUI form, or as plain text**

  IntelliJ's own UI Designer claims files ending in `.form`. You do not need to open the forms: the Modeler previews the linked form when you select *Approve trip*. To read one anyway, right-click it, choose **Override File Type** and pick **JSON**.

- **Desktop Modeler: the connection in the status bar is not green**

  Click the connection and check it: Target **Camunda 8 Self-Managed**, **Connection URL** `http://localhost:8080/v2`, **Authentication** None. Open `business-trip.bpmn` from `trip-app/src/main/resources/process/`: only there does `camunda.json` make **Deploy project** send the two forms along.

## Tasklist and Operate

- **I cannot complete the task**

  Click **Assign to me** first. Only the assignee can complete a task.

- **The trip stops at *Approved?* with an incident `Expected result of the expression 'approved' to be 'BOOLEAN', but was 'NULL'`**

  The task was completed without the variable `approved`, for example from a task without the form. In Operate, open the trip, go to **Variables**, add `approved` with the value `true` (no quotes), then click **Retry**.

- **Operate or Tasklist does not show my newest change**

  Both show changes after a second or two. Reload the page.

- **Tasklist and Operate are full of trips I did not start**

  The traffic generator runs: its trips belong to *Business trip (simulated)*. Leave them alone, the generator handles them. In Operate, pick *Business trip* under **Name** in the filters on the left to see only your own trips.

## Optimize

- **The login page does not open, or it loops back to the login**

  Use exactly http://localhost:8083, not `127.0.0.1`: the login service only accepts `localhost`. Is the stack with Optimize running, not the light one?

- **Optimize shows no data**

  Optimize imports the trips with a delay of about a minute. Check that the traffic generator runs and prints progress lines.

## Still stuck?

Load the solution of the block you are in, see the catch-up section of the block page, and ask in the chat.
