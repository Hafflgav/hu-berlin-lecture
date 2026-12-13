package io.miragon.workshop.trip;

import io.camunda.client.annotation.JobWorker;
import io.camunda.client.annotation.Variable;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Sends the reminder when a trip has waited two days for approval. In the workshop it only
 * writes a log line: a real one would send an e-mail or a chat message.
 */
@Component
public class RemindApproverWorker {

    private static final Logger log = LoggerFactory.getLogger(RemindApproverWorker.class);

    @JobWorker(type = "trip.remindApprover")
    public void remindApprover(@Variable String employee, @Variable String destination) {
        log.info("Reminder sent: the trip of {} to {} still waits for approval", employee, destination);
    }
}
