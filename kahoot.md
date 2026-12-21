# Kahoots for the guest lecture

Two Kahoots for the theory part of "From vague wish to running process". Neither exists yet: this file is the source for creating both later via the Kahoot MCP.

## How Thomas uses them

- **Kahoot 1, "What do you bring?"**, runs right after the Miragon intro (slide "Before we start" in 00-welcome). It is a poll without points. Thomas reads the answers live and tailors the workshop after the break: how much code to show, how much BPMN to recap and how much engine background to give.
- **Kahoot 2, "Process engine, yes or no?"**, opens the wrap-up (slide "Your turn" in 05-wrap-up). Six typical cases, each answered with "Yes, a process engine" or "No, something simpler". The next slide, "The answers", walks through the same six cases with their reasons, so its table and this file must stay in sync.
- Thomas starts both from a second browser tab and shares the Kahoot host screen in the call. The students join at kahoot.it with their phones.
- Once a Kahoot exists, replace the placeholder link `https://create.kahoot.it/` in the `href` of its quiz slide with the real start link.

## Poll type

The Poll question type may need a paid Kahoot plan. Fallback if the account has no Poll type: create Kahoot 1 as a Quiz, mark every answer as correct and set every question to no points.

## Format

- Question: at most 120 characters.
- Answers: at most 75 characters each. " (correct)" follows a correct answer and is not part of the answer text.
- Why: one short reason, shown after the question.

## Kahoot 1: What do you bring?

- Type: Poll, no points
- Timer: 20 s per question
- Slide: "Before we start" (00-welcome)

### Question 1

Do you write code?

- Regularly
- A little
- Not yet

Why: Tells Thomas how much code the workshop can assume.

### Question 2

Have you used BPMN outside your courses?

- Yes
- No

Why: Tells Thomas whether to recap the basics or go straight to executable models.

### Question 3

Have you ever worked with a process engine?

- Yes, Camunda
- Yes, another one
- Not yet

Why: Tells Thomas how much engine background to give before the Camunda 8 workshop.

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

Why: Undo across services (saga). The engine knows which steps are done and compensates them.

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
