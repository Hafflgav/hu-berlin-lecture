package io.miragon.workshop.traffic;

import io.camunda.client.CamundaClient;
import java.util.Random;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;

/** Deploys the simulated process, starts the simulation and the trips, then keeps running. */
@Component
class Generator implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(Generator.class);

    private final CamundaClient client;
    private final Settings settings;
    private final Stats stats;
    private final SimulatedProcess process;
    private final SimulatedWorkers workers;
    private final SimulatedApprover approver;
    private final ScheduledExecutorService scheduler;

    Generator(CamundaClient client, Settings settings, Stats stats, SimulatedProcess process,
              SimulatedWorkers workers, SimulatedApprover approver, ScheduledExecutorService scheduler) {
        this.client = client;
        this.settings = settings;
        this.stats = stats;
        this.process = process;
        this.workers = workers;
        this.approver = approver;
        this.scheduler = scheduler;
    }

    @Override
    public void run(String... args) throws InterruptedException {
        int version = process.deploy();
        log.info("Deployed {} (version {}). Trips: {}, about {} per second, seed {}.",
                SimulatedProcess.PROCESS_ID, version, settings.continuous ? "until you stop me" : settings.trips,
                settings.rate, settings.seed);
        workers.open();
        approver.start();
        long startedAt = System.nanoTime();
        int planned = settings.continuous ? 0 : settings.trips;
        AtomicReference<String> lastLine = new AtomicReference<>("");
        scheduler.scheduleAtFixedRate(() -> {
            // print a progress line every 10 seconds, but only when something happened
            String counts = stats.counts(planned);
            if (!counts.equals(lastLine.getAndSet(counts))) {
                log.info(stats.line(TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - startedAt), planned));
            }
        }, 10, 10, TimeUnit.SECONDS);

        Random arrivals = new Random(settings.seed);
        for (int number = 1; settings.continuous || number <= settings.trips; number++) {
            Trip trip = Trip.random(number, settings.seed);
            client.newCreateInstanceCommand()
                    .bpmnProcessId(SimulatedProcess.PROCESS_ID)
                    .latestVersion()
                    .variables(trip.variables(settings))
                    .send()
                    .whenComplete((created, failure) -> {
                        if (failure == null) {
                            approver.register(created.getProcessInstanceKey(), trip);
                            stats.started.incrementAndGet();
                        } else {
                            log.warn("Could not start trip {}: {}", trip.number(), failure.getMessage());
                        }
                    });
            // random arrivals: the gaps follow an exponential distribution around 1 / rate
            Thread.sleep(Math.round(-Math.log(1 - arrivals.nextDouble()) / settings.rate * 1000));
        }
        log.info("All {} trips are started. The simulation keeps running, so a retry in Operate works."
                + " Stop it with Ctrl+C.", settings.trips);
        new CountDownLatch(1).await();
    }

    @Configuration
    static class SchedulerConfiguration {

        @Bean(destroyMethod = "shutdownNow")
        ScheduledExecutorService scheduler() {
            return Executors.newScheduledThreadPool(4);
        }
    }
}
