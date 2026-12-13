package io.miragon.workshop.traffic;

import io.camunda.client.CamundaClient;
import io.camunda.client.api.search.enums.UserTaskState;
import io.camunda.client.api.search.response.UserTask;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * Plays the line managers. It looks for new "Approve trip" tasks every second, claims each one for
 * the lead of the department after a while, and approves or rejects it after another while.
 * Expensive trips wait longer and are rejected more often. A few tasks are never touched.
 */
@Component
class SimulatedApprover {

    private static final Logger log = LoggerFactory.getLogger(SimulatedApprover.class);
    private static final List<String> REASONS = List.of(
            "Please join remotely", "Over the travel budget", "Book a cheaper hotel and ask again",
            "Not needed this quarter");

    private final CamundaClient client;
    private final Settings settings;
    private final Stats stats;
    private final ScheduledExecutorService scheduler;
    private final Map<Long, Trip> tripsByInstance = new ConcurrentHashMap<>();
    private final Set<Long> seen = ConcurrentHashMap.newKeySet();

    SimulatedApprover(CamundaClient client, Settings settings, Stats stats, ScheduledExecutorService scheduler) {
        this.client = client;
        this.settings = settings;
        this.stats = stats;
        this.scheduler = scheduler;
    }

    void register(long processInstanceKey, Trip trip) {
        tripsByInstance.put(processInstanceKey, trip);
    }

    void start() {
        scheduler.scheduleWithFixedDelay(this::poll, 1, 1, TimeUnit.SECONDS);
    }

    private void poll() {
        try {
            List<UserTask> tasks = client.newUserTaskSearchRequest()
                    .filter(f -> f.bpmnProcessId(SimulatedProcess.PROCESS_ID).state(UserTaskState.CREATED))
                    .page(p -> p.limit(500))
                    .send()
                    .join()
                    .items();
            tasks.stream().filter(task -> seen.add(task.getUserTaskKey())).forEach(this::plan);
        } catch (RuntimeException e) {
            log.warn("Could not look for tasks: {}", e.getMessage());
        }
    }

    private void plan(UserTask task) {
        Trip trip = tripsByInstance.get(task.getProcessInstanceKey());
        if (trip == null) {
            // a trip from an earlier run of the generator: approve it quickly
            trip = Trip.random((int) (task.getProcessInstanceKey() % 100_000), settings.seed);
        }
        Random r = Rng.of(settings.seed, trip.number(), 6);
        if (r.nextDouble() < 0.03) {
            stats.leftOpen.incrementAndGet();
            return;
        }
        boolean expensive = trip.estimatedCosts() > 2000;
        boolean reject = r.nextDouble() < (expensive ? 0.2 : 0.08);
        long pickUp = Rng.logNormalMillis(r, 6, 0.8) * (expensive ? 2 : 1);
        long work = Math.round(Rng.logNormalMillis(r, 8, 0.6) * (expensive ? 1.5 : 1));
        String assignee = "lead-" + trip.department().toLowerCase();
        String reason = REASONS.get(r.nextInt(REASONS.size()));

        scheduler.schedule(() -> run("claim", () -> client.newAssignUserTaskCommand(task.getUserTaskKey())
                .assignee(assignee).send().join()), pickUp, TimeUnit.MILLISECONDS);
        scheduler.schedule(() -> run("complete", () -> {
            Map<String, Object> variables = new LinkedHashMap<>();
            variables.put("approved", !reject);
            if (!settings.variablePrefix.isEmpty()) {
                variables.put(settings.var("approved"), !reject);
            }
            if (reject) {
                variables.put(settings.var("rejectionReason"), reason);
            }
            client.newCompleteUserTaskCommand(task.getUserTaskKey()).variables(variables).send().join();
            (reject ? stats.rejected : stats.approved).incrementAndGet();
        }), pickUp + work, TimeUnit.MILLISECONDS);
    }

    private void run(String what, Runnable command) {
        try {
            command.run();
        } catch (RuntimeException e) {
            log.debug("Could not {} a task: {}", what, e.getMessage());
        }
    }
}
