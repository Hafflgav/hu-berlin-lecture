package io.miragon.workshop.traffic;

import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Component;

/** Counts what happened, for the progress line. */
@Component
class Stats {

    final AtomicInteger started = new AtomicInteger();
    final AtomicInteger approved = new AtomicInteger();
    final AtomicInteger rejected = new AtomicInteger();
    final AtomicInteger leftOpen = new AtomicInteger();
    final AtomicInteger reminders = new AtomicInteger();
    final AtomicInteger booked = new AtomicInteger();
    final AtomicInteger cancelled = new AtomicInteger();
    final AtomicInteger incidents = new AtomicInteger();

    String line(long elapsedSeconds, int planned) {
        return String.format("[%2d:%02d] %s", elapsedSeconds / 60, elapsedSeconds % 60, counts(planned));
    }

    String counts(int planned) {
        String total = planned > 0 ? "/" + planned : "";
        return String.format(
                "trips %d%s | approved %d, rejected %d, left open %d | booked %d, no hotel %d"
                        + " | reminders %d | incidents raised %d",
                started.get(), total, approved.get(), rejected.get(), leftOpen.get(), booked.get(), cancelled.get(),
                reminders.get(), incidents.get());
    }
}
