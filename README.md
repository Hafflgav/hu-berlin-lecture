# From vague wish to running process

> **Students: the workshop starts in [`workshop/`](workshop/README.md).** Install what it lists under Requirements before the lecture and run its setup check.

Slides for a guest lecture on process automation at HU Berlin by Thomas Heinrichs (Miragon), 4 January 2027.

The lecture runs remotely via MS Teams and lasts three hours:

| Part | Time | Where |
|---|---|---|
| Theory: from discovering a process to automating it with a process engine | about 85 min | `deck/` |
| Break | about 10 min | |
| Workshop: automating a process with Camunda 8 | about 85 min | `workshop/` |

The audience: about 20 to 25 master's students who know BPMN and bring different amounts of coding experience. The theory part therefore keeps the core simple, shows Event Storming and t.BPM with real photos instead of doing them live, and uses two Kahoots to make joining in easy.

This is the **first draft** of the theory deck. Missing project stories and the Kahoot links are visible placeholders on the slides (see [Placeholders](#placeholders)).

## Run and present

Needs Node 22.22+ (Node 24+ for `npm run dev`).

```bash
npm install
npm run dev        # live preview at https://hu-berlin-lecture.localhost
npm run dev:app    # the same without the portless proxy, at http://localhost:3030
npm run build      # static site in dist/
npm run verify:ci  # brand and layout checks per slide (starts its own Slidev and Chromium)
npm run export     # local PDF, one page per click step
```

When presenting: press `p` for presenter mode and `o` for the overview. Keep the Kahoot host screen in a second tab; the two quiz slides say when to switch.

## Repository layout

| Path | What it is |
|---|---|
| `deck/slides.md` | Entry: headmatter, cover, Agenda, one import per chapter, closing |
| `deck/chapter/NN-name/` | One folder per chapter: `NN-name.md` (the slides) and `resources/` (photos, diagrams, BPMN, Event Storming board) |
| `kahoot.md` | Both Kahoots as plain lists, ready to be created via MCP |
| `workshop/` | The Camunda 8 workshop: block pages, local stack, trip app, traffic generator, solutions ([README](workshop/README.md)) |
| `CLAUDE.md` | Rules for working on this deck with Claude Code (deck-specific rules first) |
| `slidev-validator.config.mjs` | Configuration of the brand checks (`npm run verify`) |

The design system is the npm package `@miragon/slidev-toolkit`; the deck only fills in content.

## Chapters and timing

| # | Chapter | Minutes | Slides | Live parts, within the minutes |
|---|---|---:|---:|---|
| | Cover, Agenda | 1 | 2 | |
| 00 | Welcome: speaker, Miragon, Kahoot 1 | 6 | 4 | Kahoot 1 "What do you bring?", about 3 |
| 01 | How automation projects really start | 8 | 8 | Project story, about 3 |
| 02 | We automate in socio-technical systems | 10 | 8 | |
| 03 | From vague wish to concrete process (strategic DDD, Big Picture Event Storming, t.BPM) | 24 | 22 | Insurance story, about 2 |
| 04 | When a process engine pays off (the core) | 23 | 19 | Token demo, about 3; project story, about 3 |
| 05 | Wrap-up: Kahoot 2, takeaways, questions, break | 13 | 6 | Kahoot 2 "Process engine, yes or no?", about 8 |
| | Break | 10 | | |
| 06 | Workshop: automating a process with Camunda 8 (placeholder) | 85 | 1 | |
| | Closing | | 1 | |

Chapter 04 and the wrap-up are the tight spots. When time runs short, skip "What each approach is good at" and "A three-page form on the engine?" in chapter 04, and question 6 of Kahoot 2: that buys about five minutes for questions.

The red thread: projects start with vague wishes (01), automation changes a socio-technical system (02), so the process is discovered together first (03), and only then decided whether a process engine pays off (04). One example runs through the whole deck: a generic business trip with a request, an approval, flight and hotel bookings and expenses. Near the end of chapter 04 it runs as an executable Camunda 8 model.

## Provenance

Every reused slide, text and asset, with its source and what changed. Sources are private repositories of Miragon or of Thomas unless marked public. Four of Thomas' own repositories are named after the institutions they were written for, so they appear here by topic instead of by name: his *process management lecture* (chapters `pN-NN`), his *t.BPM lecture notes*, his *socio-technical lecture notes* and his *talk on deterministic and agentic workflows*. Every reused text was translated to English and rebuilt in the toolkit; every photo was stripped of its metadata (EXIF, GPS), and the one photo wider than 2000 px (`miragon-workshop.jpg`) was downscaled.

| Slide or asset | Source | What changed |
|---|---|---|
| **00 Welcome** | | |
| Person slide, `thomas-heinrichs.jpg` | Miragon/discovery-to-architecture-training, `deck/chapter/01-einstieg/resources/thomas-heinrichs.png` | Converted to JPEG; role and bio from the briefing |
| "Miragon in a nutshell", `miragon-workshop.jpg` | Text: Miragon's brand messaging (why, how, what). Photo: Miragon/corporate-identity, `brand/galerie/bilder/workshop.jpg` | Text written for this audience from the brand messaging; photo kept |
| "Three ways we work with teams", `trainings.jpg`, `consulting.jpg`, `services.jpg` | Text: Miragon/cibseven-developer-training, `01-about-miragon`. Photos: Miragon/miragon-io-website, `public/images/trainings/bpmn-training/hero.jpg`, `public/images/leistungen/workshop-soziotechnik.jpg`, `public/images/trainings/cib-seven-developer-training/methode.jpg` | Card texts rewritten without the sales address, rebuilt as MediaCards with blue accents |
| Kahoot slides, `kahoot.md` | QuizTime pattern from the toolkit demo deck; list format after Miragon/bpm-training, `kahoot/*.md` | Questions written for this lecture |
| **01 Project start** | | |
| "It starts with a sentence" | Hafflgav/vom-kartentisch-zur-architektur, role cards in `handouts/rollensteckbriefe/` | Two quotes kept, two written new |
| "One trip, three pictures", `trip-traveller.bpmn`, `trip-travel-office.bpmn`, `trip-it.bpmn` | Hafflgav/vom-kartentisch-zur-architektur, `deck/chapter/01-hook` (lead line and the three `*-sicht.en.bpmn` views) | Re-themed from bike leasing to the business trip, drawn as new BPMN files |
| "What we find", `isolated-solutions.excalidraw.svg` | Miragon/bpm-training, `deck/chapter/06-handling-events/resources/isolated-solutions.excalidraw.svg`; bullets after the process management lecture, p1-03 | Relabelled to the business trip, fourth box added, larger labels |
| "What AI changes, and what stays" | Process management lecture, p1-03; one line from Hafflgav/vom-kartentisch-zur-architektur, `02-tbpm` | One line per item, re-themed |
| Hero "Is automation ever just an IT project?" | Process management lecture, p1-01, which takes it from an earlier Miragon university lecture (Miragon/talks) | Subtitle kept, question new |
| **02 Socio-technical systems** | | |
| "Four elements, one system", `sts-model.excalidraw.svg` | Idea from the socio-technical lecture notes and the process management lecture, p1-01; Leavitt (1965) | Drawn new from the design pick |
| "Lessons from a coal mine" | Process management lecture, p1-01; socio-technical lecture notes | Text only, because the mine photo's licence is unknown; reference Trist & Bamforth (1951) added |
| "Conway’s Law" | Process management lecture, p1-01; Miragon/talks (earlier university lecture) | Quote taken word for word from Conway's 1968 paper "How Do Committees Invent?"; plain version and bridge to chapter 4 written new |
| "Every perspective counts" | Process management lecture, p1-01; socio-technical lecture notes | New table |
| "Three traps" | Process management lecture, p1-03 (lead; Dirks quote via Miragon/bpm-training); socio-technical lecture notes; Miragon/talks (earlier university lecture) | Rebuilt as three cards |
| "After go-live, roles change" | Miragon/talks (earlier university lecture, exercise solution); process management lecture, p7-05 | Rewritten as a before and after table for the business trip |
| **03 Discovery** | | |
| "From wish to candidate", `discovery-path.excalidraw.svg` | New | Drawn from the design pick |
| "The classic workshop" | Hafflgav/vom-kartentisch-zur-architektur, `deck/chapter/02-tbpm/02-tbpm.en.md`; lead from the t.BPM lecture notes | Shortened, stock image dropped |
| "Interview or collaborative modelling?" | Process management lecture, p3-01 | Shortened; legend reworded to match Lübbe and Weske (2011) |
| Hero "That's not our process." and "What really happened" | t.BPM lecture notes (Thomas' own project story) | Reduced to "a large insurer", identifying details removed |
| "Ubiquitous language" | After Evans (2003); one line from Miragon/learn-event-storming, `docs/grundlagen/big-picture.md` | Written new |
| "One word, three meanings" | Idea from Miragon/discovery-to-architecture-training, `02-event-storming` | New table for the business trip |
| "Core, supporting, generic" | Miragon/learn-event-storming, `docs/grundlagen/architektur.md`; Miragon/discovery-to-architecture-training, README | Written new for the business trip |
| "One wall, all voices", `es-wall.jpg` | Text: process management lecture, p3-02; t.BPM lecture notes. Photo: Miragon/miragon-io-website, `public/images/trainings/discovery-to-architecture/hero.jpg` | Re-themed to the business trip |
| "From chaos to structure", `es-floor.jpg` | Process management lecture, p3-02; Miragon/discovery-to-architecture-training, phase 7. Photo: Miragon/miragon-io-website, `ergebnis.jpg` | Cut to five steps; see open point 4 for the photo |
| "The business trip as a Big Picture", `business-trip.storm` | New; grammar after Miragon/modeler-suite (public), `storm-dsl` skill | New board; external systems and repeated actors left out so the board stays readable on a screen share |
| "Hotspots point to candidates" | Miragon/learn-event-storming, `docs/grundlagen/architektur.md` and `glossar.md` | Re-themed to the business trip |
| "The model on the table", `tbpm-table.jpg` | Hafflgav/vom-kartentisch-zur-architektur, `02-tbpm.en.md`; photo `workshop-overview.jpeg` from Miragon/discovery-to-architecture-training, `deck/chapter/03-tbpm/resources/` | Caption kept |
| "Four phases to a model", `tbpm-phase-1.jpg` to `tbpm-phase-4.jpg` | Miragon/discovery-to-architecture-training, `deck/chapter/03-tbpm` (slide and phase photos); process management lecture, p3-03 | Shortened, rebuilt as MediaCards |
| "From the table to BPMN" | Process management lecture, p3-03; lead from the t.BPM lecture notes | Two rows and a business-trip column added |
| "Which method when?" | Process management lecture, p3-01 | Kept almost word for word, lead rewritten |
| "What discovery gives you" | Idea from Miragon/learn-event-storming, `docs/grundlagen/index.md` | Written new |
| **04 Process engine** | | |
| "The automation spectrum", `automation-spectrum.excalidraw.svg` | Process management lecture, p6-02 | Widened to six approaches, drawn new from the design pick |
| "What each approach is good at" | Process management lecture, p6-02 and p7-04; Miragon/talks (meetup talk); Thomas' talk on deterministic and agentic workflows (AI row) | Rebuilt as one table |
| "Orchestration or choreography?" | Miragon/bpm-training, chapter 02 | Re-themed to the business trip |
| "Orchestrate inside, events between", `orchestrate-inside.excalidraw.svg`, `choreograph-between.excalidraw.svg` | Miragon/cibseven-developer-training, `8-enterprise-conclusion/04-process-architecture` | Relabelled from bike leasing to the deck's bounded contexts (Booking and travel, Expense reimbursement) |
| Hero "Three weeks per business trip. How do you keep track?" | Miragon/cibseven-developer-training, chapter 1.3 | Re-themed |
| "Four things quietly break", `timeline-fail.excalidraw.svg` | Miragon/cibseven-developer-training, `1-fundamentals/04-platform` | Rebuilt on a 20-day axis, larger labels |
| "Roll your own?", `roll-your-own.excalidraw.svg` | The same cibseven chapter | Relabelled in plain words without code identifiers, larger labels |
| "With an engine, all four are built in" | The same cibseven chapter | Four short cards |
| "Saga: undo instead of rollback", `saga.excalidraw.svg` | Miragon/cibseven-developer-training, `6-complex-processes/03-complex-events` (`saga-book-trip`); Miragon/bpm-training, chapter 11 | Relabelled, caption new |
| "Timers and escalation", `approval-timers.bpmn` | Miragon/bpm-training, chapter 06; layout convention from the process management lecture, p4-03 | New model and bullets |
| "Retries, then an incident", `retry-loop.excalidraw.svg` | Miragon/cibseven-developer-training, `4-execution-resilience/02-incidents`; Miragon/talks (meetup talk) | Redrawn for Camunda 8: the delay is optional, zero retries raise the incident at once |
| "BPMN as an executable model" | Miragon/cibseven-developer-training, chapter 1.2; Miragon/talks (meetup talk) | Rewritten as two lists |
| "How code meets the engine", `job-worker.excalidraw.svg` | Miragon/bpm-training, chapter 18; process management lecture, pa-05 | Drawn new from the design pick, no code |
| "Three possible answers" | Process management lecture, pa-05 | Written for Book hotel |
| "Engine or something simpler?" | Miragon/ask-miragon (decision guide); Miragon/talks (counterexamples); Miragon/bpm-training ("When to use BPMN"); Hafflgav/camundacon-talk (running an engine) | Condensed to four plus four criteria |
| "A three-page form on the engine?" | Miragon/talks (meetup talk) | Re-themed to the trip request |
| "The business trip, executable", `business-trip.bpmn`, `business-trip.scenarios.json` | New; request and approval inspired by Miragon/business-trip-showcase (public); flight, hotel and compensation after Miragon/bpm-training, chapter 11 | Camunda 8 model with job types `trip.*` |
| **05 Wrap-up and closing** | | |
| "The answers", "Four things to take home" | `kahoot.md`; the planned takeaways | Written new |
| Closing "First understand, then build." | Miragon/discovery-to-architecture-training, closing slide | Translated |

## Rights

This repository carries no licence. Its texts, diagrams and photos are published for this lecture and may not be reused without permission; this applies especially to the photos of people. Quotes and references belong to their authors.

The exception is `workshop/`: it is under the MIT licence ([`workshop/LICENSE`](workshop/LICENSE)), so students may keep and reuse their code. Its stack files, derived from Camunda's Docker Compose distribution, and the Maven Wrapper are under the Apache License 2.0 ([`workshop/NOTICE`](workshop/NOTICE)).

## Placeholders

Visible on the slides, so nothing incomplete goes unnoticed in a rehearsal.

| Slide | What is missing |
|---|---|
| 01, "Placeholder: a real project start" | An anonymized story of how a real project started, the vague wish it began with, and what the team actually needed |
| 04, "Placeholder: when an engine paid off" | An anonymized project where a process engine paid off, or where something simpler was the better call |
| 00, "Before we start" (Kahoot 1) | The Kahoot link: `href` points to `https://create.kahoot.it/` until the Kahoot exists |
| 05, "Your turn" (Kahoot 2) | The same for the second Kahoot |
| 06, "Workshop" | The slides that introduce the workshop. The exercise itself is ready in [`workshop/`](workshop/README.md) |

## Open points

1. **Project stories.** Two anonymized stories for the placeholders in chapters 01 and 04. A third could replace the generic example on "After go-live, roles change".
2. **Kahoots.** Create both from `kahoot.md` via MCP, then replace the placeholder `href` on the two quiz slides. Check that the Kahoot plan offers the Poll type (`kahoot.md` has a fallback). Question 6 of Kahoot 2 is optional if time runs short.
3. **Photo consent and rights.** Documented consent exists only for `miragon-workshop.jpg`. Confirm the colleagues seen from behind, each partly in profile, in `es-wall.jpg` and `consulting.jpg` (both photos are already on miragon.io). The t.BPM photos (`tbpm-table.jpg`, `tbpm-phase-1.jpg` to `tbpm-phase-4.jpg`) were taken over from earlier teaching material whose use rights are marked as open: confirm who holds them, and that the workshop on `tbpm-table.jpg` (a restaurant-ordering process) was not held with a customer.
4. **A company name on a sticky.** At full size, one sticky on `es-floor.jpg` names a real company. The same photo is already on miragon.io. Keep it, crop it, or blur that sticky.
5. **Insurance story.** Confirm that the story behind "That's not our process." may be told publicly in this reduced form ("a large insurer", the term pair "Check application" and "Pre-entry").
6. **Wording to review.** The strategic DDD and Event Storming slides (3.1, 3.2) are written new, because the earlier lectures had no such chapter. Also check the evidence line on "Interview or collaborative modelling?" (Lübbe and Weske, 2011).
7. **Roles and spelling.** The deck says "Line manager" for the person and "approver" for the function in BPMN. It uses Oxford spelling (organization, but traveller and modelling) and writes t.BPM, the method's own spelling.
8. **Role title.** The speaker slide uses the briefing's "Growth & Smart Automation Lead". Older decks use other titles.
9. **Bridge model and workshop.** The workshop runs the same model with the same ids and job types (`trip.*`) on Camunda 8.10; the deck's `business-trip.bpmn` still declares 8.8. Raise it to 8.10 when the workshop slides get built (the workshop's own open points are in [`workshop/docs/instructor.md`](workshop/docs/instructor.md#open-points)). For a live demo, swap the reminder timer `P2D` for `PT1M`. Rehearse the token simulation: the no-hotel scenario needs a pause point on Book hotel and a manual trigger of the error "No hotel available". On the timers slide, decide between "Decide as deputy" and "Hand over to deputy".
10. **Workshop media.** No workshop video exists, so Event Storming is shown with photos and a rendered board.
11. **Left out on purpose.** Memes, cartoons, stock photos, the coal-mine photo and the Conway comic, for licence reasons.
12. **Portrait.** `thomas-heinrichs.jpg` is 800 x 793 px on a blue backdrop. A larger cut-out would suit the person layout better.
13. **Closing contact.** The closing slide shows the generic hello@miragon.io.
14. **Q&A subtitle.** "Unmute, or type it in the chat." on the questions slide was added beyond the plan. Keep or drop it.
15. **Publishing.** GitHub Pages is not set up. CI builds with `--base /hu-berlin-lecture/`, and the toolkit's MediaCard does not add that base path to its images: under a sub-path, the seven MediaCard photos (Miragon services, t.BPM phases) would not load. Publish at a domain root, or wait for a toolkit fix.
