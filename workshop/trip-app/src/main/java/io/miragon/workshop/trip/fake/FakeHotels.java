package io.miragon.workshop.trip.fake;

import org.springframework.stereotype.Component;

/**
 * Stands in for the hotel booking system. Every hotel in Paris is fully booked: there it throws
 * {@link NoRoomAvailableException}. Everywhere else it books a room.
 */
@Component
public class FakeHotels {

    /** Books a room and returns the booking id, for example {@code HT-2M8XQ4}. */
    public String book(String destination, int nights) {
        if (destination != null && destination.trim().equalsIgnoreCase("Paris")) {
            throw new NoRoomAvailableException(destination);
        }
        return BookingIds.next("HT");
    }
}
