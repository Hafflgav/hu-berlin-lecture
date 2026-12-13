# Fallback: Camunda 8 SaaS instead of Docker

> Use this page only if Docker does not run on your laptop. The local stack is the main path: the block pages and their pictures show it. With SaaS, the blocks work the same way, with the differences listed at the end of this page.

You still need everything from the [requirements](../README.md#requirements) except Docker: Git, JDK 21 or newer, an IDE and the Desktop Modeler.

## 1. Get a trial and a cluster

1. Sign up for the free SaaS trial on [camunda.com/pricing](https://camunda.com/pricing/). It runs 30 days and needs no credit card. Start it no earlier than 30 days before the lecture.
2. In Camunda Hub, go to **Environments > Clusters** and create a cluster with the newest 8.10 version. It takes a few minutes until it is healthy.
3. Trial clusters pause when nobody uses them for a while. Check on the morning of the lecture that yours runs, and resume it if needed.

## 2. Create an API client

1. Open your cluster, go to the **API** tab and click **Create new client**.
2. Give it a name, for example `trip-app`, and tick the scope **Orchestration Cluster API**.
3. Click **Create**. Copy or download the credentials right away: the client secret is not shown again.

## 3. Connect the trip app

1. In the `workshop` folder, copy `saas.properties.example` to `saas.properties`.
2. Fill in the four values from the credentials:

   | In `saas.properties` | From the credentials |
   |---|---|
   | `camunda.client.cloud.cluster-id` | `CAMUNDA_CLUSTER_ID` |
   | `camunda.client.cloud.region` | `CAMUNDA_CLUSTER_REGION` |
   | `camunda.client.auth.client-id` | `ZEEBE_CLIENT_ID` |
   | `camunda.client.auth.client-secret` | `ZEEBE_CLIENT_SECRET` |

   Git ignores `saas.properties`, so the secret stays on your laptop. Never commit it, and never paste it into the course chat.
3. Start the app with the profile `saas`:
   ```bash
   ./mvnw -pl trip-app spring-boot:run "-Dspring-boot.run.profiles=saas"
   ```
   In your IDE, add the program argument `--spring.profiles.active=saas` to the run configuration of `TripApplication`. The app logs the same four `Starting job worker` lines as locally.

## 4. Connect the Desktop Modeler

1. Open `trip-app/src/main/resources/process/business-trip.bpmn` in the Modeler.
2. Click the connection in the status bar (locally it says `c8run (local)`) and add a new connection: target **Camunda 8 SaaS**, as **Connection URL** the value of `ZEEBE_ADDRESS` from the client credentials, and the same **Client ID** and **Client secret**.
3. Deploy the project with the rocket, as in [block 0](0-setup.md#5-deploy-the-process).

## 5. Open Operate and Tasklist

Open your cluster in Camunda Hub: the links to Operate and Tasklist are there. You are logged in with your Camunda account; there is no `demo` user.

## What is different with SaaS

- **Block 0:** you skip the Docker steps; everything else is the same.
- **Blocks 1 to 3:** the same. The URLs of Operate and Tasklist are those of your cluster instead of `localhost:8080`.
- **Block 4:** Optimize is off on a new trial cluster. Enable it in Camunda Hub for your cluster. By default, a new cluster only sends variables whose names start with `business_` to Optimize, so start the traffic generator with that prefix:
  ```bash
  ./mvnw -pl traffic-generator spring-boot:run "-Dspring-boot.run.profiles=saas" "-Dspring-boot.run.arguments=--variable-prefix=business_"
  ```
  In Optimize the variables then appear as `business_destination`, `business_airline` and so on. Optimize in SaaS can take a few minutes until the first trips show up.
- **Catch-up:** works the same; then deploy from the Modeler as usual.

Something does not work? Ask in the chat, and follow the blocks on your partner's screen in the meantime. One working setup per pair is enough.
