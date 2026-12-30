# upTilt

An interactive FPV learning atlas in Ukrainian and English. Desktop first, with a deliberately simpler mobile experience.

## Looking for FPV gear?

I built [tiltPing](https://github.com/AnnaKotl/tiltPing)
while searching for my first radio controller.
It monitors OLX, Prom.ua and Telegram for new
listings and price drops.

## Development

Use Node.js 24 and npm. Install with `npm ci`, then run `npm run dev`.
Open the printed local URL with `/upTilt/uk/` or `/upTilt/en/`.

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run check`        | Astro, Vue and TypeScript checks                    |
| `npm test`             | Routing, localization and preference behavior       |
| `npm run build`        | Generate static pages in `dist/`                    |
| `npm run test:e2e`     | Chromium and WebKit browser flows against the build |
| `npm run format:check` | Consistent source formatting                        |

Run `npx playwright install chromium webkit` before the first browser test.
Run `npm run verify:quick` to build and check local knowledge links. Run
`npm run test:e2e` against that build. Playwright starts and stops its own
preview on port 4394, independently of the development server.

## Conventions

`docs/engineering-conventions.md` describes the stack, the source layout, the
stylesheet and scene constraints, and how to verify a change.
`docs/seo-plan.md` holds the measured SEO surface and the staged plan.

## Structure

- `src/pages`: statically generated localized routes.
- `src/layouts`: document shell, metadata, preferences bootstrap.
- `src/components`: layout, UI, preferences, knowledge navigation and lazy 3D scene.
- `src/lib`: typed localization, URL and preference helpers.
- `src/data/topics.ts` supplies the lightweight topic list for the homepage and search.
- `src/data/chapters/` contains bilingual introductions, lessons and glossary entries per topic. See [Adding knowledge content](docs/engineering-conventions.md#adding-knowledge-content).
- `src/styles`: `global.css` is the Tailwind entry point with the theme tokens, the base rules and the edge rail, loaded everywhere. `knowledge.css` and `flight-story.css` are imported by the pages that use them, so a page carries only its own section.
- `tests/unit`, `tests/e2e`: behavior checks at the appropriate level.

Astro builds static Ukrainian and English pages. Vue handles the book, the parts board, the transmitter poses and the OSD readings. The homepage loads a single Three.js scene on larger screens with motion enabled. The same model supplies the transparent WebP stills used on smaller screens and when WebGL is unavailable. The inline source geometry in `src/graphics/specimen.ts` is an original visual interpretation of the [BETAFPV Air65](https://betafpv.com/products/air65-brushless-whoop-quadcopter). The transmitter is an original exterior study of the [RadioMaster TX16S MK3](https://radiomasterrc.com/products/tx16s-mk3-radio-controller). Dusk optics, movement and the lake panorama are illustrative. The scene does not model measured flight dynamics.

Preview a season at `/upTilt/uk/?season=winter` using `winter`, `spring`, `summer` or `autumn`. Remove the parameter to return to the Kyiv calendar. The source override is `seasonPreview` in `src/lib/preferences.ts`. Rebuild model stills with `npm run posters` after installing Playwright Chromium. At the end of the homepage, use the replay bookmark to see the takeoff and follow the guided tour. Escape, manual scrolling or the same bookmark stops it. Dark and light finishes share the same geometry.

Press Start 2P sets the short FPV heading, Play sets the section headings and Manrope sets the body. The main interface takes its accent from the season in Kyiv. The appearance sandbox remains at `/upTilt/uk/design/`.

## Publishing

Pushes and pull requests run `npm run verify:quick`. The manual GitHub Actions workflow repeats those checks and runs Chromium and WebKit against the build before publishing to Pages. In repository Settings → Pages, choose GitHub Actions before the first deployment.
