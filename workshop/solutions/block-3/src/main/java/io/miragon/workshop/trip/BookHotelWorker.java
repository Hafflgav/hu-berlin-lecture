package io.miragon.workshop.trip;

import io.camunda.client.annotation.JobWorker;
import io.camunda.client.annotation.Variable;
import io.camunda.client.exception.CamundaError;
import io.miragon.workshop.trip.fake.FakeHotels;
import io.miragon.workshop.trip.fake.NoRoomAvailableException;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Books the hotel: the solution of block 2.
 *
 * <p>The worker has three possible answers for the engine:
 *
 * <ul>
 *   <li>A room is booked: return the booking id. The job completes and the trip goes on.
 *   <li>No room left: throw the BPMN error {@code NO_HOTEL_AVAILABLE}. That is a business
 *       answer, and the process model decides what happens next (block 3).
 *   <li>Anything else throws: the job fails, the engine tries again and finally raises an
 *       incident for a person to look at.
 * </ul>
 */
@Component
public class BookHotelWorker {

    private static final Logger log = LoggerFactory.getLogger(BookHotelWorker.class);

    private final FakeHotels hotels;

    public BookHotelWorker(FakeHotels hotels) {
        this.hotels = hotels;
    }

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
}
