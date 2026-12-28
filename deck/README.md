# deck: the presentation content

This is the part you edit. The deck consumes the [`@miragon/slidev-toolkit`](https://www.npmjs.com/package/@miragon/slidev-toolkit) theme by name and fills it with content.

> Never author freehand. Load the **`slides` skill** (`miragon-slidev:slides`, from the `miragon-slidev` plugin) first. It is the authoring guide for layouts, components and editorial rules.

## Structure

- **`slides.md`**: the entry. Deck headmatter (theme, addons), the `cover` slide, one `src:` import per chapter, and the `closing` slide.
- **`chapter/NN-name/`**: one folder per chapter, holding `NN-name.md` (the slides; each opens with a `section` divider, except `00-welcome`, which holds the speaker intro and the Agenda before the first chapter) and a **`resources/`** subfolder with that chapter's own assets (images, photos, `.bpmn`, `.storm`, `.excalidraw.svg`).
- **`global/SlideNumber.vue`**: the footer, only the slide number. `vite.config.ts` swaps it in for the toolkit's footer.
- **`style.css`**: hides the small grey line above the chapter names on the Agenda, and `class: large-table` for a short table with room to spare.
- **`public/`**: deck-wide static assets (currently none).
- **`vite.config.ts`**: serves each chapter's `resources/` at `/resources/<chapter>/<file>` and pre-bundles the shader for a stable PDF export.

Reference a resource by that served path, e.g. `photo: /resources/01-intro/me.png`.

## Add a chapter

1. Create `chapter/NN-name/NN-name.md` (start it with a `section` slide) plus a `resources/` folder.
2. Add `src: ./chapter/NN-name/NN-name.md` to `slides.md`, in order.

Current chapters: `00-welcome`, `01-project-start`, `02-socio-technical`, `03-discovery`, `04-process-engine`, `05-wrap-up`, `06-workshop`.

## What to edit

| Path | Edit? |
|---|---|
| `slides.md` | Yes: cover, chapter imports, closing, deck headmatter |
| `chapter/NN-name/NN-name.md` | Yes: the slides |
| `chapter/NN-name/resources/` | Yes: that chapter's assets |
| `public/` | Yes: deck-wide assets |
| `vite.config.ts` | Rarely: (resource serving + shader pre-bundle) |

The theme itself (`@miragon/slidev-toolkit`) is the brand and off-limits without sign-off.

## Run

From the folder above `deck/`: `npm run dev` (preview), `npm run build` (static `dist/`), `npm run export` (local PDF), `npm run verify` (brand checks per slide).

## Notes

- **PDF download button is off on purpose.** `download: true` is disabled in `slides.md` headmatter because PDF export needs a Chromium that hosted CI (Netlify) lacks, which would fail `npm run build`. Export locally with `npm run export`, or re-enable it if your build environment installs Chromium first.
- **No speaker notes** in this deck, by decision (see `CLAUDE.md`). Press `p` in the dev server for presenter mode.
- **BPMN / DMN** addons are registered in the `slides.md` headmatter and shipped in `package.json`. Put the `.bpmn` / `.dmn` file in the chapter's `resources/` and set `diagram: /resources/<chapter>/<file>`.

## Troubleshooting

- **`npm install` fails (node-gyp / build tools).** Check `node --version` (needs 26 or newer); on macOS run `xcode-select --install`.
- **Dev URL won't load / 502 Bad Gateway.** The portless proxy isn't running or trusted. Run `npx portless doctor`, then `npx portless service install`. Bypass portless with `npm run dev:app` (raw `localhost` port).
- **Cover/closing render white.** WebGL2 is unavailable and the `linear-gradient` fallback is blocked too. Update or switch browsers.
- **`npm run export` gives an almost-empty PDF.** Vite re-optimized mid-export. Run `npm run build` once (warms the pre-bundle in `vite.config.ts`), then export.
- **Brand colours look wrong.** The palette is owned by the `miragon-brand` plugin's `corporate-design` skill (`assets/tokens.json`, Miragon-internal); the toolkit's `styles/theme.css` only mirrors it as CSS variables, loaded unscoped by `index.css`. Don't move or rename either file, and never "correct" a colour in `theme.css` without changing `tokens.json` first.
