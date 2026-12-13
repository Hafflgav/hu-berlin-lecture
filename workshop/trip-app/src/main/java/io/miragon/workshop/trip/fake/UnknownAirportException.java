package io.miragon.workshop.trip.fake;

/** The airline does not know the destination. Retrying does not help until the data is fixed. */
public class UnknownAirportException extends RuntimeException {

    public UnknownAirportException(String destination) {
        super("Unknown airport: " + destination);
    }
}
