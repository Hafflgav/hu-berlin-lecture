# Kahoots for the guest lecture

Two Kahoots for the theory part of the lecture, created from this file via the Kahoot MCP. After a change here, update the Kahoot as well:

- [HU Berlin Guest Lecture, Quiz 1: How do you discover a process?](https://create.kahoot.it/details/73acb8ef-78fd-4aee-bfa0-697bb570dea8)
- [HU Berlin Guest Lecture, Quiz 2: Process engine, yes or no?](https://create.kahoot.it/details/22795f39-ad72-4938-a173-807487476da3)

## How Thomas uses them

- **Kahoot 1, "How do you discover a process?"**, closes the discovery chapter (slide "Your turn: discovery" in 03-discovery). Six questions on what the chapter has just shown: shared language, Event Storming, context boundaries and t.BPM.
- **Kahoot 2, "Process engine, yes or no?"**, opens the wrap-up (slide "Your turn" in 05-wrap-up). Six typical cases, each answered with "Yes, a process engine" or "No, something simpler". The next slide, "The answers", walks through the same six cases with their reasons, so its table and this file must stay in sync.
- Thomas starts both from a second browser tab and shares the Kahoot host screen in the call. The students join at kahoot.it with their phones.
- The `href` of each quiz slide opens the page of its Kahoot; the quiz starts from there. If a Kahoot is created anew, its link changes: replace it on the slide and above.

## Format

- Question: at most 120 characters.
- Answers: at most 75 characters each. " (correct)" follows a correct answer and is not part of the answer text.
- Why: one short reason, shown after the question.

## Kahoot 1: How do you discover a process?

- Type: Quiz, standard points
- Timer: 30 s per question
- Slide: "Your turn: discovery" (03-discovery)

### Question 1

The business said “That's not our process.” What was wrong with the prototype?

- The process logic was completely different
- IT had chosen the wrong technology
- It used other words than the business (correct)
- The business had changed the process

Why: The logic was almost the same. The prototype said “Check application”, the business says “Pre-entry”.

### Question 2

What do you write on an orange sticky note in Event Storming?

- Something that happened: “Trip approved” (correct)
- Something to do: “Approve trip”
- Someone who acts: “Line manager”
- Something that hurts: “Nobody approves”

Why: Orange notes are events, in the past tense. People rarely argue about them: it happened or it did not.

### Question 3

Two people disagree in the middle of an Event Storming. What now?

- Discuss it until everyone agrees
- Let the most senior person decide
- Leave the topic out
- Mark it with a pink hotspot and move on (correct)

Why: The hotspot keeps the question visible without stopping the group.

### Question 4

For one team a “trip” is a request, for another a stack of receipts. What have you found?

- A mistake in the glossary
- A boundary between two contexts (correct)
- A team that needs training
- A word that nobody may use any more

Why: Where a word changes its meaning, one bounded context ends and the next one begins.

### Question 5

The big picture shows which part needs the most improvement. What comes next?

- Another Big Picture with more people
- A prototype of the whole process
- A t.BPM workshop with the people who know that part (correct)
- A process engine for everything

Why: Now one process in detail, with a smaller group.

### Question 6

In t.BPM you have agreed on scope, start and end. What do you lay out next?

- All exceptions
- Only the happy path (correct)
- Roles and documents
- The database tables

Why: Frame, approach, enrich, validate: roles, documents and exceptions follow in phase 3.

Optional: the question to drop if time runs short. Then also set `questions="5"` on the quiz slide and change "Six questions" to "Five questions" in its text.

## Kahoot 2: Process engine, yes or no?

- Type: Quiz, standard points
- Timer: 30 s per question
- Answers: the same two for every question, in this order
- Slides: "Your turn" and "The answers" (05-wrap-up)

### Question 1

A loan application goes through a review, a credit check and weeks of waiting for documents. Process engine?

- Yes, a process engine (correct)
- No, something simpler

Why: It waits for people and documents. That takes weeks, and the bank needs an audit trail.

### Question 2

Every night, a database table is exported to a file. Process engine?

- Yes, a process engine
- No, something simpler (correct)

Why: A script or batch job is enough. It never waits for anyone, and there is nothing to undo.

### Question 3

An order runs across several services. Payment fails, so the stock reservation must be undone. Process engine?

- Yes, a process engine (correct)
- No, something simpler

Why: It must undo steps across services. The engine knows which steps are done and compensates them.

### Question 4

A web form sends a single confirmation email when someone submits it. Process engine?

- Yes, a process engine
- No, something simpler (correct)

Why: One step, nothing to wait for. The web app sends the email itself.

### Question 5

The HR software you use already handles leave requests. Process engine?

- Yes, a process engine
- No, something simpler (correct)

Why: A standard product covers it. Leave requests are a generic subdomain, the same in most companies.

### Question 6

An insurance claim waits for an external assessor, with deadlines and reminders. Process engine?

- Yes, a process engine (correct)
- No, something simpler

Why: It needs reminders and escalation. The engine's timers trigger both when the assessor misses a deadline.

Optional: the question to drop if time runs short. Then also remove its row from "The answers" and set `questions="5"` on the quiz slide and change "Six typical cases" to "Five typical cases" in its text.
