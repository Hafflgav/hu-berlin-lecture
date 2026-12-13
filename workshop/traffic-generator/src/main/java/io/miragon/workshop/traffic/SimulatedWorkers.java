package io.miragon.workshop.traffic;

import io.camunda.client.CamundaClient;
import io.camunda.client.api.response.ActivatedJob;
import io.camunda.client.api.worker.JobClient;
import io.camunda.client.api.worker.JobHandler;
import java.time.Duration;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Simulated job workers for the four service tasks. Each one waits a little, like a real system
 * would, and answers in one of three ways: complete, BPMN error or failure.
 */
@Component
class SimulatedWorkers {

    private static final Logger log = LoggerFactory.getLogger(SimulatedWorkers.class);

    /** Set on the job with its last failure; a retry in Operate then finds the outage over. */
    private static final String OUTAGE_OVER = "tinwingOutageOver";

    private final CamundaClient client;
    private final Settings settings;
    private final Stats stats;
    private final ScheduledExecutorService scheduler;

    SimulatedWorkers(CamundaClient client, Settings settings, Stats stats, ScheduledExecutorService scheduler) {
        this.client = client;
        this.settings = settings;
        this.stats = stats;
        this.scheduler = scheduler;
    }

    void open() {
        open("trip.bookFlight", this::bookFlight);
        open("trip.bookHotel", this::bookHotel);
        open("trip.cancelFlight", (jobClient, job) -> later(job, 800, () -> complete(jobClient, job, Map.of())));
        open("trip.remindApprover", (jobClient, job) -> later(job, 300, () -> {
            stats.reminders.incrementAndGet();
            complete(jobClient, job, Map.of());
        }));
    }

    /**
     * Tinwing Air has outages: for some trips the booking fails every time until the retries are
     * used up and the engine raises an incident. After a retry in Operate it works, also when the
     * generator was restarted in between: the last failure leaves a variable on the job.
     */
    private void bookFlight(JobClient jobClient, ActivatedJob job) {
        int trip = tripNumber(job);
        Random r = Rng.of(settings.seed, trip, 2);
        Map<String, Object> variables = job.getVariablesAsMap();
        boolean outage = Trip.FLAKY_AIRLINE.equals(variables.get(settings.var("airline")))
                && r.nextDouble() < 0.045
                && !Boolean.TRUE.equals(variables.get(OUTAGE_OVER));
        long delay = Rng.logNormalMillis(r, 1.2, 0.5);
        later(job, delay, () -> {
            if (outage) {
                boolean last = job.getRetries() <= 1;
                if (last) {
                    stats.incidents.incrementAndGet();
                    log.info("Trip {}: the Tinwing Air booking keeps failing, the engine raises an incident", trip);
                }
                var fail = jobClient.newFailCommand(job)
                        .retries(job.getRetries() - 1)
                        .retryBackoff(Duration.ofSeconds(2))
                        .errorMessage("Tinwing Air booking service timed out (HTTP 504)");
                if (last) {
                    fail = fail.variables(Map.<String, Object>of(OUTAGE_OVER, true));
                }
                fail.send();
            } else {
                complete(jobClient, job, Map.of("flightBookingId", "FL-SIM-" + trip));
            }
        });
    }

    /** Paris hotels are slow and often full. Elsewhere a room is rarely missing. */
    private void bookHotel(JobClient jobClient, ActivatedJob job) {
        int trip = tripNumber(job);
        Object destination = job.getVariablesAsMap().get(settings.var("destination"));
        boolean paris = "Paris".equals(destination);
        Random r = Rng.of(settings.seed, trip, 3);
        boolean noRoom = r.nextDouble() < (paris ? 0.35 : 0.08);
        long delay = paris ? Rng.logNormalMillis(r, 6, 0.6) : Rng.logNormalMillis(r, 1.2, 0.5);
        later(job, delay, () -> {
            if (noRoom) {
                stats.cancelled.incrementAndGet();
                jobClient.newThrowErrorCommand(job)
                        .errorCode("NO_HOTEL_AVAILABLE")
                        .errorMessage("No hotel room available in " + destination)
                        .send();
            } else {
                stats.booked.incrementAndGet();
                complete(jobClient, job, Map.of("hotelBookingId", "HT-SIM-" + trip));
            }
        });
    }

    private void open(String type, JobHandler handler) {
        client.newWorker()
                .jobType(SimulatedProcess.JOB_TYPE_PREFIX + type)
                .handler(handler)
                .name("traffic-generator")
                .maxJobsActive(500)
                // longer than the slowest simulated answer, so no job times out
                .timeout(Duration.ofMinutes(2))
                .open();
    }

    private void later(ActivatedJob job, long delayMillis, Runnable action) {
        scheduler.schedule(() -> {
            try {
                action.run();
            } catch (RuntimeException e) {
                log.warn("Could not answer job {}: {}", job.getKey(), e.getMessage());
            }
        }, delayMillis, TimeUnit.MILLISECONDS);
    }

    private void complete(JobClient jobClient, ActivatedJob job, Map<String, Object> variables) {
        jobClient.newCompleteCommand(job).variables(variables).send();
    }

    private int tripNumber(ActivatedJob job) {
        Object number = job.getVariablesAsMap().get(settings.var("tripNumber"));
        return number instanceof Number n ? n.intValue() : (int) (job.getProcessInstanceKey() % 100_000);
    }
}
