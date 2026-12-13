package io.miragon.workshop.trip;

import static io.camunda.process.test.api.CamundaAssert.assertThat;
import static io.camunda.process.test.api.assertions.ElementSelectors.byId;
import static io.camunda.process.test.api.assertions.ElementSelectors.byName;

import io.camunda.client.CamundaClient;
import io.camunda.client.api.response.ProcessInstanceEvent;
import io.camunda.process.test.api.CamundaProcessTestContext;
import io.camunda.process.test.api.CamundaSpringProcessTest;
import java.time.Duration;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Runs the whole process with the real workers against a Camunda engine in Docker
 * (Camunda Process Test). It expects the state after block 3:
 *
 * <pre>./mvnw -pl trip-app test -Dtest=BusinessTripProcessTest</pre>
 */
@SpringBootTest(properties = {
    // deploy the model and the forms from src/main/resources/process into the test engine
    "camunda.client.deployment.enabled=true",
    // the engine in Docker logs a lot while it resets between tests: keep the output readable
    "logging.level.tc.camunda=OFF"
})
@CamundaSpringProcessTest
class BusinessTripProcessTest {

    @Autowired
    private CamundaClient client;

    @Autowired
    private CamundaProcessTestContext processTestContext;

    @Test
    void approvedTripIsBooked() {
        ProcessInstanceEvent trip = requestTrip("Vienna");

        processTestContext.completeUserTask("Task_ApproveTrip", Map.of("approved", true));

        assertThat(trip)
                .isCompleted()
                .hasCompletedElementsInOrder("Task_ApproveTrip", "Task_BookFlight", "Task_BookHotel", "EndEvent_TripBooked")
                .hasVariableNames("flightBookingId", "hotelBookingId");
    }

    @Test
    void rejectedTripBooksNothing() {
        ProcessInstanceEvent trip = requestTrip("Vienna");

        processTestContext.completeUserTask(
                "Task_ApproveTrip", Map.of("approved", false, "rejectionReason", "Please join remotely"));

        assertThat(trip).isCompleted().hasCompletedElements("EndEvent_TripRejected");
    }

    @Test
    void noHotelCancelsTheFlight() {
        ProcessInstanceEvent trip = requestTrip("Paris");

        processTestContext.completeUserTask("Task_ApproveTrip", Map.of("approved", true));

        assertThat(trip)
                .isCompleted()
                .hasTerminatedElements("Task_BookHotel")
                // the end event you add in block 3 gets its id from the Modeler, so find it by its name
                .hasCompletedElements(byId("Task_BookFlight"), byId("Task_CancelFlight"), byName("Trip cancelled"));
    }

    @Test
    void approverIsRemindedAfterTwoDays() {
        ProcessInstanceEvent trip = requestTrip("Vienna");

        processTestContext.increaseTime(Duration.ofDays(2));

        assertThat(trip).isActive().hasCompletedElements("Task_RemindApprover", "EndEvent_ApproverReminded");
    }

    private ProcessInstanceEvent requestTrip(String destination) {
        return client.newCreateInstanceCommand()
                .bpmnProcessId("business-trip")
                .latestVersion()
                .variables(Map.of(
                        "employee", "Alex Example",
                        "department", "Engineering",
                        "destination", destination,
                        "travelClass", "Economy",
                        "nights", 3,
                        "estimatedCosts", 900))
                .send()
                .join();
    }
}
