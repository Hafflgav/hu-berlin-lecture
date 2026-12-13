# What the traffic generator builds in

Spoiler for block 4: read this after you have looked at Optimize yourself.

The generator starts trips for its own copy of the finished process, `business-trip-sim` (*Business trip (simulated)*). Its job types start with `sim.`, so it never takes jobs or tasks of your process `business-trip`. All names (people, airlines) are made up.

## The patterns

| Pattern | How it is simulated | Where Optimize shows it |
|---|---|---|
| Paris is a problem | 16 % of trips go to Paris. Paris hotels answer slowly (median 6 s instead of about 1 s) and are full in 35 % of the bookings (8 % elsewhere). | Task analysis on *Book hotel*: the outliers share `destination=Paris`. The report *Cancelled trips by destination*: Paris is the biggest bar by far. |
| People are the slowest step | The approver claims a task after about 6 s and decides after about 8 s more (median). | Instant dashboard: the bottleneck heatmap glows on *Approve trip*. |
| Expensive trips wait | Trips above 2,000 EUR wait twice as long for the approver to pick them up and are rejected in 20 % of the cases (8 % otherwise). | A report with View *User task* and Measure *Duration* for *Approve trip*: run it once as it is and once with a variable filter `estimatedCosts` greater than 2000. |
| Reminders | The reminder timer waits 30 s. That stands for the 2 days of the real model. About one trip in eight gets a reminder. | A report with View *Flow node* and Measure *Count*: look at *Remind approver*. |
| Forgotten tasks | 3 % of the approvals are never touched. | Instant dashboard: trips still running in *Approve trip*. |
| One airline has outages | 35 % of the trips fly with Tinwing Air. For 4.5 % of them the booking fails three times in a row, so the engine raises an incident. Driftwood Air never fails. | Instant dashboard: *Open incidents*. Operate: the incidents at *Book flight*, message `Tinwing Air booking service timed out (HTTP 504)`. |

With the defaults (`--trips=300 --seed=42`) a run ends with about these numbers: 264 approved, 30 rejected, 6 left open, 227 booked, 33 cancelled because no hotel was free (22 of them to Paris), about 40 reminders and 4 incidents raised.

## The incidents

Retry them in Operate while a generator runs, the same run or a new one: the airline then answers, and the trips go on. Incidents left open stay open, as they would in a real system.

## Options

Pass the options in `spring-boot.run.arguments`, each with two leading dashes, for example:

```bash
./mvnw -pl traffic-generator spring-boot:run "-Dspring-boot.run.arguments=--trips=100 --rate=3"
```

| Option | Default | What it does |
|---|---|---|
| `--trips` | 300 | How many trips to start |
| `--rate` | 1.5 | Average number of new trips per second (random arrivals around this rate) |
| `--seed` | 42 | Same seed, same trips. Change it for other data. |
| `--continuous` | false | Keep starting trips until you stop the generator |
| `--variable-prefix` | (none) | Prefix for the business variables. Use `business_` on a SaaS cluster whose Optimize data filter you have not changed. |
| `--reminder-after` | PT30S | How long the reminder timer waits |
