---
id: s-39399cc4
layout: section
title: Conducting a process discovery
index: "03"
icon: i-lucide-search
eyebrow: 03 · Discovery
accent: blue
---

# From vague requirements to **concrete processes**

How do we get every perspective into one room?

---
id: s-0d8fa76f
layout: excalidraw
title: Our path through discovery
eyebrow: 03 · Discovery
accent: blue
diagram: resources/03-discovery/discovery-path.excalidraw.svg
alt: "The discovery path from left to right: vague requirements lead to a Big
  Picture Event Storming board, which helps to understand the domain. One
  cluster of the board is zoomed into a process model, made with t.BPM or
  Process Event Storming to look closely at one subdomain. Its steps become the
  top row of a feature map that collects requirements and features."
---

First the whole domain, then one part of it, then the **features** that part needs.

---
id: s-70b4cbba
layout: content-image
title: The classic workshop
eyebrow: 03 · Discovery
accent: blue
image: /resources/03-discovery/frustrated-at-laptop.jpg
imageAlt: "A man in a blue jacket sits at his laptop and holds his head in both hands."
---

Many process models are made like this, and they **go out of date** fast.

- Someone shares a screen and types into the tool
- Most people watch, a few join in
- One loud voice describes most of the process
- The model differs from how the work really runs

---
id: s-ecb39707
layout: goodbad
title: Interview or collaborative modelling?
eyebrow: 03 · Discovery
leftIsGood: false
accent: blue
---

::left::

**Interview plus modelling tool**

- One person models, others dictate
- To change something, you interrupt
- The modeller owns the model

::right::

**Collaborative workshop**

- Everyone models together
- To change something, you move a card
- The team owns the model

::legend::

Luebbe & Weske (HPI, CAiSE 2011) compared one-to-one sessions: with tangible models, people reviewed and corrected more than in an interview. Groups were not tested.

---
id: s-578086cd
layout: hero
eyebrow: 03 · Discovery
accent: blue
---

# “That's not **our** process.”

What the business told IT after the first prototype at a large insurer.

---
id: s-1036693a
layout: content
title: What really happened
eyebrow: 03 · Discovery
accent: blue
---

The prototype was close, but the business did not **recognize it**.

<StepList>
<Step label="No direct line">business and IT never talked to each other</Step>
<Step label="Specification">IT built a prototype from the written spec</Step>
<Step label="Joint workshop">the real process had almost the same logic as the prototype</Step>
<Step label="Different words">the prototype said “Check application”, the business “Pre-entry”</Step>
</StepList>

---
id: s-e9f39a85
layout: subsection
index: "3.1"
eyebrow: 03 · Discovery
accent: blue
---

# What we want to **find out together**

Three goals: one language, clear boundaries, and where to invest.

---
id: s-64062b6c
layout: content
title: "Goal 1: one shared language"
eyebrow: 03 · Discovery
accent: blue
---

In a **ubiquitous language**, business and IT use the same words: in conversation, in the model and in the software.

<CardGrid cols="3">

<Card title="Shared" accent="blue" icon="i-lucide-messages-square">Business and IT agree on one word per concept. The insurer had two.</Card>

<Card title="Precise" accent="blue-mid" icon="i-lucide-crosshair">Every term has exactly one meaning, and everyone uses it that way.</Card>

<Card title="Bounded" accent="blue" icon="i-lucide-square-dashed">It holds inside one context. One language across a company is a myth.</Card>

</CardGrid>

---
id: s-bafc1052
layout: content
title: "Goal 2: clear boundaries"
eyebrow: 03 · Discovery
accent: blue
---

A **bounded context** is where one model applies and every word has one meaning.

| Word | Trip approval | Booking and travel | Expense reimbursement |
|---|---|---|---|
| **Trip** | A request to decide on | An itinerary to book | A stack of receipts |
| **Approved** | The line manager said yes | Not used here | Receipts accepted |
| **Cost** | An estimate | The booked price | Money paid back |

**Where a word changes its meaning, you have found a context boundary.**

---
id: s-280b102b
layout: content
title: "Goal 3: know where to invest"
eyebrow: 03 · Discovery
accent: blue
---

A business has three kinds of subdomain. Not all deserve custom software.

<CardGrid cols="3">

<Card title="Core" accent="blue" icon="i-lucide-gem">

What sets you apart. **Build** it and invest.

Business trip: nobody's core, unless you sell travel.

</Card>

<Card title="Supporting" accent="blue-mid" icon="i-lucide-wrench">

You need it, but it wins no customers. **Build lean or adapt.**

Business trip: the approval with your own rules.

</Card>

<Card title="Generic" accent="blue" icon="i-lucide-package">

The same everywhere. **Buy** it.

Business trip: booking and accounting.

</Card>

</CardGrid>

For the business trip, use **your own process model on an off-the-shelf engine.**

---
id: s-b919797d
layout: subsection
index: "3.2"
eyebrow: 03 · Discovery
accent: blue
---

# Big Picture **Event Storming**

The whole story on one wall.

---
id: s-9f0a92a3
layout: content-image
title: Start with the events
eyebrow: 03 · Discovery
accent: blue
image: /resources/03-discovery/es-wall.jpg
imageAlt: "A workshop participant, seen from behind, reads orange event sticky notes on a window."
---

People rarely argue about “Trip approved”: it either happened or it did not.

- Events on orange stickies, along one timeline
- Everyone has a pen and writes at the same time
- A dispute gets a pink hotspot, and you move on
- Invented by Alberto Brandolini in 2013

---
id: s-470286ac
layout: content
title: From chaos to structure
eyebrow: 03 · Discovery
accent: blue
---

<SplitView ratio="1.15/1">
<template #visual>
<Figure src="resources/03-discovery/es-window.jpg" alt="Two workshop participants, seen from behind, sort about twenty orange event sticky notes on a large window." max-height="320px" caption="Sorting the events together."></Figure>
</template>

<StepList>
<Step label="Chaotic exploration">everyone writes events</Step>
<Step label="Timeline">sort them, mark the pivotal events</Step>
<Step label="People and systems">who acts, what they use</Step>
<Step label="Hotspots and ideas">name problems and fixes</Step>
<Step label="Bounded contexts">cut where meanings change</Step>
</StepList>

</SplitView>

---
id: s-8b9087f6
layout: bpmn
title: The business trip as a Big Picture
eyebrow: 03 · Discovery
accent: blue
diagramAlt: "Big Picture Event Storming board of the business trip: ten domain events on a timeline, split by dashed lines into the contexts Trip approval, Booking and travel and Expense reimbursement, with the pivotal events Trip approved, Trip completed and Expenses reimbursed, three hotspots, an idea, the actors Traveller, Travel office and Finance, and the alternative events Trip rejected, Hotel booking failed and Flight cancelled."
---

<EventStorming eventStormingFilePath="/resources/03-discovery/business-trip.storm" :typeCaptions="false"></EventStorming>

::caption::

Each context ends with a pivotal event. Hotspots mark open questions, like “Hotel full, flight paid. Who cancels?”

---
id: s-218447e0
layout: content
title: Hotspots point to candidates
eyebrow: 03 · Discovery
accent: blue
---

Write the steps around a hotspot as when-then rules (policies): “When the trip is approved, book the flight.” Then ask: **how does the system know?**

<CardGrid cols="4">

<Card title="It waits" accent="blue" icon="i-lucide-hourglass">Has the approver decided yet?</Card>

<Card title="It counts down" accent="blue-mid" icon="i-lucide-alarm-clock">Two days, still no decision?</Card>

<Card title="It must undo" accent="blue" icon="i-lucide-undo-2">Which flight is already paid?</Card>

<Card title="It delegates" accent="blue-mid" icon="i-lucide-clipboard-list">Who books, and by when?</Card>

</CardGrid>

**If the answer needs memory, the process is a candidate for an engine.**

---
id: s-dc42d313
layout: compare
title: From the big picture to one process
eyebrow: 03 · Discovery
accent: blue
leftTitle: Big Picture Event Storming
rightTitle: t.BPM workshop
---

We go deeper where the domain **needs the most improvement**.

::left::

- The whole business trip
- Everyone who is involved
- Shows where the problems are

::right::

- One part of it, such as booking
- Only the people who know that part
- Shows each step and exception

---
id: s-f3361a75
layout: subsection
index: "3.3"
eyebrow: 03 · Discovery
accent: blue
---

# **t.BPM**: BPMN you can touch

Tangible business process modelling: one process, in depth.

---
id: s-475c4fef
layout: content
title: The model on the table
eyebrow: 03 · Discovery
accent: blue
---

<Figure src="resources/03-discovery/tbpm-table.jpg" alt="Overhead view of a table covered with yellow t.BPM tiles, round events, task cards, diamond gateways and arrows, plus pink notes, markers and a buzzer." max-height="300px" caption="Four card types: activity, event, gateway, document. If two people disagree, they point at **the same card**."></Figure>

---
id: s-a63b7f48
layout: content
title: Four phases to a model
eyebrow: 03 · Discovery
accent: blue
---

The process in the photos: building a house, from “Plot acquired” to “Moved in”.

<CardGrid cols="4">

<MediaCard title="1 Frame" image="/resources/03-discovery/tbpm-phase-1.jpg" image-alt="Two round event tiles: the start and the end of the house-building process." image-fit="contain" accent="blue">Agree on scope, start and end. Leave notation debates for later.</MediaCard>

<MediaCard title="2 Approach" image="/resources/03-discovery/tbpm-phase-2.jpg" image-alt="A row of four task tiles between the start and the end event." image-fit="contain" accent="blue-mid">Lay out only the happy path. Exceptions wait.</MediaCard>

<MediaCard title="3 Enrich" image="/resources/03-discovery/tbpm-phase-3.jpg" image-alt="The model enriched with gateways, document tiles and role notes." image-fit="contain" accent="blue">Add roles, documents and exceptions. You can still move every card.</MediaCard>

<MediaCard title="4 Validate" image="/resources/03-discovery/tbpm-phase-4.jpg" image-alt="The finished model on the table, with a toy figure as the token." image-fit="contain" accent="blue-mid">Play it through with a token. Missing steps turn up here.</MediaCard>

</CardGrid>

---
id: s-e45d41b9
layout: content
title: Feature map with process context
eyebrow: 03 · Discovery
accent: blue
---

In this bike leasing example, every feature has **its place in the process**.

<DiagramFrame>
<Figure src="resources/03-discovery/feature-map.png" alt="Bike leasing process as a BPMN model, from Leasing application received to Leasing active or Application rejected, with five orange feature notes: the app skeleton on the pool, application validation on Validate application, credit check and decision on Check credit rating, contract services on Send contract and contract partners on Order bike." max-height="260px"></Figure>
</DiagramFrame>

---
id: s-4d11b9ab
layout: content
title: Which method when?
eyebrow: 03 · Discovery
accent: blue
---

We combine them: each one answers a different question.

| You want to know | Reach for | You get |
|---|---|---|
| What happens end to end? | Big Picture Event Storming | Timeline, hotspots |
| How does one process run? | t.BPM or Process Event Storming | Validated model |
| What do we have to build? | Feature map | Features per step |
| What does an expert know? | Interview | One view, in depth |
| What really happened? | Documents, event logs | Facts, not reasons |

**One person typing while the others watch is still an interview.**

---
id: s-1b45cf63
layout: content
title: What discovery gives you
eyebrow: 03 · Discovery
accent: blue
---

With these three, you can decide what to automate.

<CardGrid cols="3">

<Card title="Shared understanding" accent="blue" icon="i-lucide-users">Everyone tells the same story, in the same words.</Card>

<Card title="Hotspots" accent="blue-mid" icon="i-lucide-flame">Problems and open questions, visible to everyone.</Card>

<Card title="Automation candidates" accent="blue" icon="i-lucide-workflow">Processes that wait, count down, undo or delegate.</Card>

</CardGrid>

---
id: s-8bd6b88e
layout: content
title: "Your turn: discovery"
eyebrow: 03 · Discovery
accent: blue
---

<QuizTime name="How do you discover a process?" href="https://create.kahoot.it/details/73acb8ef-78fd-4aee-bfa0-697bb570dea8" join="https://kahoot.it" kicker="Kahoot quiz" questions="6">Six questions on Event Storming and t.BPM.</QuizTime>

---
id: s-49fd4397
layout: hero
eyebrow: 03 · Discovery
accent: blue
---

# Which processes deserve a **process engine**?
