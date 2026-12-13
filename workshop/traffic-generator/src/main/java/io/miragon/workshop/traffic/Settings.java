package io.miragon.workshop.traffic;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * Command line options, for example {@code --trips=100 --rate=3}. Pass them through Maven with
 * {@code "-Dspring-boot.run.arguments=--trips=100 --rate=3"}.
 */
@Component
public class Settings {

    /** How many trips to start. */
    @Value("${trips:300}")
    int trips;

    /** Average number of new trips per second (random arrivals around this rate). */
    @Value("${rate:1.5}")
    double rate;

    /** Seed for the random trips: the same seed gives the same trips. */
    @Value("${seed:42}")
    long seed;

    /** Keep starting trips until you stop the generator. */
    @Value("${continuous:false}")
    boolean continuous;

    /**
     * Prefix for the business variables. A new SaaS cluster sends only variables starting with
     * {@code business_} to Optimize, so use {@code --variable-prefix=business_} there.
     */
    @Value("${variable-prefix:}")
    String variablePrefix;

    /** How long the reminder timer waits: 30 seconds stand for the 2 days of the real model. */
    @Value("${reminder-after:PT30S}")
    String reminderAfter;

    String var(String name) {
        return variablePrefix + name;
    }
}
