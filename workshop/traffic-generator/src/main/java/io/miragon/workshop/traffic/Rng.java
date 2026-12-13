package io.miragon.workshop.traffic;

import java.util.Random;

/** Random numbers that depend only on the seed, the trip number and what they are for. */
final class Rng {

    private Rng() {
    }

    static Random of(long seed, long tripNumber, long purpose) {
        return new Random(seed * 1_000_003L + tripNumber * 7919L + purpose * 104_729L);
    }

    /** A log-normally distributed duration in milliseconds: many short ones, a few long ones. */
    static long logNormalMillis(Random r, double medianSeconds, double sigma) {
        return Math.round(1000 * medianSeconds * Math.exp(sigma * r.nextGaussian()));
    }
}
