package io.miragon.workshop.trip.fake;

/** The hotel system has no room left. A business case, not a technical failure. */
public class NoRoomAvailableException extends RuntimeException {

    public NoRoomAvailableException(String destination) {
        super("No hotel room available in " + destination);
    }
}
