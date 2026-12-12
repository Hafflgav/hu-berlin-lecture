---
id: s-39399cc4
layout: section
title: Discovery
index: "03"
icon: i-lucide-search
eyebrow: Chapter 03
accent: blue
---

# From vague wish to **concrete process**

Discover the process together before anyone builds it.

---
id: s-0d8fa76f
layout: excalidraw
title: From wish to candidate
eyebrow: 03 · Discovery
accent: blue
diagram: resources/03-discovery/discovery-path.excalidraw.svg
alt: "The discovery path from left to right: a vague wish leads to Strategic DDD with three bounded contexts, then to a Big Picture Event Storming board, and one cluster of that board is zoomed into a t.BPM process model that yields automation candidates."
---

In our projects, three methods turn a **vague wish** into processes worth automating.

---
id: s-70b4cbba
layout: content
title: The classic workshop
eyebrow: 03 · Discovery
accent: blue
---

Pure documentation has the **shortest half-life** in process management.

- Someone shares a screen and types into the tool
- Everyone else watches, few join in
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

**Interview and tool**

- One person models, others dictate
- Changes cost clicks and courage
- The modeller owns the model

::right::

**Collaborative workshop**

- Everyone models together
- A correction is moving a card
- The team owns the model

::legend::

Lübbe and Weske (HPI, CAiSE 2011) compared one-to-one sessions: tangible models brought more reflection and corrections than interviews. Groups were not tested.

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

**A shared language comes first.**

<StepList>
<Step label="No direct line">business and IT never talked to each other</Step>
<Step label="Specification">IT built a prototype from the written spec</Step>
<Step label="Joint workshop">the process logic turned out almost identical</Step>
<Step label="Different words">“Check application” was “Pre-entry” in daily work</Step>
</StepList>

---
id: s-e9f39a85
layout: subsection
index: "3.1"
eyebrow: 03 · Discovery
accent: blue
---

# Strategic **domain-driven design**

A shared language, and where it ends.

---
id: s-64062b6c
layout: content
title: Ubiquitous language
eyebrow: 03 · Discovery
accent: blue
---

After Eric Evans (2003): a **ubiquitous language** is the one language business and IT share, in every conversation, in the model and in the software.

<CardGrid cols="3">

<Card title="Shared" accent="blue" icon="i-lucide-messages-square">Business and IT use the same words. At the insurer, they did not.</Card>

<Card title="Precise" accent="blue-mid" icon="i-lucide-crosshair">Every term has exactly one meaning, and everyone uses it that way.</Card>

<Card title="Bounded" accent="blue" icon="i-lucide-square-dashed">It holds inside one context. One language across a company is a myth.</Card>

</CardGrid>

---
id: s-bafc1052
layout: content
title: One word, three meanings
eyebrow: 03 · Discovery
accent: blue
---

A **bounded context** is a part of the model with its own purpose, where every word has exactly one meaning.

| Word | Trip approval | Booking and travel | Expense reimbursement |
|---|---|---|---|
| **Trip** | A request to decide | An itinerary to book | A stack of receipts |
| **Approved** | The line manager said yes | Does not occur | Receipts accepted |
| **Cost** | An estimate | The booked price | Money paid back |

**Where a word changes its meaning, you have found a context boundary.**

---
id: s-280b102b
layout: content
title: Core, supporting, generic
eyebrow: 03 · Discovery
accent: blue
---

Not every part of the business deserves custom software.

<CardGrid cols="3">

<Card title="Core" accent="blue" icon="i-lucide-gem">

What sets you apart. **Build** it and invest.

Business trip: nobody's core, unless you sell travel.

</Card>

<Card title="Supporting" accent="blue-mid" icon="i-lucide-wrench">

Needed, but no edge. **Build lean or adapt.**

Business trip: the approval with your own rules.

</Card>

<Card title="Generic" accent="blue" icon="i-lucide-package">

The same everywhere. **Buy** it.

Business trip: booking and accounting.

</Card>

</CardGrid>

For the business trip, that means **your own process model on an off-the-shelf engine.**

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
title: One wall, all voices
eyebrow: 03 · Discovery
accent: blue
image: /resources/03-discovery/es-wall.jpg
imageAlt: "A workshop participant, seen from behind, reads orange event sticky notes on a window."
---

People rarely argue about “Trip approved”, but at length about “Trip approval”.

- Events on orange stickies, along one timeline
- Everyone writes, nobody holds the pen alone
- A dispute becomes a hotspot, not a debate
- Invented by Alberto Brandolini in 2013

---
id: s-470286ac
layout: content
title: From chaos to structure
eyebrow: 03 · Discovery
accent: blue
---

<SplitView ratio="1/2">
<template #visual>
<Figure src="resources/03-discovery/es-floor.jpg" alt="About twenty orange event sticky notes with handwritten events, scattered on a wooden floor." max-height="290px" caption="Phase 1: no order yet."></Figure>
</template>

<StepList>
<Step label="Chaotic exploration">everyone writes events</Step>
<Step label="Timeline">sort them, mark the pivotal events</Step>
<Step label="People and systems">who acts, what they use</Step>
<Step label="Hotspots and ideas">name problems and fixes</Step>
<Step label="Bounded contexts">cut where words change meaning</Step>
</StepList>

</SplitView>

---
id: s-8b9087f6
layout: bpmn
title: The business trip as a Big Picture
eyebrow: 03 · Discovery
accent: blue
diagramAlt: "Big Picture Event Storming board of the business trip: ten domain events on a timeline, split by dashed lines into the contexts Trip approval, Booking and travel and Expense reimbursement, with the pivotal events Trip approved, Trip completed and Expenses reimbursed, three hotspots, an idea, four actors and the alternative events Trip rejected, Hotel booking failed and Flight cancelled."
---

<EventStorming eventStormingFilePath="/resources/03-discovery/business-trip.storm" :typeCaptions="false"></EventStorming>

::caption::

Three contexts, three pivotal events and hotspots like “Hotel full, flight paid. Who cancels?”

---
id: s-218447e0
layout: content
title: Hotspots point to candidates
eyebrow: 03 · Discovery
accent: blue
---

Look at the policies around a hotspot, like “When the trip is approved, book the flight.” Read each aloud and ask: **how does it know?**

<CardGrid cols="4">

<Card title="It waits" accent="blue" icon="i-lucide-hourglass">Has the approver decided yet?</Card>

<Card title="It counts down" accent="blue-mid" icon="i-lucide-alarm-clock">Two days, still no decision?</Card>

<Card title="It must undo" accent="blue" icon="i-lucide-undo-2">Which flight is already paid?</Card>

<Card title="It delegates" accent="blue-mid" icon="i-lucide-clipboard-list">Who books, and by when?</Card>

</CardGrid>

**If the answer needs memory, you found a process for an engine.**

---
id: s-f3361a75
layout: subsection
index: "3.3"
eyebrow: 03 · Discovery
accent: blue
---

# **t.BPM**: BPMN you can touch

One process in depth, around a table.

---
id: s-475c4fef
layout: content
title: The model on the table
eyebrow: 03 · Discovery
accent: blue
---

<Figure src="resources/03-discovery/tbpm-table.jpg" alt="Overhead view of a table covered with yellow t.BPM tiles, round events, task cards, diamond gateways and arrows, plus pink notes, markers and a buzzer." max-height="300px" caption="Four card types: activity, event, gateway, document. The physical model **is** the shared language."></Figure>

---
id: s-a63b7f48
layout: content
title: Four phases to a model
eyebrow: 03 · Discovery
accent: blue
---

The example: building a house, from “Plot acquired” to “Moved in”.

<CardGrid cols="4">

<MediaCard title="1 Frame" image="/resources/03-discovery/tbpm-phase-1.jpg" image-alt="Two round event tiles: the start and the end of the house-building process." image-fit="contain" accent="blue">Agree on scope, start and end. Leave notation debates for later.</MediaCard>

<MediaCard title="2 Approach" image="/resources/03-discovery/tbpm-phase-2.jpg" image-alt="A row of four task tiles between the start and the end event." image-fit="contain" accent="blue-mid">Lay out only the happy path. Exceptions wait.</MediaCard>

<MediaCard title="3 Enrich" image="/resources/03-discovery/tbpm-phase-3.jpg" image-alt="The model enriched with gateways, document tiles and role notes." image-fit="contain" accent="blue">Add roles, documents and exceptions. Cards stay movable.</MediaCard>

<MediaCard title="4 Validate" image="/resources/03-discovery/tbpm-phase-4.jpg" image-alt="The finished model on the table, with a toy figure as the token." image-fit="contain" accent="blue-mid">Play it through with a token. Hidden knowledge surfaces.</MediaCard>

</CardGrid>

---
id: s-9f5a4af3
layout: content
title: From the table to BPMN
eyebrow: 03 · Discovery
accent: blue
---

Only automate a validated process. **Unchecked models become wrong software.**

| On the table | In BPMN | In the trip |
|---|---|---|
| Activity card | Task | Approve trip |
| Event card | Start, intermediate or end event | Trip requested |
| Gateway card | Exclusive or parallel gateway | Approved? |
| Document card | Data object | Travel request |
| Role | Lane | Travel office |
| Outside party | Pool | Hotel |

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
| Who does what in one process? | t.BPM workshop | A validated model |
| What does one expert know? | Interview | Depth, one view |
| What happened in real cases? | Documents, event logs | Facts, not reasons |

**One person typing while the others watch is still an interview.**

---
id: s-1b45cf63
layout: content
title: What discovery gives you
eyebrow: 03 · Discovery
accent: blue
---

Discovery ends with three results.

<CardGrid cols="3">

<Card title="Shared understanding" accent="blue" icon="i-lucide-users">Everyone tells the same story, in the same words.</Card>

<Card title="Hotspots" accent="blue-mid" icon="i-lucide-flame">Problems and open questions, visible to everyone.</Card>

<Card title="Automation candidates" accent="blue" icon="i-lucide-workflow">Processes that wait, count down, undo or delegate.</Card>

</CardGrid>

---
id: s-49fd4397
layout: hero
eyebrow: 03 · Discovery
accent: blue
---

# Which processes deserve a **process engine**?
