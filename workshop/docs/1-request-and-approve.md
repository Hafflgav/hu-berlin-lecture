# Block 1: request and approve

> **Tools:** the Modeler, Tasklist, Operate · **Code:** none

In the lecture, the trip lived in e-mails and spreadsheets: nobody knew where it was, and a failed booking was simply forgotten. Here the engine keeps every trip, and you watch it do so.

## Goals

- You link the approval form to the user task *Approve trip* and deploy the new version.
- You request a trip from the start form in Tasklist and approve it.
- In Operate you follow the trip: the flight gets booked, the hotel booking fails three times and then waits for you as an incident.

## Steps

### 1. Fix the warning

The **Lint** counts at the bottom of the canvas show one warning, and *Approve trip* carries an orange mark. Hover over the mark to read the warning; VS Code also lists it under **View > Problems**:

![The warning on Approve trip, on the canvas and in the Problems view](img/1-modeler-warning.png)

`Element of type <bpmn:UserTask> must have one extension element of type <zeebe:FormDefinition>`: the user task has no form. The approver needs a form that shows the trip and lets them decide. It already exists: `approve-trip.form` in the same folder. Link it:

1. Click the task **Approve trip**.
2. In the properties panel on the right, open **Form**.
3. Set **Type** to *Camunda Form* and **Form ID** to `approve-trip`. Leave **Binding** at *latest*.
4. Save with Ctrl+S (macOS: Cmd+S).

![The form approve-trip linked to Approve trip in the properties panel, with its preview on the canvas](img/1-modeler-form.png)

As soon as the form is linked, the Modeler shows a preview of it on the canvas: this is what the approver gets in Tasklist. Close it with the **×** at its top right. The **Lint** counts now show `0` and `0`.

### 2. Deploy version 2

Click **Deploy** in the Deploy view again. In VS Code, the rocket at the top right of the editor (**Deploy Diagram**) does the same in one click. The forms are on the engine since block 0, so the process alone is enough. Operate now shows *Business trip* in version 2. New trips use version 2; trips that already run stay on the version they started with.

### 3. Request a trip

1. In Tasklist, open **Processes** (the second icon on the left). The first time, Tasklist explains the page; click **Continue**.
2. Click **Start process** on *Business trip*.
3. Fill in the form. Destination is a search field: type a few letters and pick a city. Do not pick Paris yet: that comes in block 2.
4. Click **Start process**.

![The start form in Tasklist](img/1-tasklist-start-form.png)

### 4. Approve it

1. Open **Tasks** (the first icon on the left) and click *Approve trip*.
2. Click **Assign to me**. Only the assignee can complete a task.
3. Tick **I approve this trip** and click **Complete Task**.

![The approval task with the linked form](img/1-tasklist-task.png)

The form sends `approved: true` to the engine. The gateway *Approved?* reads it and sends the trip on to *Book flight*. Untick the box and the field **Why not?** appears; the trip then ends in *Trip rejected*.

### 5. Follow the trip in Operate

In Operate, open **Processes** and click the key of your trip. The first time, Operate explains its instance page; click **Got it**.

- *Book flight* is done. The trip app booked it, and the **Variables** tab (bottom right) now lists `flightBookingId`, for example `FL-7KQ2MX`.
- *Book hotel* is not written yet: its worker throws `UnsupportedOperationException`. The engine tries three times, 10 seconds apart; watch the app log meanwhile. Then it stops trying and raises an **incident**: a red mark on *Book hotel*, and the **Incidents** tab opens by itself.

![Book hotel with an incident after three attempts](img/1-operate-incident.png)

Expand the incident row with the arrow on its left. The error message starts with `java.lang.UnsupportedOperationException: TODO Block 2: book the hotel`; **More** shows all of it. The yellow badge **Waiting** marks the step where the trip waits. Leave the incident open: you fix it in block 2.

### 6. Leave a trip waiting

Request a second trip and do **not** approve it. In Operate it waits in *Approve trip*:

![A trip waiting for its approval](img/1-operate-waiting.png)

The badge **Waiting** sits on *Approve trip*, and the **Variables** tab shows what the requester entered. The trip can wait like this for weeks. The timer *2 days* on the task starts *Remind approver* if nobody decides within two days; the trip keeps waiting for the decision.

## Self-check

- [ ] The **Lint** counts on the canvas show `0` errors and `0` warnings.
- [ ] Operate lists *Business trip* in version 2.
- [ ] The approval task says who wants to travel where, with the values from your start form.
- [ ] Your first trip has completed *Book flight*, has a variable `flightBookingId` and an incident on *Book hotel*.
- [ ] Your second trip waits in *Approve trip*.
- [ ] You can explain why the second trip survives if you stop the trip app now. (Try it.)

## Hints

<details>
<summary>The task in Tasklist shows no form, only variables</summary>

The trip started before you deployed version 2, so it runs on version 1, which has no form on the task. Complete it anyway: add a variable `approved` with the value `true` (no quotes). Then start a new trip; it uses version 2.
</details>

<details>
<summary>Operate does not show my trip yet</summary>

Operate shows a change after a second or two. Reload the page. On the **Processes** page, the filters on the left decide what you see: pick *Business trip* and tick both **Active** and **Incidents**.
</details>

## Catch-up

```bash
./mvnw -pl trip-app antrun:run@catch-up -Dblock=1
```

This replaces `business-trip.bpmn` with the solution, which has the form linked. If the file is open in the Modeler, close it without saving and open it again. Then deploy it as in step 2 and go on with step 3.

## Next

**Using the stack with Optimize?** Start the traffic generator now, as in [block 4, step 1](4-optimize.md#1-start-the-traffic-generator), so its 300 trips are there in block 4. From then on, Operate and Tasklist also list trips and tasks of *Business trip (simulated)*: leave those alone, the generator handles them. To find your own trips in Operate, pick *Business trip* under **Name** in the filters on the left.

[Block 2: book the hotel](2-book-the-hotel.md)
