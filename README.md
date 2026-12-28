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

This is the **first draft** of the theory deck. The Kahoot links and the workshop introduction are visible placeholders on the slides (see [Placeholders](#placeholders)).

## Run and present

Needs Node 26 or newer.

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
| `deck/slides.md` | Entry: headmatter, cover, one import per chapter, closing |
| `deck/chapter/NN-name/` | One folder per chapter: `NN-name.md` (the slides) and `resources/` (photos, diagrams, BPMN, Event Storming board) |
| `kahoot.md` | The Kahoot questions as plain lists, ready to be created via MCP |
| `workshop/` | The Camunda 8 workshop: block pages, local stack, trip app, traffic generator, solutions ([README](workshop/README.md)) |
| `CLAUDE.md` | Rules for working on this deck with Claude Code (deck-specific rules first) |
| `slidev-validator.config.mjs` | Configuration of the brand checks (`npm run verify`) |

The design system is the npm package `@miragon/slidev-toolkit`; the deck only fills in content.

## Chapters

| # | Chapter | Slides | Live parts |
|---|---|---:|---|
| | Cover | 1 | |
| 00 | Welcome: speaker, Miragon, Agenda | 4 | |
| 01 | How automation projects usually start | 5 | |
| 02 | We automate in socio-technical systems | 7 | |
| 03 | From vague requirements to concrete processes (goals, Big Picture Event Storming, t.BPM, feature map) | 24 | Insurance story; Kahoot "How do you discover a process?" |
| 04 | When a process engine pays off (the core), and what AI changes | 14 | Token demo; Camunda 8 demo (the finished trip from [`workshop/`](workshop/README.md)) |
| 05 | Wrap-up: Kahoot, takeaways, questions, break | 6 | Kahoot "Process engine, yes or no?" |
| | Break | | |
| 06 | Workshop: automating a process with Camunda 8 (placeholder) | 1 | |
| | Closing | 1 | |

The red thread: projects start with vague wishes (01), automation changes a socio-technical system (02), so the process is discovered together first (03), and only then decided whether a process engine pays off (04). One example runs through the whole deck: a generic business trip with a request, an approval, flight and hotel bookings and expenses. Near the end of chapter 04 it runs as an executable Camunda 8 model.

## Rights

This repository carries no licence. Its texts, diagrams and photos are published for this lecture and may not be reused without permission; this applies especially to the photos of people. Quotes and references belong to their authors. Two photos are not ours:

- Coal mine (chapter 02): Ministry of Information, 1942, public domain, [Imperial War Museums D 8268 via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Men_of_the_Mine-_Life_at_the_Coal_Face,_Britain,_1942_D8268.jpg)
- Frustrated man at a laptop (chapter 03): “Business Man” by Direct Media, CC0 1.0, [StockSnap](https://stocksnap.io/photo/business-man-VISYYURYFA)

The exception is `workshop/`: it is under the MIT licence ([`workshop/LICENSE`](workshop/LICENSE)), so students may keep and reuse their code. Its stack files, derived from Camunda's Docker Compose distribution, and the Maven Wrapper are under the Apache License 2.0 ([`workshop/NOTICE`](workshop/NOTICE)).

## Placeholders

Visible on the slides, so nothing incomplete goes unnoticed in a rehearsal.

| Slide | What is missing |
|---|---|
| 03, "Your turn: discovery" | The link of Kahoot 1: `href` points to `https://create.kahoot.it/` until the Kahoot exists |
| 05, "Your turn" | The same for Kahoot 2 |
| 06, "Workshop" | The slides that introduce the workshop. The exercise itself is ready in [`workshop/`](workshop/README.md) |
