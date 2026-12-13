package io.miragon.workshop.trip.fake;

import java.util.Locale;
import java.util.Set;
import org.springframework.stereotype.Component;

/**
 * Stands in for the airline's booking system. It knows the airports of a few European cities.
 * Any other destination fails with {@link UnknownAirportException}, like a real booking system
 * that does not know the airport.
 */
@Component
public class FakeAirline {

    private static final Set<String> AIRPORTS = Set.of(
            "amsterdam", "barcelona", "berlin", "brussels", "copenhagen", "dublin", "hamburg",
            "lisbon", "london", "madrid", "milan", "munich", "oslo", "paris", "prague", "rome",
            "stockholm", "vienna", "warsaw", "zurich");

    /** Books a flight and returns the booking id, for example {@code FL-7K3Q9A}. */
    public String book(String destination, String travelClass) {
        if (destination == null || !AIRPORTS.contains(destination.trim().toLowerCase(Locale.ROOT))) {
            throw new UnknownAirportException(destination);
        }
        return BookingIds.next("FL");
    }

    /** Cancels a booking. The fake has nothing to undo. */
    public void cancel(String flightBookingId) {
        // nothing to do
    }
}
