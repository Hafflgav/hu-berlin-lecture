package io.miragon.workshop.trip;

import io.camunda.client.annotation.JobWorker;
import io.camunda.client.annotation.Variable;
import io.miragon.workshop.trip.fake.FakeAirline;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Undoes "Book flight". The engine only calls it when the process compensates the booking,
 * which happens in block 3, once there is no hotel.
 */
@Component
public class CancelFlightWorker {

    private static final Logger log = LoggerFactory.getLogger(CancelFlightWorker.class);

    private final FakeAirline airline;

    public CancelFlightWorker(FakeAirline airline) {
        this.airline = airline;
    }

    @JobWorker(type = "trip.cancelFlight")
    public void cancelFlight(@Variable String flightBookingId) {
        airline.cancel(flightBookingId);
        log.info("Cancelled flight {}", flightBookingId);
    }
}
