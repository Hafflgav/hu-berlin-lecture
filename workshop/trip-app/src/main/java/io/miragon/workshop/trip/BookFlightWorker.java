package io.miragon.workshop.trip;

import io.camunda.client.annotation.JobWorker;
import io.camunda.client.annotation.Variable;
import io.miragon.workshop.trip.fake.FakeAirline;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * A finished worker, as an example for block 2.
 *
 * <p>The service task "Book flight" has the job type {@code trip.bookFlight}. For every trip that
 * reaches the task, the engine creates a job of that type, and this method picks it up:
 *
 * <ul>
 *   <li>The parameters marked with {@code @Variable} are process variables, matched by name.
 *   <li>The map it returns becomes new process variables, and returning completes the job.
 *   <li>An exception fails the job. The engine tries three times in all, 10 seconds apart, and
 *       then raises an incident that you can see in Operate.
 * </ul>
 */
@Component
public class BookFlightWorker {

    private static final Logger log = LoggerFactory.getLogger(BookFlightWorker.class);

    private final FakeAirline airline;

    public BookFlightWorker(FakeAirline airline) {
        this.airline = airline;
    }

    @JobWorker(type = "trip.bookFlight")
    public Map<String, Object> bookFlight(@Variable String destination, @Variable String travelClass) {
        String flightBookingId = airline.book(destination, travelClass);
        log.info("Booked a flight to {} ({}): {}", destination, travelClass, flightBookingId);
        return Map.of("flightBookingId", flightBookingId);
    }
}
