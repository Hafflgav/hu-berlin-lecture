# Block 4: a month of trips

> **Time:** 14 minutes · **Tools:** Optimize · **Code:** none

In the lecture, nobody had an overview: which trips fail, where they wait, and why. One trip in Operate cannot tell you that. A month of trips can, and Optimize shows them in one place.

The traffic generator plays that month: 300 trips, about what a company of a few hundred people books, compressed into four minutes. It has a few patterns built in. Your job is to find them.

**No Optimize on your laptop?** Follow the instructor's screen and answer the questions in the chat.

## Goals

- You read the instant dashboard of a process: where trips wait, and where they lose time.
- You let the task analysis find the slow steps, and what the slow trips have in common.
- You build a report that answers one question with a number.

## Steps

### 1. Start the traffic generator

Skip this step if you started the generator at the end of block 1.

Open a terminal in the `workshop` folder (a second one, if your trip app runs in a terminal):

```bash
./mvnw -pl traffic-generator spring-boot:run
```

The generator deploys its own copy of the finished process, *Business trip (simulated)*, and starts trips:

```text
Deployed business-trip-sim (version 1). Trips: 300, about 1.5 per second, seed 42.
[ 0:40] trips 62/300 | approved 31, rejected 3, left open 3 | booked 20, no hotel 5 | reminders 0 | incidents raised 0
```

After about four minutes it logs `All 300 trips are started`. Leave it running until the end of the block: its simulated approver and workers finish the trips that are still under way.

The copy has its own job types, so the generator never takes the tasks or jobs of your trips. In the copy, 30 seconds stand for the 2 days of the reminder timer.

### 2. Open Optimize

Open http://localhost:8083 and log in with `demo` / `demo`. The login page comes from Keycloak, the identity provider in the stack.

The start page counts the processes the engine runs and lists them under *Process dashboards and KPIs*:

![The start page of Optimize](img/4-optimize-home.png)

Optimize imports the engine's data about a minute behind. If *Business trip (simulated)* is missing, wait and reload the page.

### 3. Read the instant dashboard

Click *Business trip (simulated)*. Optimize opens its instant process dashboard; it builds one for every process without any setup.

![The instant dashboard: where the open trips are right now](img/4-optimize-instant.png)

- *Currently running processes* shows where the open trips are right now. The number over *Approve trip* counts the trips that wait for an approver. A number over *Book flight* counts trips that are stuck in an incident.
- The tiles below count the trips that came in, the ones still running, the ones that ended, and the open incidents.

Scroll to the bottom. *Bottlenecks in the process ended in the last 6 months* colours each step by the time the finished trips spent in it. Red is slow:

![Where the finished trips spent their time](img/4-optimize-bottlenecks.png)

Post in the chat: which step costs the most time, and why might that be?

### 4. Find the slow hotel bookings

1. In the menu on the left, open **Analysis**, then **Task analysis**.
2. Click **Select process**, pick *Business trip (simulated)* under **Name** and leave **Version** on *All*. Click next to the box to close it.

The heatmap now shows where steps took much longer than usual, and the table *Outliers* lists them step by step:

![Task analysis: steps with outliers](img/4-optimize-heatmap.png)

3. In the row *Book hotel*, click **View details**.

The chart shows how long the bookings took. Most took a second or two, a few took much longer; those outliers are blue. Under *Common significant variables*, Optimize names what the slow bookings have in common:

![The slow hotel bookings and what they share](img/4-optimize-task-analysis.png)

Nobody told Optimize which variable to look at: it found the pattern in the data. The task analysis only counts steps that have completed.

### 5. Build a report: which trips get cancelled?

Every trip without a hotel ran *Cancel flight*. Count those trips by destination:

1. Open **Collections**, click **Create new** and choose **Report**.
2. Under **Select one or more processes**, pick *Business trip (simulated)*. Click **Blank report** on the right, then **Create report**.
3. Replace the name *Blank report* at the top with `Cancelled trips by destination`.
4. Under **Report setup** on the right, set **View** to *Process instance*; **Measure** shows *Count*. Set **Group by** to *Variable* and then *destination*. Above the chart, set **Visualization** to *Bar chart*.
5. Open **Filters**, click **Add** next to **Filter process instances** and choose **Flow node execution**. Click *Cancel flight* in the diagram, then **Add filter**:

![The filter: only trips that ran Cancel flight](img/4-optimize-filter.png)

6. Click **Run**. Above the chart, Optimize says how many of the trips the filter leaves:

![Cancelled trips by destination](img/4-optimize-report.png)

Click **Save** to keep the report.

### 6. Ask your own question

Pick one question, find the answer and post it in the chat, with a number or a screenshot:

| Question | Where to start |
|---|---|
| Do expensive trips wait longer for approval? | A report with View *User task* and Measure *Duration*. Run it once as it is and once with a *Variable* filter on `estimatedCosts` |
| How many trips got a reminder? | A report with View *Flow node* and Measure *Count* |
| Which airline causes the incidents? | Operate: the incidents of *Business trip (simulated)*. Or a report grouped by the variable `airline`, with the filter *Incident* |
| Which department travels the most? | A report grouped by the variable `department` |

## Self-check

- [ ] Optimize lists *Business trip (simulated)* with about 300 trips.
- [ ] You can name the step where the trips spend most of their time.
- [ ] You can name what the slow hotel bookings have in common.
- [ ] Your report shows the cancelled trips by destination.
- [ ] You posted one finding of your own in the chat.

## Hints

<details>
<summary>Optimize shows no data, or the process is missing</summary>

Optimize only runs in the stack with Optimize (`stack/docker-compose-optimize.yaml`), not in the light stack. It imports the data about a minute behind the engine: wait and reload. Open it as `localhost`, not as `127.0.0.1`: the login only accepts the address it was set up with.
</details>

<details>
<summary>My numbers differ from the pictures</summary>

The generator draws its trips at random from a fixed seed, so with the defaults you get nearly the same trips as in the pictures. The durations depend on your laptop, so the outliers can shift a little. Did you start the generator twice? Each run adds another 300 trips.
</details>

## Catch-up

There is nothing to catch up: this block changes no code and no model. If Optimize does not run on your laptop, follow the instructor's screen.

## Next

- [Extras](extras.md) for the time that is left.
- After the debrief: [what the generator builds in](../traffic-generator/PATTERNS.md).
