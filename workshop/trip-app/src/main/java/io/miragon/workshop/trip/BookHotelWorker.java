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
 * Block 2: book the hotel.
 *
 * <p>The service task "Book hotel" creates a job of type {@code trip.bookHotel} for every trip,
 * and this method picks it up. Right now it always throws, so the job fails, the engine tries
 * three times and then raises an incident. Your task:
 *
 * <ol>
 *   <li>Book a room with {@code hotels.book(destination, nights)}. It returns a booking id.
 *   <li>Return that id as the process variable {@code hotelBookingId}.
 *   <li>If there is no room left, {@code hotels.book} throws {@link NoRoomAvailableException}.
 *       Catch it and throw the BPMN error {@code NO_HOTEL_AVAILABLE} instead, with
 *       {@code CamundaError.bpmnError(code, message)}.
 * </ol>
 *
 * <p>{@link BookFlightWorker} is a finished example. Restart the app after every change.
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
        // TODO Block 2: replace the next line with your code
        throw new UnsupportedOperationException("TODO Block 2: book the hotel");
    }
}
