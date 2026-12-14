# Extras

For pairs who finish early. Each extra stands on its own; pick what interests you. They expect the state after block 3: if you are not there, run the catch-up of [block 3](3-no-hotel.md#catch-up) first.

| Extra | You learn | Tools | Code |
|---|---|---|---|
| [E1 A city the airline does not know](#e1-a-city-the-airline-does-not-know) | Fix wrong data in a running trip | Modeler, Tasklist, Operate | none |
| [E2 Not every error deserves a retry](#e2-not-every-error-deserves-a-retry) | Give up at once when retrying cannot help | IDE, Operate | about 5 lines |
| [E3 Retry many trips at once](#e3-retry-many-trips-at-once) | Batch operations in Operate | Operate | none |
| [E4 A reminder after one minute](#e4-a-reminder-after-one-minute) | Timers are part of the model | Modeler, Operate | none |
| [E5 Let a test catch the mistake](#e5-let-a-test-catch-the-mistake) | Test model and code together | IDE, Docker | 1 line, undone afterwards |

## E1 A city the airline does not know

The start form only offers cities the airline knows. A trip that comes from somewhere else, say an old system, can carry any value. Start one from the Modeler:

1. With `business-trip.bpmn` open, go to the **Deploy** view and open its tab **Start Instance**. **Process Definition Key** already says `business-trip`.
2. Click **...** next to **Payload**, choose `atlantis-trip.json` and click **Start Instance**: the view reports *Process instance started successfully*. The file lies in `.camunda/payloads/` and holds this trip:

   ```json
   { "employee": "Alex Example", "department": "Finance", "destination": "Atlantis", "travelClass": "Economy", "nights": 2, "estimatedCosts": 700 }
   ```

3. Approve the trip in Tasklist.

About 20 seconds later, *Book flight* has an incident whose message starts with `io.miragon.workshop.trip.fake.UnknownAirportException: Unknown airport: Atlantis`. The engine tried three times, 10 seconds apart, and it would never have worked: no retry fixes wrong data. A person has to fix it:

4. In Operate, open the trip and go to **Variables**. Click the pencil next to `destination`, replace the value with `"Lisbon"` and save with the tick. Keep the quotes: Operate writes values as JSON, and a text is a JSON string.

   ![Change the destination of the stuck trip](img/e1-operate-edit-variable.png)

5. Click **Retry** at the top of the trip.

The app logs the flight to Lisbon, and the trip ends in *Trip booked*. You repaired a running trip without touching code or model.

## E2 Not every error deserves a retry

In E1 the engine tried a hopeless booking three times. The worker can tell the engine instead that retrying will not help, so the incident appears at once.

In `BookFlightWorker`, catch the `UnknownAirportException` that `airline.book(...)` throws, and turn it into a job error without retries: `CamundaError.jobError(message, variables, retries)`, the same `CamundaError` you used for the BPMN error in block 2. Restart the app and repeat steps 1 to 3 of E1.

<details>
<summary>Solution</summary>

```java
@JobWorker(type = "trip.bookFlight")
public Map<String, Object> bookFlight(@Variable String destination, @Variable String travelClass) {
    try {
        String flightBookingId = airline.book(destination, travelClass);
        log.info("Booked a flight to {} ({}): {}", destination, travelClass, flightBookingId);
        return Map.of("flightBookingId", flightBookingId);
    } catch (UnknownAirportException e) {
        throw CamundaError.jobError(e.getMessage(), Map.of(), 0);
    }
}
```

The new imports are `io.camunda.client.exception.CamundaError` and `io.miragon.workshop.trip.fake.UnknownAirportException`.
</details>

The incident now appears within a second, with the message `io.camunda.client.exception.JobError: Unknown airport: Atlantis`. Fix it as in E1.

You now know three answers a worker can give when something goes wrong:

| Answer | When | What the engine does |
|---|---|---|
| Throw any exception | Something technical that may work on the next try, like a timeout | Retries, then raises an incident |
| `CamundaError.jobError(..., 0)` | Something only a person can fix, like wrong data | Raises an incident at once |
| `CamundaError.bpmnError(...)` | A business outcome the model knows, like a full hotel | Continues on the path the model draws for it |

## E3 Retry many trips at once

The traffic generator from [block 4](4-optimize.md#1-start-the-traffic-generator) also works on the light stack. One of its two airlines, Tinwing Air, fails now and then, and a few of its trips end in an incident at *Book flight*. Start the generator if it does not run yet, and wait until it reports `incidents raised` greater than 0.

1. In Operate, open **Processes**. Under **Name**, pick *Business trip (simulated)*.
2. Under **Instances States**, tick only **Incidents**.
3. Select all trips with the checkbox in the table header and click **Retry** in the blue bar. Confirm with **Apply**.

![All incidents of the simulated trips, selected for a retry](img/e3-operate-batch-retry.png)

The airline answers this time, and the trips go on. **Operations > Batch operations** in the menu on the left shows how the batch went. A generator must run during the retry, this one or a new one: its simulated workers do the bookings.

## E4 A reminder after one minute

The boundary timer on *Approve trip* reminds the approver after 2 days. Nobody waits 2 days in a workshop, so shorten it:

1. In the Modeler, select the timer event *2 days* on *Approve trip*.
2. In the properties panel, under **Timer**, **Type** is *Duration*. Change **Value** from `P2D` to `PT1M`, an ISO 8601 duration of one minute. Rename the event to `1 minute`.
3. Save and deploy, as in block 3.
4. Request a trip in Tasklist, and do not approve it.

After one minute, the app logs `Reminder sent: the trip of ... still waits for approval`. In Operate, the trip has passed *Remind approver* and *Approver reminded*, and still waits in *Approve trip*: the timer does not interrupt the task (its circle is dashed). Approve the trip, and it goes on as usual.

The reminder rule lives in the model. Changing it took no code, and Operate shows for every trip whether the reminder went out. Set the timer back to `P2D`, rename it to `2 days` and deploy again before you go on.

## E5 Let a test catch the mistake

`trip-app/src/test/java/.../BusinessTripProcessTest.java` runs the whole process with your workers against an engine in Docker (Camunda Process Test). Docker must run; the test uses the same engine image as the stack.

1. Run it:

   ```bash
   ./mvnw -pl trip-app test -Dtest=BusinessTripProcessTest
   ```

   Four tests run in less than a minute: a booked trip, a rejected trip, a trip without a hotel, and the reminder after two days, which the test reaches by moving the engine's clock forward instead of waiting.

2. Now make a mistake on purpose: in `BookHotelWorker`, change the error code `NO_HOTEL_AVAILABLE` to `NO_HOTEL`. Run the test again.

`noHotelCancelsTheFlight` fails with `Process instance [key: ...] should be completed but was active.` Can you tell why, before you open *Why*?

<details>
<summary>Why</summary>

The boundary event catches only the code `NO_HOTEL_AVAILABLE`. Nothing catches `NO_HOTEL`, so the trip stops in an incident, as in block 2, and never completes. The error code is a contract between the model and the code, and the test checks both together.
</details>

Undo the change and run the test once more: all four pass.
