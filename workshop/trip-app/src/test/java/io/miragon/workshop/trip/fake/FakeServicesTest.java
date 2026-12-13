package io.miragon.workshop.trip.fake;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

/** Pins down how the fake airline and hotels behave, so the exercises stay predictable. */
class FakeServicesTest {

    private final FakeAirline airline = new FakeAirline();
    private final FakeHotels hotels = new FakeHotels();

    @Test
    void airlineBooksKnownDestinations() {
        assertThat(airline.book("Vienna", "Economy")).matches("FL-[A-Z2-9]{6}");
        assertThat(airline.book(" paris ", "Business")).startsWith("FL-");
    }

    @Test
    void airlineFailsForUnknownAirports() {
        assertThatThrownBy(() -> airline.book("Atlantis", "Economy"))
                .isInstanceOf(UnknownAirportException.class)
                .hasMessage("Unknown airport: Atlantis");
    }

    @Test
    void hotelsBookEverywhereButParis() {
        assertThat(hotels.book("Copenhagen", 2)).matches("HT-[A-Z2-9]{6}");
        assertThatThrownBy(() -> hotels.book("Paris", 2))
                .isInstanceOf(NoRoomAvailableException.class)
                .hasMessage("No hotel room available in Paris");
    }
}
