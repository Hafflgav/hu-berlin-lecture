package io.miragon.workshop.traffic;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Generates a few hundred business trips, so Optimize has something to analyse.
 *
 * <p>It deploys its own copy of the finished process (id {@code business-trip-sim}, job types
 * {@code sim.trip.*}) and runs simulated workers and a simulated approver for it. It never takes
 * jobs or tasks of your process {@code business-trip}. See PATTERNS.md for what it builds in.
 */
@SpringBootApplication
public class TrafficGeneratorApplication {

    public static void main(String[] args) {
        SpringApplication.run(TrafficGeneratorApplication.class, args);
    }
}
