---
id: s-a8bd3003
layout: section
title: How automation projects start
index: "01"
icon: i-lucide-flag
eyebrow: 01 · Project start
accent: blue
---

# How automation projects **usually start**

With a vague wish, rarely with a clear goal or requirements.

---
id: s-dc53db55
layout: content
title: It starts with a sentence
eyebrow: 01 · Project start
accent: blue
---

Which one you hear depends on who you ask.

<CardGrid cols="2">

<Card title="Management" accent="blue" icon="i-lucide-briefcase">“We need to go digital.”</Card>

<Card title="Business" accent="blue-mid" icon="i-lucide-building-2">“Can't we just use AI for this?”</Card>

<Card title="IT" accent="blue" icon="i-lucide-server">“Data model first, then we can talk about the process.”</Card>

<Card title="Case workers" accent="blue-mid" icon="i-lucide-clipboard-list">“We've always done it this way.”</Card>

</CardGrid>

---
id: s-66b54f16
layout: window
title: One trip, three pictures
eyebrow: 01 · Project start
accent: blue
tabs:
  - label: Traveller
    icon: i-lucide-luggage
    caption: "**Traveller:** a few steps in a straight line, no loops."
  - label: Travel office
    icon: i-lucide-file-text
    caption: "**Travel office:** typing up, checking, chasing missing details."
  - label: IT
    icon: i-lucide-monitor
    caption: "**IT:** an inbox, a spreadsheet and weeks of waiting nobody owns."
---

<Bpmn bpmnFilePath="/resources/01-project-start/trip-traveller.bpmn" role="img" aria-label="The traveller's view of the business trip as BPMN: a few steps in a straight line, without loops"></Bpmn>

<Bpmn bpmnFilePath="/resources/01-project-start/trip-travel-office.bpmn" role="img" aria-label="The travel office's view as BPMN: approved requests are typed up, missing details are asked for, then flight and hotel are booked"></Bpmn>

<Bpmn bpmnFilePath="/resources/01-project-start/trip-it.bpmn" role="img" aria-label="The IT view as BPMN: an inbox, a spreadsheet and a timer that marks weeks passing"></Bpmn>

::lead::

All three describe the same process. None of them shows all of it.

---
id: s-070266ba
layout: excalidraw
title: What we find
eyebrow: 01 · Project start
accent: blue
diagram: resources/01-project-start/isolated-solutions.excalidraw.svg
alt: "Four unconnected systems: a travel request form, a booking portal,
  accounting and an HR system. Data is copied between them by hand, and email
  serves as the interface."
side: left
ratio: "1.6/1"
height: 22rem
---

- Work happens in functional silos
- No unambiguous language between them
- Old systems without an API
- Excel and email as glue
- No one can track a request

---
id: s-a034789e
layout: content
title: What do we want to automate?
eyebrow: 01 · Project start
accent: blue
---

Our example today is a business trip. We cannot automate a wish.

<CardGrid cols="3">

<Card title="The wish" accent="blue" icon="i-lucide-message-circle">“Business trips should go digital.” Everyone agrees, because everyone imagines something different.</Card>

<Card title="The problem" accent="blue-mid" icon="i-lucide-hourglass">One trip takes half a year from request to reimbursement. Most of that time, it waits.</Card>

<Card title="The goal" accent="blue" icon="i-lucide-target">Travellers see where their request stands. The travel office handles only the exceptions.</Card>

</CardGrid>

**Every automation decision is also an organizational decision.**
