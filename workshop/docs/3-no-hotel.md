# Block 3: no hotel

> **Tools:** the Modeler, Tasklist, Operate · **Code:** none

In the lecture, nobody cancelled the flight when the hotel fell through: the way back was nowhere written down. Here you model it, and the engine runs it.

Your worker already throws the BPMN error `NO_HOTEL_AVAILABLE`. Right now nothing catches it, so the Paris trip from block 2 is stuck. You add two elements and change no code.

![The process with the way back. Added in this block: the error boundary event No hotel available on Book hotel, which leads to the compensation end event Trip cancelled; it runs Cancel flight, the compensation handler of Book flight](img/model-block-3.svg)

## Goals

- You catch the error on *Book hotel* with an error boundary event.
- You end that path with a compensation end event: it undoes what the trip has done so far, so *Cancel flight* runs.
- You see the way back in Operate for a new trip to Paris.

## Steps

### 1. Add the error boundary event

1. In the palette on the left, pick **Create intermediate/boundary event** (the circle with a double line) and drop it on the lower edge of *Book hotel*. It snaps to the edge; the task gets a blue outline while you hover over it.
2. With the new event selected, click the wrench (**Change element**) and choose **Error boundary event**.
3. In the properties panel, open **Error** and set **Global error reference** to *No hotel available*. The error already exists in the model with the code `NO_HOTEL_AVAILABLE`, the same code your worker throws.
4. Name the event `No hotel available`: double-click it, or use **General > Name**.

![The error boundary event on Book hotel](img/3-modeler-boundary.png)

### 2. Add the compensation end event

1. With the boundary event selected, click **Append end event** in the small menu next to it.
2. Click the wrench on the new end event and choose **Compensation end event**.
3. Name it `Trip cancelled`.
4. Leave **Compensation** as it is: no activity reference, and **Wait for completion** ticked. Without a reference, the event undoes every completed task that has a compensation handler. In this trip that is *Book flight*, whose handler is *Cancel flight*.

![The compensation end event](img/3-modeler-end-event.png)

Save with Ctrl+S (macOS: Cmd+S).

### 3. Deploy version 3

Deploy as in block 1: **Deploy** in the Deploy view, or in VS Code the rocket at the top right of the editor. Operate now lists *Business trip* in version 3.

### 4. Cancel the stuck trip

The Paris trip from block 2 runs on version 2, which has no boundary event. A retry would throw the same error again. Open it in Operate, click **Cancel** at the top and confirm with **Apply**:

![Cancel the trip that cannot go on](img/3-operate-cancel.png)

The trip ends as *canceled*. Note what did not happen: *Cancel flight* did not run, so the flight stays booked. Cancelling in Operate stops a trip without undoing anything. The way back only runs where the model describes it.

### 5. Book a trip to Paris again

Request a new trip to Paris in Tasklist and approve it. This time:

1. *Book flight* books the flight.
2. *Book hotel* throws `NO_HOTEL_AVAILABLE`, and the boundary event catches it.
3. *Trip cancelled* starts the compensation: *Cancel flight* runs and the trip ends.

The app log shows `Cancelled flight FL-...`. In Operate, the trip has completed, and its path leads through *No hotel available* to *Trip cancelled*:

![The trip ends in Trip cancelled, the flight is cancelled](img/3-operate-compensated.png)

## Good to know

In Camunda 8, a compensation event without an activity reference starts every compensation handler of the instance at once, in no fixed order. Here there is only one. If the trip also booked a rental car and the order mattered (car first, then flight), you would place one compensation event per task, one after the other, each with its activity reference.

## Self-check

- [ ] The **Lint** counts on the canvas show `0` errors and `0` warnings.
- [ ] Operate lists *Business trip* in version 3.
- [ ] The stuck trip from block 2 is canceled; its flight was not cancelled.
- [ ] The new Paris trip has completed in *Trip cancelled*, and *Cancel flight* has run.
- [ ] You can say why the cancel in step 4 did not cancel the flight, and the end event in step 5 did.

## Hints

<details>
<summary>The new Paris trip still ends in an incident</summary>

Either it started before you deployed version 3 (check the version in Operate), or the boundary event is not attached to the task. Move *Book hotel* a little in the Modeler: an attached event moves with it. If it stays behind, delete it and drop a new one exactly on the edge of the task.
</details>

<details>
<summary>The Global error reference list is empty</summary>

The error is defined in the model; if you replaced the file, it may be gone. Choose **Create new ...** and give it the name `No hotel available` and the code `NO_HOTEL_AVAILABLE`. The code must match the worker exactly, including the capital letters.
</details>

## Catch-up

```bash
./mvnw -pl trip-app antrun:run@catch-up -Dblock=3
```

This puts the solution model and the finished hotel worker of block 2 into the app. Restart the app. Close `business-trip.bpmn` in the Modeler without saving, open it again, deploy it and go on with step 4.

## Next

[Block 4: a month of trips](4-optimize.md)
