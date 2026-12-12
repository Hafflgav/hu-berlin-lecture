# Workshop: automating a process with Camunda 8

Placeholder. The hands-on part of the lecture (about 85 minutes, after the break) gets built here later.

## Starting point

Near the end of chapter 04, the theory part runs the business trip as an executable model:
[`deck/chapter/04-process-engine/resources/business-trip.bpmn`](../deck/chapter/04-process-engine/resources/business-trip.bpmn)
(Camunda 8.8, zeebe namespace). It already carries everything the workshop can build on:

| Element | What it is | Job type |
|---|---|---|
| Approve trip | User task | (none) |
| Approved? | Exclusive gateway on `=approved`, default flow to Trip rejected | (none) |
| 2 days | Non-interrupting timer on the approval | (none) |
| Remind approver | Service task | `trip.remindApprover` |
| Book flight | Service task | `trip.bookFlight` |
| Book hotel | Service task, error boundary "No hotel available" (`NO_HOTEL_AVAILABLE`) | `trip.bookHotel` |
| Cancel flight | Compensation handler for Book flight | `trip.cancelFlight` |

Approve trip has no form yet. Set `approved` as a JSON boolean (`true` or `false`) when you complete it, or link a form with a boolean field `approved`. A missing variable, or a string such as `"true"`, makes the gateway raise an incident instead of taking the default flow.

In Camunda 8, one compensation throw without `activityRef` starts all compensation handlers at once, in no particular order. A strict last-done-first order, as the saga slide shows it, needs one throw per activity (`activityRef`), placed in sequence. The model has a single handler, so this does not matter yet.

For a live demo, set the timer to `PT1M` instead of `P2D` so the reminder fires during the session.

## Open decisions

- Setup for 20 to 25 students with mixed coding skills: SaaS trial cluster, a shared cluster, or Camunda 8 Run locally.
- Low-code track (connectors, forms) next to a coding track (job workers), so that everyone gets a running process.
- Which language and client the coding track uses.
- Whether the workshop keeps this English model or switches to the German model of `Miragon/business-trip-showcase`.

The deck shows the workshop as its own chapter (`deck/chapter/06-workshop/`), currently only a section slide.
