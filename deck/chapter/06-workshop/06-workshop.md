---
id: s-1cd8bc65
layout: section
title: Automating a process with Camunda 8
index: "06"
icon: i-lucide-laptop
eyebrow: 06 · Workshop
accent: blue
---

# Workshop: automating a process with **Camunda 8**

10-minute break, then you run the business trip yourself.

---
id: s-f4755297
layout: content
title: "Exercise: automate the business trip"
eyebrow: 06 · Workshop
accent: blue
---

Work in pairs. Open `workshop` in [github.com/Hafflgav/hu-berlin-lecture](https://github.com/Hafflgav/hu-berlin-lecture/tree/main/workshop).

| Block | What you do | Tools |
|---|---|---|
| **0** Check in | Start the engine and the app | Docker, IDE |
| **1** Request and approve | Request a trip, then approve it | Tasklist, Operate |
| **2** Book the hotel | Write the worker in Java | IDE, Operate |
| **3** No hotel | Model the way back | Modeler, Operate |
| **4** A month of trips | Find the problem in 300 trips | Optimize |

**Stuck? You can load the solution of blocks 1 to 3 and go on.**

---
id: s-43a25e9e
layout: content
title: "Block 0: check in"
eyebrow: 06 · Workshop
accent: blue
---

<SplitView ratio="1/1.7" reverse>
<template #visual>
<DiagramFrame padding="compact">
<Figure src="/resources/06-workshop/done-0-deployed.png" alt="The Deploy view of the Modeler reports that the deployment of the business trip succeeded" max-height="250px"></Figure>
</DiagramFrame>
</template>
<StepList>
<Step label="Docker">start the engine</Step>
<Step label="Browser">log in to Operate and Tasklist</Step>
<Step label="IDE">start the trip app with its four job workers</Step>
<Step label="Modeler">deploy the process and its two forms</Step>
</StepList>
</SplitView>

**Done when** the Modeler reports that the deployment succeeded. [Instructions](https://github.com/Hafflgav/hu-berlin-lecture/blob/main/workshop/docs/0-setup.md)

---
id: s-f7a38741
layout: content
title: "Block 1: request and approve"
eyebrow: 06 · Workshop
accent: blue
---

<SplitView ratio="1.1/1" reverse>
<template #visual>
<DiagramFrame padding="compact">
<Figure src="/resources/06-workshop/done-1-incident.png" alt="Operate shows a trip: Book flight is done, Book hotel waits with a red incident mark" max-height="250px"></Figure>
</DiagramFrame>
</template>
<StepList>
<Step label="Modeler">link the approval form, then deploy again</Step>
<Step label="Tasklist">request a trip, not to Paris yet, and approve it</Step>
<Step label="Operate">follow the trip until Book hotel fails</Step>
<Step label="Tasklist">request a second trip and leave it waiting</Step>
</StepList>
</SplitView>

**Done when** Book hotel stops with an incident. You fix it in block 2. [Instructions](https://github.com/Hafflgav/hu-berlin-lecture/blob/main/workshop/docs/1-request-and-approve.md)

---
id: s-304fb8b4
layout: content
title: "Block 2: book the hotel"
eyebrow: 06 · Workshop
accent: blue
---

<SplitView ratio="1.1/1" reverse>
<template #visual>
<DiagramFrame padding="compact">
<Figure src="/resources/06-workshop/done-2-booked.png" alt="Operate shows the same trip: Book flight and Book hotel are done, the trip ended in Trip booked" max-height="250px"></Figure>
</DiagramFrame>
</template>
<StepList>
<Step label="IDE">write the hotel worker, the flight worker is your example</Step>
<Step label="IDE">run the test, then restart the app</Step>
<Step label="Operate">retry the stuck trip</Step>
<Step label="Tasklist">request a trip to Paris and see what happens</Step>
</StepList>
</SplitView>

**Done when** the stuck trip ends in Trip booked. [Instructions](https://github.com/Hafflgav/hu-berlin-lecture/blob/main/workshop/docs/2-book-the-hotel.md)

---
id: s-4a608e98
layout: content
title: "Block 3: no hotel"
eyebrow: 06 · Workshop
accent: blue
---

<SplitView ratio="1.1/1" reverse>
<template #visual>
<DiagramFrame padding="compact">
<Figure src="/resources/06-workshop/done-3-cancelled.png" alt="Operate shows a trip to Paris: Book hotel found no room, Cancel flight ran and the trip ended in Trip cancelled" max-height="250px"></Figure>
</DiagramFrame>
</template>
<StepList>
<Step label="Modeler">catch the error on Book hotel</Step>
<Step label="Modeler">add the way back that cancels the flight, then deploy</Step>
<Step label="Operate">cancel the Paris trip that is stuck</Step>
<Step label="Tasklist">request a new trip to Paris</Step>
</StepList>
</SplitView>

**Done when** the new Paris trip ends in Trip cancelled. [Instructions](https://github.com/Hafflgav/hu-berlin-lecture/blob/main/workshop/docs/3-no-hotel.md)

---
id: s-6813f721
layout: content
title: "Block 4: a month of trips"
eyebrow: 06 · Workshop
accent: blue
---

<SplitView ratio="1.3/1" reverse>
<template #visual>
<DiagramFrame padding="compact">
<Figure src="/resources/06-workshop/done-4-overview.png" alt="Optimize shows the business trip with a heatmap: six trips wait at Approve trip, four at Book flight" max-height="250px"></Figure>
</DiagramFrame>
</template>
<StepList>
<Step label="Generator">start it, it plays 300 trips in about four minutes</Step>
<Step label="Dashboard">where do trips lose time?</Step>
<Step label="Task analysis">what do slow hotel bookings share?</Step>
<Step label="Report">which trips get cancelled?</Step>
</StepList>
</SplitView>

**Done when** one finding is in the chat. No Optimize? Watch my screen. [Instructions](https://github.com/Hafflgav/hu-berlin-lecture/blob/main/workshop/docs/4-optimize.md)

---
id: s-3cbf32c0
layout: content
title: The four places, now handled
eyebrow: 06 · Workshop
accent: blue
---

| In the lecture | In your workshop | Who handles it |
|---|---|---|
| **State** gets lost | The trip waits for its approval | The engine keeps it |
| **Retry** is missing | The hotel booking failed, you retried it | The engine, then you |
| **No way back** | No hotel, so the flight was cancelled | The process model |
| **No overview** | 300 trips in one picture | Operate and Optimize |

**Which of the four would hurt most in a process you know?**
