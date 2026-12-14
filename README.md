# From vague wish to running process

> **Students: the workshop starts in [`workshop/`](workshop/README.md).** Install what it lists under Requirements before the lecture and run its setup check.

Slides for a guest lecture on process automation at HU Berlin by Thomas Heinrichs (Miragon), 4 January 2027.

The lecture runs remotely via MS Teams, in three parts:

| Part | Where |
|---|---|
| Theory: from discovering a process to automating it with a process engine | `deck/` |
| Break | |
| Workshop: automating a process with Camunda 8 | `workshop/` |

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

## Chapters

| # | Chapter | Slides | Live parts |
|---|---|---:|---|
| | Cover, Agenda | 2 | |
| 00 | Welcome: speaker, Miragon, Kahoot 1 | 4 | Kahoot 1 "What do you bring?" |
| 01 | How automation projects really start | 8 | Project story |
| 02 | We automate in socio-technical systems | 8 | |
| 03 | From vague wish to concrete process (strategic DDD, Big Picture Event Storming, t.BPM) | 22 | Insurance story |
| 04 | When a process engine pays off (the core) | 19 | Token demo; project story |
| 05 | Wrap-up: Kahoot 2, takeaways, questions, break | 6 | Kahoot 2 "Process engine, yes or no?" |
| | Break | | |
| 06 | Workshop: automating a process with Camunda 8 (placeholder) | 1 | |
| | Closing | 1 | |

The red thread: projects start with vague wishes (01), automation changes a socio-technical system (02), so the process is discovered together first (03), and only then decided whether a process engine pays off (04). One example runs through the whole deck: a generic business trip with a request, an approval, flight and hotel bookings and expenses. Near the end of chapter 04 it runs as an executable Camunda 8 model.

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
