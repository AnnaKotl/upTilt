# Engineering conventions

How upTilt is built, and the constraints that are not visible in the code.
`AGENTS.md` is the working agreement; this is the technical detail behind it.

## Stack and commands

Astro 7 static output, Vue 3 islands, Tailwind 4, Three.js behind the scene
boundary, TypeScript strict. Node 24, npm.

| Command            | Purpose                                                 |
| ------------------ | ------------------------------------------------------- |
| `npm run dev`      | Local server at `/upTilt/uk/`                           |
| `npm run check`    | Astro, Vue and TypeScript                               |
| `npm test`         | Unit: routing, localisation, stylesheet and scene maths |
| `npm run build`    | Static pages into `dist/`                               |
| `npm run test:e2e` | Chromium and WebKit flows                               |
| `npm run posters`  | Re-render model stills after a material change          |

The Quality workflow runs `npm run verify:quick` on pushes and pull requests.
It runs formatting, type checks, unit tests and the static build. The manual
Pages workflow repeats those checks and runs the full Chromium and WebKit
suite with one worker so the WebGL tests have the runner to themselves.
The deployment job publishes the verified build after the suite passes.

## Layout of the source

| Path                       | Holds                                                     |
| -------------------------- | --------------------------------------------------------- |
| `src/pages`                | Localised static routes, one per locale                   |
| `src/layouts`              | Document shell, metadata, preference bootstrap            |
| `src/components/layout`    | The edge rail and its parts                               |
| `src/components/scene`     | Homepage chapters; the only place Three may appear        |
| `src/components/knowledge` | Knowledge base blocks                                     |
| `src/components/ui`        | Shared primitives: icons, labels, arrows, term notes      |
| `src/graphics`             | Three.js: the scene, model geometry, textures             |
| `src/lib`                  | Pure functions and small browser helpers; unit-tested     |
| `src/data`                 | Bilingual content records and the poster manifest         |
| `src/styles`               | `global.css` everywhere; section sheets imported per page |

## Feature boundaries

- Before implementing an interaction, identify its data, state and rendering
  owners. Reuse the existing component or state transition for each input path
  that serves the same action. Keep scene calculations that have no DOM or
  renderer dependency in pure functions.
- For knowledge pages, keep bilingual entries in the content data and
  interface labels in the shared dictionary. A new lesson or direction using
  an existing layout should be a data change. Add a renderer where a genuinely
  different teaching interaction requires one.
- Review every touched component for cohesion before finishing. Around 200
  lines is a prompt to inspect responsibilities. Extract a named module when
  it owns a distinct behavior with a clear input and output. If a known split
  is deferred, record the file, reason and behavior that needs protection.
- Keep structural moves separate from intentional visual changes. Capture
  the affected frames before a move and compare the same widths and themes
  afterward. For scroll scenes, include a direct chapter link, fast scrolling,
  reversal and a pause at a transition.

## Adding knowledge content

1. For an existing topic, edit its module in `src/data/chapters/`. Use
   `lesson()` from `src/data/chapter.ts` for an explanation and an example.
   Supply both languages. Nest lessons through `children` in reading order.
   Use `first` for an introduction that points to a specific lesson.
2. Keep lesson IDs stable and unique within a topic. The topic root and
   lesson ID identify both reading progress and pins across languages.
   The introduction reserves `intro`. Glossary targets and related lessons
   use IDs. Keep term IDs stable for deep links.
3. A lesson normally gets its address from the tree. When moving published
   material, preserve its previous relative address with `publishedPath`.
   Every prefix needs a real page. For example, radio reflection keeps
   `waves/reflection` under the surroundings branch. Breadcrumbs and search
   use the public address. The contents and next link use reading order.
4. For a new topic, add its lightweight entry in `src/data/topics.ts`,
   register its module in `src/data/chapters/index.ts` and place its port
   in `src/lib/book-circuit.ts` for both layouts. Keep the full chapter
   registry on the build side. The homepage book only needs the topic list.
5. Use `ChapterStudy.astro` to mount a new illustration or interactive
   block. Keep its data and visual components local to that subject.
   Index extra searchable content in `src/lib/knowledge-index.ts`. Ordinary
   lessons already receive both locale routes, contents and search records
   from `src/lib/chapters.ts`.

The chapter tree and favourites share `ReadingSidebar.astro`, mobile drawer
behaviour and reading indicators. The index builds its localised link data
from the chapter registry. Only pinned rows are created in the browser.
Keep the link checker in sync with the saved row format in `Favorites.astro`.
The order in `src/data/simulators.ts` controls both the catalog and its
lesson tree. Link separate editions through their stable IDs in `compare`.

Run `npm run verify:quick` to check the model, build and verify local links,
anchors and alternate languages. Run `npm run check:links` to repeat the
last check against an existing build. The checker parses static HTML and
does not visit external sites. Playwright owns its preview on port 4394.
Browser tests cover hydration, interaction and navigation.

## Stylesheet rules

`global.css` carries tokens, the reset and the edge rail, and loads on every
page. `knowledge.css` and `flight-story.css` are imported by their own pages.

`flight-story.css` cannot be split or reordered. Its rules are grouped by
chapter but each chapter's media queries sit beside it, so topics interleave
sixty times over; moving any block changes the cascade on a page that is
visually settled. Add new rules beside their chapter.

`tests/unit/styles.test.ts` holds three ratchets: no repeated selector in the
cleared sheets, a size budget per sheet, and no literal font stack or `44px`
outside the tokens. Budgets may fall, never rise.

## Scene constraints

One canvas, pixel ratio capped at 1.5, `powerPreference: 'low-power'`, demand
rendering gated by `IntersectionObserver` and `document.hidden`, explicit
disposal of every geometry, material, texture and the renderer.

The scene runs only above `(min-width: 841px) and (min-height: 380px)` and
never when `prefers-reduced-motion: reduce` or `saveData` is set. A landscape
phone clears that gate deliberately; a portrait one gets the poster scene.

On the 3D path the parts board is positioned by world coordinates, so layout
changes there desynchronise the model. Off that path it is ordinary CSS.

Scene maths that can be asserted belongs in `src/lib` as a pure function:
`radio-view.ts` and `flight-path.ts` are the pattern. Canvas textures live in
`src/graphics/textures.ts`.

The hero starts from a single takeoff clock. `hero-timing.ts` defines the
rotor and lift cues, `season-particles.ts` computes the particle paths, and
`season-floor.ts` renders them independently of WebGL. A reload or an
explicit tour replay starts on settled ground. Theme, language, model and
scroll changes preserve the current takeoff time. Keep the seasonal layer
behind the aircraft and suspend its animations outside the hero.
The rotor wake uses the same sprites and starts at the airborne cue. Keep
its animation phase when the reader leaves the hero and returns. Place airborne
sprites outside the aircraft silhouette in both poster and live layouts.
`matBounds` and `matPosition` in `airframe.ts` supply the CSS mat edges,
part controls and WebGL slots. Check both aircraft when changing the board.

## Model stills

`src/data/posters.ts` is the only list. `npm run posters` renders exactly it,
and the components render exactly its themes. `tests/unit/posters.test.ts`
checks the manifest against disk in both directions, so a still cannot be
requested without existing or rendered without being shown.

Re-run `npm run posters` after any material or geometry change; commit only
the stills that actually differ.

## Localisation

Two locales, equal weight, no runtime library. Three conventions exist today
and should converge on two: `messages` in `src/lib/i18n.ts` for interface
chrome, and bilingual fields in `src/data` for content. The fifty-four inline
ternaries in components are the backlog.

Every route exists in both locales and carries `hreflang`.

## Motion

Nothing appears or disappears abruptly. Controls that come and go during normal
use are hidden with `setAway()` from `src/lib/reveal.ts`, which pairs an
animated `data-away` with `inert`; never with `hidden` or `display: none`.

A note that follows the cursor does not animate its position. A note that
replaces another uses `mode="out-in"` and clears its trigger on the group, not
per item, or two notes overlap.

## Typography

- Press Start 2P is the pixel face for the hero, section and knowledge page
  headings, and the OSD readings. Play Bold serves secondary titles and
  highlighted terms. Manrope carries reading text. JetBrains Mono carries
  captions, notation and metadata.
- `fonts.css` declares the display faces and script ranges. `global.css` maps
  the families to role tokens. `SiteLayout.astro` preloads Latin for the hero
  and language codes in both locales and adds Cyrillic display type on
  Ukrainian routes. Reading pages also preload their body, metadata and
  secondary title faces.
- Both display faces use `swap` so the agreed type appears even when its
  request misses the first paint. Verify rendered glyphs with a delayed
  response as well as the layout shift budget with a cold cache.

## Performance

What already works, and must not be broken by accident:

- `src/lib/home-scene.ts` gates the homepage 3D import. The knowledge base
  stays independent of Three.js. Plain lessons render as static HTML with
  small browser helpers. Search and interactive figures hydrate Vue islands.
- Keep stylesheets per section. Check generated output after changing the
  import graph. Measure current bytes before quoting bundle sizes.
- Every image below the fold is `loading="lazy"`; the hero poster is eager
  with `fetchpriority="high"`.

Rules for new work:

- Measure before optimising. `forest-lake.webp` looks heavy at 295 KB, but
  re-encoding saves 16 %: dense foliage is simply expensive. A gallery
  screenshot opened at full size by the reader earns its bytes too.
- A `public/media` file nobody references still ships. Three dead ones cost
  258 KB before they were found.
- Reserve the box of anything script moves into the page. The search control
  moving into the reading area cost 0.13 CLS until a slot held its height.
- `tests/e2e/performance.spec.ts` holds the CLS budget per page and asserts
  the preload set. The budget is a ratchet, not a target. The Playwright
  WebKit build does not expose layout-shift entries, so the current CLS
  readings come from Chromium.

Gate readouts and pointer selection use the pure functions in
`src/lib/gate-measurements.ts`. The SVG, station slider and WebGL replay
share `lapSegments` from `src/data/gate-replays.ts`.

## Verification

Verify in the browser, not by reading code. A selector that resolves is not a
control that works: check real pointer hit-testing with `elementFromPoint`,
computed styles, and screenshots in both themes.

Measure timing inside the page with `requestAnimationFrame`; Playwright round
trips distort it by tens of milliseconds.

Server-rendered controls are enabled when their client handlers are attached.
Test lazy controls with delayed hydration, and verify a fallback after its
trigger actually runs. For transient readings, pause Playwright's clock after
the page is ready, wait for native input events and step the mocked frames
explicitly before sampling. Preserve behavior assertions when fixing flakes.

Local browser runs flake under parallel load on this machine. Re-run a failure
in isolation before treating it as real.
