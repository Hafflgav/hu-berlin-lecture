package io.miragon.workshop.trip;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import io.camunda.client.exception.BpmnError;
import io.miragon.workshop.trip.fake.FakeHotels;
import java.util.Map;
import org.junit.jupiter.api.Test;

/**
 * Self-check for block 2. It calls the worker directly, without an engine:
 *
 * <pre>./mvnw -pl trip-app test -Dtest=BookHotelWorkerTest</pre>
 *
 * Both tests fail until you have written the worker.
 */
class BookHotelWorkerTest {

    private final BookHotelWorker worker = new BookHotelWorker(new FakeHotels());

    @Test
    void returnsTheHotelBookingId() {
        Map<String, Object> variables = worker.bookHotel("Vienna", 3);

        assertThat(variables).containsOnlyKeys("hotelBookingId");
        assertThat((String) variables.get("hotelBookingId")).startsWith("HT-");
    }

    @Test
    void throwsTheBpmnErrorWhenNoRoomIsLeft() {
        assertThatThrownBy(() -> worker.bookHotel("Paris", 3))
                .isInstanceOf(BpmnError.class)
                .extracting(error -> ((BpmnError) error).getErrorCode())
                .isEqualTo("NO_HOTEL_AVAILABLE");
    }
}
