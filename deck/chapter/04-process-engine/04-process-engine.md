---
id: s-38037d29
layout: section
title: When a process engine pays off
index: "04"
icon: i-lucide-workflow
eyebrow: 04 · Process engine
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
layout: excalidraw
title: What orchestration means
eyebrow: 04 · Process engine
accent: blue
diagram: resources/04-process-engine/orchestration.excalidraw.svg
alt: "The process engine starts three steps one after the other: Approve trip,
  done by the line manager, Book flight, done by the airline API, and Book
  hotel, done by the hotel API."
side: left
ratio: "1.35/1"
height: 20rem
---

People and systems do the work. The engine is the **conductor**.

- It decides which step comes next
- “Book flight” is a command
- Each system knows only its own job
- One place shows the whole flow

---
id: s-9805140d
layout: hero
eyebrow: 04 · Process engine
accent: blue
---

# What does a process engine give you **out of the box**?

Let's follow one business trip.

---
id: s-f77604be
layout: content
title: Four places where a trip quietly breaks
eyebrow: 04 · Process engine
accent: blue
---

<DiagramFrame class="mb-4">
<Figure src="resources/04-process-engine/trip-breaks.excalidraw.svg" alt="One business trip as six steps: request trip, approve trip, book flight, book hotel, travel and reimburse expenses. Four of them carry a numbered failure point: 1 at approve trip, 2 at book flight, 3 at book hotel and 4 at reimburse expenses."></Figure>
</DiagramFrame>

<StepList>
<Step label="State">the request waits for the approver and must survive a restart</Step>
<Step label="Retry">the airline API is down; try again, but book only once</Step>
<Step label="Compensation">no hotel, so cancel the flight</Step>
<Step label="Visibility">the traveller asks where the reimbursement is</Step>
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
alt: "Job worker in four numbered steps: 1, the service task Book hotel with job
  type trip.bookHotel creates a job in the process engine. 2, the worker, your
  code, fetches the job. 3, it calls the hotel API. 4, it reports back to the
  engine."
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

<Card title="Technical failure" accent="blue" icon="i-lucide-server-crash">The hotel API is down. The engine tries again. If that fails too, it raises an incident and waits for someone to fix it.</Card>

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
id: s-e02fc51b
layout: content
title: Demo of Camunda 8
eyebrow: 04 · Process engine
accent: blue
---

The same business trip, now on a **real process engine**.

<CardGrid cols="3">

<Card title="Modeler" accent="blue" icon="i-lucide-workflow">Look at the BPMN file and deploy it to the engine.</Card>

<Card title="Tasklist" accent="blue-mid" icon="i-lucide-clipboard-check">Request a trip in a form, then approve it as the line manager.</Card>

<Card title="Operate" accent="blue" icon="i-lucide-activity">See where the trip stands, and retry a failed booking.</Card>

</CardGrid>

Watch for the four places: **state, retry, compensation, visibility.**

---
id: s-6c578bc6
layout: compare
title: So, can't we just use AI for this?
eyebrow: 04 · Process engine
accent: blue
leftTitle: What AI changes
rightTitle: What stays
---

AI is more than a new tool. **Like any digital transformation, it changes how we work.**

::left::

- Who does what, human or agent
- Receipts and emails become data
- More steps can be automated
- Some results become probabilistic

::right::

- A goal and an accountable owner
- A process worth automating
- Shared understanding of the work
- Someone who checks the result

---
id: s-cf650fd2
layout: content
title: Where AI helps in the BPM lifecycle
eyebrow: 04 · Process engine
accent: blue
---

<SplitView ratio="1/1.15">
<template #visual>
<Figure src="/resources/04-process-engine/bpm-lifecycle.svg" max-height="318px" alt="The BPM lifecycle as a small solar system: the phases 1 Model, 2 Implement, 3 Execute and 4 Optimize circle around the process"></Figure>
</template>
<StepList>
<Step label="Model">AI drafts a model from workshop notes, the experts correct it</Step>
<Step label="Implement">AI drafts forms and tests, developers review them</Step>
<Step label="Execute">AI reads the receipts as one step, the process stays in control</Step>
<Step label="Optimize">AI finds patterns in past trips, the process owner decides what changes</Step>
</StepList>
</SplitView>

**Documenting gets automated. Designing becomes more important.**
