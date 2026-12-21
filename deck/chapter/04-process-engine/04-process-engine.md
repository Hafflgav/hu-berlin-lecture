---
id: s-38037d29
layout: section
title: Process engine
index: "04"
icon: i-lucide-workflow
eyebrow: Chapter 04
accent: blue
---

# When a process engine **pays off**

And when something simpler does the job.

---
id: s-01e5ccb8
layout: excalidraw
title: The automation spectrum
eyebrow: 04 · Process engine
accent: blue
diagram: resources/04-process-engine/automation-spectrum.excalidraw.svg
alt: "Two-axis map of six automation approaches, from clear rules to judgement and from one step to end-to-end coordination: script or batch job, integration platform and RPA bot sit side by side at one step in the clear-rules half, a low-code app sits one level higher, the process engine sits top left for end-to-end coordination, and the AI agent stands alone on the judgement side."
---

Most processes we automate combine several of these approaches.

---
id: s-9c2304c5
layout: content
title: What each approach is good at
eyebrow: 04 · Process engine
accent: blue
---

An engine coordinates the steps. An API or a bot connects one step to a system.

| Approach | Good at | Wrong fit when |
|---|---|---|
| Script or batch job | One task on a schedule | It must wait or undo steps |
| Integration platform | Data from A to B | People decide in between |
| RPA bot | Systems without an API | Screens change often |
| Low-code app | Simple flows, built fast | Rules and teams grow |
| Process engine | Long-running end-to-end work | Nothing needs coordinating |
| AI agent | Cases no rule covers | It replaces clear rules |

---
id: s-dfc4aa69
layout: compare
title: Orchestration or choreography?
eyebrow: 04 · Process engine
accent: blue
leftTitle: Orchestration
rightTitle: Choreography
---

Orchestration is command-driven. Choreography is event-driven.

::left::

- A conductor decides what runs next
- “Book flight” is a command
- One place shows the whole flow
- Risk: a central bottleneck

::right::

- Services react to what has happened
- “Trip completed” is an event
- Teams stay autonomous
- Risk: nobody sees the whole flow

---
id: s-993322e6
layout: window
title: Orchestrate inside, choreograph between
eyebrow: 04 · Process engine
accent: blue
tabs:
  - label: Inside a context
    icon: i-lucide-workflow
    caption: "**Inside Booking and travel:** one engine issues the commands Book flight and Book hotel."
  - label: Between contexts
    icon: i-lucide-megaphone
    caption: "**Between contexts:** Booking and travel emits Trip completed; Expense reimbursement reacts."
---

<Figure src="resources/04-process-engine/orchestrate-inside.excalidraw.svg" max-height="200px" alt="Inside the Booking and travel context, a process engine commands the two steps Book flight and Book hotel, which run one after the other"></Figure>

<Figure src="resources/04-process-engine/choreograph-between.excalidraw.svg" max-height="200px" alt="The Booking and travel context emits the event Trip completed, and the Expense reimbursement context reacts to it on its own"></Figure>

::lead::

Conway again: each team orchestrates its own context and publishes events to the others.

---
id: s-9805140d
layout: hero
eyebrow: 04 · Process engine
accent: blue
---

# Three weeks per business trip. How do you **keep track**?

Most of the time the process just waits.

---
id: s-f77604be
layout: content
title: Four places where a trip quietly breaks
eyebrow: 04 · Process engine
accent: blue
---

<DiagramFrame class="mb-4">
<Figure src="resources/04-process-engine/timeline-fail.excalidraw.svg" alt="Timeline of one business trip over twenty days with lanes for traveller, approver and travel office, a long wait for approval, the reimbursement at the end, and four numbered failure points"></Figure>
</DiagramFrame>

<StepList>
<Step label="State">the request waits for days and must survive a restart</Step>
<Step label="Retry">the airline API is down; try again, but book only once</Step>
<Step label="Compensation">no hotel, so cancel the flight</Step>
<Step label="Visibility">the traveller asks where the reimbursement is</Step>
</StepList>

---
id: s-dfdb3e67
layout: content
title: Build it yourself?
eyebrow: 04 · Process engine
accent: blue
---

<DiagramFrame class="mb-4">
<Figure src="resources/04-process-engine/roll-your-own.excalidraw.svg" alt="A hand-built workflow: a scheduled job runs every five minutes, a status table holds each trip request with its status and retry count, and a service with one big switch on the status calls the airline API and the hotel API and writes to an audit table"></Figure>
</DiagramFrame>

<StepList>
<Step label="Happy path">a scheduled job, a status table and a switch work fine</Step>
<Step label="In production">you add timers, retries, undo, audit, versions and locking</Step>
<Step label="In the end">

you have built **most of an engine, badly**

</Step>
</StepList>

---
id: s-e3658664
layout: content
title: An engine handles all four
eyebrow: 04 · Process engine
accent: blue
---

<CardGrid cols="4">

<Card title="State" accent="blue" icon="i-lucide-database">Saved after every step. A trip survives a restart.</Card>

<Card title="Retry" accent="blue-mid" icon="i-lucide-refresh-cw">A failed call runs again before anyone has to step in.</Card>

<Card title="Compensation" accent="blue" icon="i-lucide-undo-2">You model the undo step right next to the booking.</Card>

<Card title="Visibility" accent="blue-mid" icon="i-lucide-eye">You see where each trip stands and who decided what.</Card>

</CardGrid>

The engine executes **the BPMN file** itself.

---
id: s-20abf236
layout: excalidraw
title: "Saga: undo instead of rollback"
eyebrow: 04 · Process engine
accent: blue
diagram: resources/04-process-engine/saga.excalidraw.svg
alt: "Saga for booking a trip: book flight, book hotel, then book car fails; the compensations cancel the hotel first and the flight last"
---

The bookings share no transaction. If the car booking fails, the saga undoes the others, **most recent first**.

---
id: s-6725363a
layout: bpmn
title: Timers and escalation
eyebrow: 04 · Process engine
accent: blue
diagram: /resources/04-process-engine/approval-timers.bpmn
diagramAlt: "Approve trip with two timers: after two days a non-interrupting timer reminds the approver, after five days an interrupting timer lets a deputy decide"
mode: static
side: right
ratio: "1.4/1"
height: 320px
---

- **Non-interrupting:** sends a reminder and keeps the task open
- **Interrupting:** ends the task and lets a deputy decide
- Durations use ISO 8601: `P2D` is two days

---
id: s-b66b7693
layout: content
title: Retries, then an incident
eyebrow: 04 · Process engine
accent: blue
---

<DiagramFrame class="mb-4">
<Figure src="resources/04-process-engine/retry-loop.excalidraw.svg" alt="Retry loop: the job runs and fails with its state kept, then the engine checks whether retries are left; if yes, the job runs again after an optional delay, if no, it raises an incident"></Figure>
</DiagramFrame>

- Most failures we see are temporary
- Retries are **limited**, three attempts by default
- An **incident** pauses the trip until someone fixes the cause
- Then a retry continues the trip where it stopped

---
id: s-6a1cd1de
layout: compare
title: BPMN as an executable model
eyebrow: 04 · Process engine
accent: blue
leftTitle: Business reads
rightTitle: Engine reads
---

What the business reviews is what the engine runs.

::left::

- A diagram the owner can review
- No developer needed to explain it
- The same picture in every workshop
- Changes start in the model

::right::

- The same file, deployed as is
- Runs, waits and keeps versions
- Shows each trip's current step
- Stays up to date because it runs

---
id: s-54504b80
layout: excalidraw
title: How code meets the engine
eyebrow: 04 · Process engine
accent: blue
diagram: resources/04-process-engine/job-worker.excalidraw.svg
alt: "Job worker in four steps: the service task Book hotel with job type trip.bookHotel makes the process engine create a job (1), the worker, your code, activates it (2), calls the hotel API (3) and completes the job (4)."
---

The engine never calls your code: a worker **asks for jobs** of its type, does the work and reports back.

---
id: s-3968dd62
layout: content
title: What the worker reports back
eyebrow: 04 · Process engine
accent: blue
---

Every worker answers the engine in one of three ways.

<CardGrid cols="3">

<Card title="Complete" accent="blue" icon="i-lucide-circle-check">The hotel is booked. The worker returns the booking ID, and the token moves on.</Card>

<Card title="Business error" accent="blue-mid" icon="i-lucide-git-branch">“No hotel available” is a BPMN error. A boundary event catches it, and the model decides what follows.</Card>

<Card title="Technical failure" accent="blue" icon="i-lucide-server-crash">The hotel API is down. The engine tries again, then raises an incident.</Card>

</CardGrid>

The job type **links model and code**. A connector is a ready-made worker.

---
id: s-438153bc
layout: compare
title: Engine or something simpler?
eyebrow: 04 · Process engine
accent: mixed
leftTitle: Use an engine when
rightTitle: Use something simpler when
---

An engine is a platform you have to run. It pays off when there is a lot to coordinate.

::left::

- It takes weeks and waits for people
- It spans several systems or teams
- It needs timers, escalation or undo
- It needs status and an audit trail

::right::

- One person does it in one go
- Data only moves from A to B
- A standard product covers it
- The rules are still unclear

---
id: s-1a8fe2eb
layout: goodbad
title: A three-page form on the engine?
eyebrow: 04 · Process engine
prompt: "A traveller fills in a three-page trip request. Where does it belong?"
leftIsGood: true
accent: blue
---

::left::

**A web form first**, then the engine

- Three pages in one go
- Submit starts the process
- The engine takes over from there

::right::

**On the engine:** three user tasks

- Every form page is a user task
- The same traveller does all three
- Back to the task list after every page

::legend::

If there is nothing to coordinate, BPMN is **decoration**.

---
id: s-6a31e610
layout: bpmn
title: The business trip, executable
eyebrow: 04 · Process engine
accent: blue
diagram: /resources/04-process-engine/business-trip.bpmn
diagramAlt: "Business trip process: a trip is requested and approved or rejected, a reminder goes out after two days, the engine books flight and hotel, and if no hotel is available it cancels the flight"
mode: token
engine: zeebe
scenarios: /resources/04-process-engine/business-trip.scenarios.json
height: 360px
---

For the demo, approval and booking share one model, with **compensation** when no hotel is available.

---
id: s-e459c1f8
layout: content
title: "Placeholder: when an engine paid off"
eyebrow: 04 · Process engine
accent: blue
---

<Card title="Project story" accent="blue" icon="i-lucide-pencil">To be filled in by Thomas: an anonymized project where a process engine paid off, or where something simpler was the better call.</Card>
