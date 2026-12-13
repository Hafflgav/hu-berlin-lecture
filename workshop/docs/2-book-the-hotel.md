# Block 2: book the hotel

> **Time:** 20 minutes · **Tools:** your IDE, Desktop Modeler, Tasklist, Operate · **Code:** about 10 lines of Java

A job worker can answer the engine in three ways, and picking the right one is most of the craft:

| The worker | When | The engine |
|---|---|---|
| **completes** the job | The work is done | Moves the trip on, stores the returned variables |
| throws a **BPMN error** | A business problem the process should handle: no room left | Looks for a matching error event in the model |
| **fails** the job (any other exception) | A technical problem: the hotel system is down | Tries three times in all, 10 seconds apart, then raises an incident |

## Goals

- You write the worker for *Book hotel*: book the room, return the booking id, and turn "no room" into a BPMN error.
- You retry the incident from block 1, and the trip ends in *Trip booked*.
- You see what happens to a trip to Paris, where the hotels are full.

## Steps

### 1. Read the finished example

Open `trip-app/src/main/java/io/miragon/workshop/trip/BookFlightWorker.java`:

```java
@JobWorker(type = "trip.bookFlight")
public Map<String, Object> bookFlight(@Variable String destination, @Variable String travelClass) {
    String flightBookingId = airline.book(destination, travelClass);
    log.info("Booked a flight to {} ({}): {}", destination, travelClass, flightBookingId);
    return Map.of("flightBookingId", flightBookingId);
}
```

- `@JobWorker(type = "trip.bookFlight")` connects the method to the service task with that job type. Click *Book flight* in the Modeler: the type is under **Task definition**.
- Each `@Variable` parameter gets the process variable of the same name.
- The returned map becomes new process variables. Returning normally completes the job.

### 2. Write the hotel worker

Open `BookHotelWorker.java` next to it. Replace the line that throws `UnsupportedOperationException`:

1. Book a room with `hotels.book(destination, nights)`. It returns a booking id.
2. Return that id as the process variable `hotelBookingId`.
3. When no room is left, `hotels.book` throws `NoRoomAvailableException`. Catch it and throw the BPMN error `NO_HOTEL_AVAILABLE` instead:
   ```java
   throw CamundaError.bpmnError("NO_HOTEL_AVAILABLE", e.getMessage());
   ```

The fake hotels in `fake/FakeHotels.java` have a room everywhere except in Paris.

### 3. Check your code with the test

```bash
./mvnw -pl trip-app test -Dtest=BookHotelWorkerTest
```

Two tests: a trip to Vienna gets a `hotelBookingId` starting with `HT-`, a trip to Paris gets the BPMN error `NO_HOTEL_AVAILABLE`. Both green? Go on.

### 4. Restart the app

Stop the trip app and start it again, so it runs your new code. The engine does not mind: the trips wait in the engine, not in the app.

### 5. Retry the incident

In Operate, open your trip from block 1. In the **Incidents** tab, click the retry icon at the end of the incident row. (**Retry** at the top does the same for every incident of the trip.)

![The incident of block 1, ready for a retry](img/2-operate-retry.png)

The engine hands the job out again, your worker books the room, and the trip ends in *Trip booked*. Type `BookingId` into the search of the **Variables** tab: `hotelBookingId` now sits next to `flightBookingId`.

![The trip ends in Trip booked](img/2-operate-booked.png)

You repaired a trip without starting it again: the flight was booked once, not twice.

### 6. Book a trip to Paris

Request a new trip to **Paris** in Tasklist and approve it. The flight gets booked, then *Book hotel* throws `NO_HOTEL_AVAILABLE`. The model has no error event for it yet, so the engine stops with an incident right away, without retries:

![The BPMN error is not caught](img/2-operate-unhandled-error.png)

The message says: *Expected to throw an error event with the code 'NO_HOTEL_AVAILABLE' with message 'No hotel room available in Paris', but it was not caught.* A retry would not help: there is still no room. Leave this trip as it is; block 3 deals with it.

## Self-check

- [ ] `BookHotelWorkerTest` passes: 2 tests, 0 failures.
- [ ] The trip of block 1 ends in *Trip booked* and has the variable `hotelBookingId`.
- [ ] The Paris trip has an incident of the type *Unhandled error event* on *Book hotel*.
- [ ] You can say which of the three answers fits: the hotel is full; the hotel system does not answer; the room is booked.

## Hints

<details>
<summary>Show me the solution</summary>

```java
@JobWorker(type = "trip.bookHotel")
public Map<String, Object> bookHotel(@Variable String destination, @Variable int nights) {
    try {
        String hotelBookingId = hotels.book(destination, nights);
        log.info("Booked {} nights in {}: {}", nights, destination, hotelBookingId);
        return Map.of("hotelBookingId", hotelBookingId);
    } catch (NoRoomAvailableException e) {
        log.info("No room in {}: telling the process", destination);
        throw CamundaError.bpmnError("NO_HOTEL_AVAILABLE", e.getMessage());
    }
}
```
</details>

<details>
<summary>The retry ends in the same incident</summary>

The app still runs the old code: the new incident message again starts with `java.lang.UnsupportedOperationException: TODO Block 2`. Stop the app, check that your change is saved, start it again, then retry.
</details>

## Catch-up

```bash
./mvnw -pl trip-app antrun:run@catch-up -Dblock=2
```

This puts the finished `BookHotelWorker.java` into the app, and the process of block 1 with the form linked. Restart the app. If `business-trip.bpmn` is open in the Modeler, close it without saving and open it again. Did you not deploy version 2 in block 1? Then deploy the project now. Go on with step 5, or with step 6 if you have no trip with an incident from block 1.

## Next

[Block 3: no hotel](3-no-hotel.md)
