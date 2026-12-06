# axio-sh

## Current independent development

Run from this checkout using the toolchain in `umbra.dev.yaml` and pnpm@11.24.0. This install root owns its manifest and lockfile. First-party packages select the exact private versions pinned in `package.json`; no parent install or sibling build is needed.

```sh
node scripts/private-registry.mjs -- pnpm install --frozen-lockfile
node scripts/private-registry.mjs -- pnpm check
node scripts/private-registry.mjs -- pnpm build
node scripts/private-registry.mjs -- pnpm release:check
```

The runner loads dedicated reader auth and per-process trust from `~/.local/share/umbra-next/npm-registry` for the loopback-only `https://localhost:4874` registry. Keep credentials outside source; global npm configuration and system trust are unchanged. See the [migration receipt](https://github.com/umbra-me/docs/blob/main/receipts/2026-10/private-registry-migration-2026-10-14.md) for verified local checks. Native, browser/provider, hosted CI and production acceptance remain separate gates.

Current source changes and verification gates: [September 20 move onto Tessera](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/tessera-slice-a-2026-09-20.md).
[September 11 site redesign](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/site-redesign-2026-09-11.md) is the design that move preserves.
[September 5 change set](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/change-set-2026-09-05.md) is historical.

The axio.sh website, and the install scripts it serves. Next.js 16, App Router,
Tessera (Umbra's design system) for the theme, header, footer, buttons and
edge pages, and plain CSS for the sections that are the site's own.

```sh
# From this owning checkout.
node scripts/private-registry.mjs -- pnpm install --frozen-lockfile
node scripts/private-registry.mjs -- pnpm build
node scripts/private-registry.mjs -- pnpm run dev   # http://localhost:3311
# and likewise: build, typecheck, lint, test
```

## Hosted checks

A hosted runner cannot reach the private registry, so the workflow in
`.github/workflows/ci.yml` installs nothing. It runs `node --run
test:hosted`: the release inputs, the copies served from the agent's
repository, links, the stylesheet budget and the install script's syntax.
`pnpm check` and `pnpm build`, run where the registry is, remain the gate
for a change.

## Building

The install scripts remain readable in this repository. The site builds independently with its own lockfile and exact private Tessera packages. The reader runner supplies authenticated package access.

This was `apps/site` inside `umbra-me/axio` until ADR 0013 split it out. It is
the `axio/site` component of the `axio` workspace; the agent is `axio/core`. The
two share a product and nothing else — different language, different release
cadence, and a website deploy should not appear in the agent's history.

Port 3311 is the host port the deployed container maps to. It sits between 3310
and 3312, which the retired Axio cloud used and which are now free.

Umbra manages this website's portfolio record, health, analytics identity, and
public configuration through `admin.umbra.me`. The site exposes no Admin API,
receives no Admin credential, does not revive hosted accounts or the retired
Axio cloud, and has no standalone Admin site.

## What the site is

The site for Axio and its family. Since 2026-11-29 it leads with Axio, the
coding agent, and its three ways in: one command, a session in a terminal,
and a desktop app that is in development and has no download. The other five
products follow as the family. It has these routes:

| Route | Is |
| --- | --- |
| `/` | The landing page: the hero with the agent's approval prompt, the three ways in, the desktop app in development, the other five products as a rail, Polaris's film, the network table, the rules ledger, and the Umbra attribution |
| `/products` | The product index and a status table |
| `/products/agent`, `/products/capture`, `/products/analyst`, `/products/deck`, `/products/local`, `/products/polaris` | One page per product: drawn interface, behaviours, verification ledger, install, download or private-development status |
| `/app` | The desktop app: what it does and where it stands, with pictures of the app itself. In development, no download |
| `/products/polaris/licence` | The paid product's licence, delivery and refund terms |
| `/docs`, `/docs/<page>` | The agent's documentation: the README its release was tagged with, a section to a page |
| `/changelog`, `/changelog/feed.xml` | Every release of the agent with its notes, and the same as an Atom feed |
| `/products/<product>/docs` | Each other product's README on one page: Capture, Analyst, Local, Polaris and Deck |
| `/products/<product>/changelog` | Capture's, Analyst's and Polaris's releases; Capture and Analyst also have `feed.xml` |
| `/download` | Every product's install route on one page |
| `/about` | What the brand is, the rules, licensing, how the site is operated, who builds it |
| `/legal/privacy`, `/legal/terms`, `/legal/security`, `/legal/licenses` | The legal pages, written for what the products actually do |
| `/install`, `/install.ps1` | The install scripts, as `text/plain` |

`src/lib/products.ts` is the product registry — name, status, licence,
platforms, colour, features, download assets — and every page reads it, so a
release bumps one file. `src/lib/site.ts` holds the site-wide facts: origin,
company, contact addresses, the legal pages' last-updated date, and the
navigation.

## Docs and changelog

The docs pages and the changelogs are not written here. `content/<product>/`
holds copies of a product's `README.md` and changelog as a commit of its
repository holds them. `source.json` beside them records the repository, the
tag or commit, its date, and each file's path there and digest. Tessera's
product-docs pattern (`@tessera/patterns/product-docs`) does the rest: it
turns the README's own links into ones that work from this site, reads the
releases out of the changelog and writes the feed. `src/lib/docs.ts` holds
only what is this site's. So the pages say what those documents say, which
is the site's content rule kept by construction.

The agent's README is long, so `DOC_PAGES` places each `##` section on a
page under `/docs`. The other five products each get one page, at
`/products/<product>/docs`, with the whole README on it. `FAMILY` in
`src/lib/docs.ts` says which of them are open source. For an open product a
link to a file leads to that file at the copied commit. Polaris and Deck are
private, so a link into their repository becomes plain words.

| Product | Copied at | Changelog |
| --- | --- | --- |
| Axio | the tag of `AXIO_VERSION` | `/changelog`, with a feed |
| Capture | the tag of `CAPTURE_VERSION` | yes, with a feed |
| Analyst | a commit of `main` | yes, with a feed |
| Local | a commit of `main` | none: nothing of it is released |
| Polaris | a commit of `main` | yes, read from `apps/macos/CHANGELOG.md`; no feed, because most entries carry no date |
| Deck | a commit of `main` | none: it keeps no changelog file |

After a release, with the product's version moved in `src/lib/products.ts`:

```sh
node scripts/sync-docs.mjs <path to a checkout of the product> <tag or commit> [product]
```

The product is `axio` unless named: `capture`, `analyst`, `local`, `polaris`
or `deck`.

`tests/docs.test.mjs` and `tests/docs-copies.test.mjs` fail when a copy is
not the recorded one, when the agent's or Capture's tag is not the version
the site advertises, when a changelog's newest release is not that version,
when the agent's README has a section no page holds, when a family page's
words are not its README's, and when a page links into a private
repository. A new section of the agent's README is placed in `DOC_PAGES`,
and a new page gets a `page.tsx` with its own title and description.

## Design

Dark, one palette, no light variant. The ground is cold near-black (`#05070a`)
rather than neutral, because the accents are blue-leaning and a neutral ground
behind them reads as a colour cast.

**Each section of the landing page has its own shape**, and a hairline says
where one ends: a grid of three ways in, a split with a drawn surface, a rail
of product rows, a split with a film, a network table, a ledger of rules, a
band. The page used to be
four centred heads over four card grids, one shape repeated; a visitor
scrolling it could not tell where they were. Section heads are left-aligned
and stand without an eyebrow: the heading carries the section.

**Small labels are set in the mono face in sentence case, with no tracking.**
The tracked-caps eyebrow over every heading, the `AXIO ·` byline and the arrow
appended to every button were the commonest template tells on the site and
carried nothing the heading did not. An eyebrow is kept only where it names
something the heading cannot; the external-link glyph stays on links that
leave the site.

**The hero is the approval prompt.** `ApprovalTranscript` plays the start of
one turn and stops at the question: a prompt, then `? Run `cargo test`?`
with the four answers the agent offers under it. It never answers, because
the page cannot answer for you. Every string is one axio prints: they were
taken from a real session run against a stand-in model, and
`tests/approval.test.mjs` pins them, so a change to the question in the agent
(`src/permissions.rs`, `src/agent.rs`, `src/ui.rs` in `umbra-me/axio`) is a
change here. The agent's own page plays a whole turn the same way: since
0.8.0 an edit's change is printed above its question, and the transcript
follows that order. The text beside the
hero says what Axio is; a stats strip is left out, because "0 telemetry" is
a claim, not a measurement, and the privacy policy and each product page say
what actually leaves the machine.

**Every product owns a colour**, declared once as `--p-agent`, `--p-capture`,
`--p-analyst`, `--p-deck`, `--p-local` and `--p-polaris` in `globals.css` and threaded through as `--pc` on
whatever subtree belongs to that product: its badge, its icon tile, its card's
tagline and bullets, its page's primary button and headline accent. Chrome
never borrows a product colour. The site's own accent is the agent's periwinkle
(`#7ba0ff`), and the one gradient on the site (`.grad`, periwinkle to cyan) is
spent on one phrase per page, never on chrome.

**Type.** Geist Sans carries the display type at 700 with tight tracking; Geist
Mono carries labels, artifacts and anything a product actually prints. Both are
self-hosted through `next/font`; the page makes no external request. The
earlier site set its headline in Geist Mono, and it paid for it in characters.

**Product visuals.** The desktop app is shown in pictures of the app itself
(`AppShot.tsx`, `src/lib/app.ts`), each with words for someone who cannot see
it and a caption. They are taken from the app's demo, where a test agent plays
a written session on a throwaway project, so no model is called and nothing
of anyone's is in them; the app page says so. To take them again, at a clean
checkout of `umbra-me/axio-desktop`:

```sh
node scripts/shots.mjs <folder>                              # in the app's checkout
node scripts/app-shots.mjs <folder> <path to that checkout>  # here; needs cwebp
```

`src/content/app-shots.json` records the commit and each picture's digest,
and `tests/app.test.mjs` fails when a picture is not the recorded one.

Capture, Analyst and Deck use responsive drawn interfaces (their `*Mock.tsx`
components). These illustrations
are `aria-hidden`, their labels are spans rather than headings, and their facts
are stated in adjacent text. Polaris uses four real-app demos in the site's
`.film` frame (`PolarisVideo.tsx`): separate landscape and portrait edits,
click-to-play, static posters, the control in the top corner so it never covers
a poster's caption. Its page is the one centred, film-led product page
(`.phero--center`), on the same tokens, type and buttons as the rest.
The icons are
drawn too, on a 24-unit grid at a 1.6 stroke, in `Icons.tsx`, and the product
glyphs there are the same shapes the products' app icons carry; the
Analyst glyph is the split diamond the plugin itself paints. No icon library
and no stock imagery.

**Cards** carry a lit top edge and a pointer-tracked spotlight, and only links
are cards: the product cards on the products index. Rules, features and the
Umbra band are rows and ledgers with hairlines. `SpotlightGrid` sets
`--mx`/`--my` on each `.card` as the pointer moves and does nothing else;
without it, or without a fine pointer, the cards still hover. The background is
a fixed engineering grid that fades out toward the edges under two cold glows —
CSS only. The particle and matrix-rain canvases umbra.me runs were considered
and left out: on a site whose argument is restraint they would have argued the
other way.

**Motion.** One curve, `cubic-bezier(0.16, 1, 0.3, 1)`. The hero transcript is
the page's one orchestrated moment; there is no per-section reveal. The agent's
surface keeps its two authored moments — the selected session's accent wipes
down its edge, a running session's dot breathes — and the released badge
breathes the same way. The header deepens through a scroll-driven timeline. Everything honours `prefers-reduced-motion`, through the `--fast`,
`--base` and `--slow` custom properties collapsing to `1ms` plus explicit
`animation: none` on the loops.

**Selectors are scoped to what they style.** Two alignment bugs in review came
from rules that matched more than they meant to: `.split__text ul` turned the
product hero's one-line facts row into a stacked list, and `.menu-item span`
matched the products menu's icon tile and replaced its grid with a block,
which pushed the glyph into the tile's corner. Both are now scoped
(`.phero .phero__facts`, `.menu-item__text`), and icons inside `.card__icon`
and `.menu-item__icon` are pinned to `display: block` so no later rule can
knock them off centre. Inline `<svg>` elsewhere stays inline so an arrow after
a link sits on the link's line.

**No script where none is needed.** The header's products menu opens on hover
and on `:focus-within`, centred under its trigger and opaque, because the
header's own `backdrop-filter` makes it a backdrop root and a translucent panel
below it cannot blur what is behind it. The mobile menu is a `<details>`; its only script closes
it after a navigation and on a click outside. The copy buttons render only
after mount and only where the Clipboard API exists. A skip link precedes the
header and its target takes `tabindex="-1"` so focus actually moves.

### A trap in JSX text

SWC drops the leading space of a JSX text node whose text contains an HTML
entity such as `&apos;`. `<strong>Local-first.</strong> Every product …` renders
as `Local-first.Every` if the sentence later contains `Umbra&apos;s`. The site
therefore uses real typographic characters (`’`, `“`, `”`) in JSX text rather
than entities, and the 2026-09-03 build was checked by grepping the rendered
HTML for `</strong>[A-Za-z]` and friends. Keep doing that after editing prose.

## Metadata and generated images

`layout.tsx` sets `metadataBase`, a title template, Open Graph and card
metadata; each page sets its own title, description and canonical.
`metadataBase` is the load-bearing one: without it Next emits `og:image` as a
relative path, every scraper resolves that against its own host, and the unfurl
arrives with no image and nothing anywhere to say why.

Four images are generated at build time rather than committed. No binary asset
lives in this repository and no dependency was added for them.

| File | Emits | Is |
| --- | --- | --- |
| `icon.tsx` | `/icon` | 32×32 tab icon, the bare glyph |
| `apple-icon.tsx` | `/apple-icon` | 180×180 home-screen icon, on the ground rather than bleeding to the edge |
| `opengraph-image.tsx` | `/opengraph-image` | the 1200×630 card, reused for `twitter:image` and by every page |
| `robots.ts`, `sitemap.ts` | `/robots.txt`, `/sitemap.xml` | — |

The mark is the Axio family's: Peak, an open apex with a filled point inside
it, in the accent. Its sources of truth are `tools/brand/marks/axio-glyph.svg`
(the glyph alone) and `tools/brand/marks/axio.svg` (the glyph on the slate
tile, which the desktop apps' icons are generated from) in the Axio workspace.
The site shows the glyph bare in the header, the footer, the tab icon and the
social card; only the home-screen icon keeps the tile, because a home screen
needs a ground. `src/lib/mark.ts` holds both as strings for the generated
images, which satori loads from a data URI, and `src/components/Mark.tsx`
draws the glyph in JSX for the header and footer. `home.css` clears the accent
square Tessera's header puts behind a mark. Change the mark in the workspace
first, then the copies here.

`brand.ts` holds the tokens the image renderer needs and loads the fonts. Three
things there are easy to get wrong:

- **The renderer never sees the stylesheet.** The tokens are restated in
  `brand.ts`, and nothing checks that they still match `globals.css`.
- **woff2 is unreadable to the image renderer**, and geist ships both formats.
  `brand.ts` loads the `.ttf` twins of the faces `next/font` serves the browser.
- **The fonts are found by walking up for `node_modules/geist/dist/fonts`, not
  by resolving the package.** geist's `exports` map publishes only `./font/*`,
  and a `require.resolve` here is rewritten by webpack into one of its own
  numeric module ids, which fails the build with a type error rather than a
  missing file.

`robots.ts` disallows `/install`, `/install.ps1` and `/admin/`. The scripts stay
reachable — a shell still fetches them — but a crawler that indexes them turns a
search result into a page whose entire content is a script.

The card carries the mark, the headline, the install command and representative
product colours as pills. At that size the palette is the part of the identity
a sentence cannot deliver. The card's headline is the site's tagline
(`TAGLINE` in `src/lib/site.ts`), not the home page's, which is about the
agent; if the tagline changes, change the card with it.

## Install scripts

`scripts/install.sh` and `scripts/install.ps1` are served at `/install` and
`/install.ps1` by route handlers that read them from disk at build time. They
are real files rather than strings inside a module, so they stay readable
here.

Both are served as `text/plain` with `nosniff`, so a browser shows the source
instead of downloading it — anyone about to pipe a script into their shell
should be able to read it first.

Both are copies. The scripts are owned and tested in the agent's repository,
`umbra-me/axio`, as `scripts/get.sh` and `scripts/get.ps1`.
`scripts/installers.json` records the commit they came from and each copy's
SHA-256, and `tests/installers.test.mjs` fails when a copy differs from its
record. A change is made there and brought here:

```sh
node scripts/sync-installers.mjs ../axio
```

Each downloads the release binary for the machine and installs it only when
its SHA-256 is the one in the release's `SHA256SUMS`. `install.sh` builds
from source with cargo only where no binary is published. Success is reported
by the binary that was just installed, not by whatever `axio` resolves to,
and the script says so when another copy comes first on `PATH`.

## Content rule

Every claim on the site is in the product's README, `SECURITY.md` or code.
Where the two disagreed, the code won. The legal pages follow the same rule:
the privacy policy's per-product tables were written from each product's
dependencies and source (no telemetry anywhere; the agent talks to the
provider you configure and to the MCP servers and addresses a turn uses; Capture's only outbound call is its signed updater;
Analyst goes through the CLI you chose plus one catalogue call to ollama.com;
Deck makes no network requests of its own; Polaris keeps core utility and focus
state local while requested online features, licensing and future updates may
use the network), and a change to any of that has to
reach `legal/privacy/page.tsx` in the same change.

The verification tables are the parts most likely to go stale, because they
record what has been run rather than what exists. Update them when a transport
meets its endpoint, a platform is exercised, or a release is cut. A page
claiming a path is unverified after it has been verified is a smaller problem
than the reverse, but both are wrong.

The contact addresses in `site.ts` (`privacy@`, `legal@`, `security@umbra.me`)
are the ones umbra.me publishes. The legal pages' date lives in `LEGAL_UPDATED`
and must move when their text does.

## Deployment

Deployed by the Umbra control plane as the `axio-site` stack:
`infra/deploy/axio-site.yaml`, compose project `site-axio-site`, container
`umbra-axio-site`, host port 3311. The image is built by the control plane's
`infra/docker/workspace-next.Dockerfile` with the Axio workspace as the pnpm
root; this repository carries no Dockerfile. It builds to
`output: "standalone"`, traced from the workspace root, and runs
`node server.js` on port 3000 inside the container.

## Response headers

`next.config.ts` sets a Content-Security-Policy, HSTS, `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy` and a `Permissions-Policy` on every route,
matching the set the other Umbra surfaces carry. The site sells a paid product
and links to Stripe checkout, so it is not a static brochure for this purpose.

Three things the policy depends on, each of which fails silently if it changes:

- `'unsafe-inline'` in `script-src` and `style-src` is load-bearing. The App
  Router emits inline bootstrap and hydration scripts and Next injects inline
  `<style>`; a nonce scheme would need middleware this site does not have.
- The collector origin in `script-src` and `connect-src` is read from the same
  `NEXT_PUBLIC_UMBRA_ANALYTICS_URL` the layout loads, so pointing the script at
  a new host cannot leave the policy behind. `tests/headers.test.mjs` asserts the
  two agree.
- `connect-src` also allows `https://admin-api.umbra.me`. The collector posts
  events to the analytics origin but reads this site's settings, its kill switch
  included, from the admin API. Blocking that fetch does not stop collection;
  the script falls back to empty settings, in which nothing is disabled. The
  control plane's `check-site-client-coverage.py` fails on a policy missing
  either origin, which is how the first draft of this policy was caught.
- Cloudflare fronts this host. It rewrites `mailto:` links into a call to a
  script it serves from `/cdn-cgi/` on this origin, which `'self'` covers. A
  Cloudflare feature that injects a third-party origin, Web Analytics among
  them, needs that host added or it is blocked with no visible error.

Files nginx serves directly never reach this handler. The Polaris downloads set
their own headers in the control plane's `infra/routing/polaris-locations.conf`.


## Test coverage

`pnpm test` explicitly runs the product/download and response-header contract
tests. They evaluate the real TypeScript registry and config, ensure product
routes are unique, check downloads use the advertised release asset URLs, and
assert the security headers keep the directives worth setting and stay in step
with the collector the layout loads. They do not assert external assets exist or
replace browser/runtime acceptance; the headers were separately confirmed on the
standalone build with no console violations on the Polaris page. A missing suite fails instead of reporting
zero tests as success. The lockfile is this repository's `pnpm-lock.yaml`.
`tests/visual/capture.mjs <outDir> [baseUrl]` takes full-page screenshots of
every route at 390, 768 and 1440 px against a running build, with off-origin
requests blocked so two runs of one build are byte-identical.

Frontend lint and standalone typecheck commands: [September 5 verification](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/lint-verification-2026-09-05.md).


## Polaris customer page and demos

The [product page](https://axio.sh/products/polaris) advertises the notarized
version selected by `POLARIS_VERSION` in `src/lib/products.ts` (0.3.5 / 215), an explicit 14-day trial and A$59 once for two Macs.
The 0.3.5 release adds the Wallpaper Browser and thirteen QA repairs; native
acceptance and remaining limits are recorded in the Polaris product repository.
Stripe checkout is live. The page leads with the introduction, then timer,
notes and launcher examples, local-data/permission details, pricing and FAQ.

Eight silent H.264 edits and their posters live under `public/demos/polaris/launch`.
Real sample-data footage comes from customer build 103 in the isolated macOS VM;
the edit cards use the new 104 compass icon. `PolarisVideo.tsx` requests media
only after Play and selects portrait edits on phones. The social preview and
vector icon are alongside the demo directory. No synthetic app UI is used.

The image must carry `public/` alongside Next.js standalone output; the
workspace Dockerfile copies it.
Verify the page and media separately after deployment. See
[the redesign record](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/polaris-page-redesign-2026-09-10.md) for current checks;
[September 9 capture evidence](https://github.com/axio-sh/docs/blob/main/receipts/2026-09/polaris-real-demos-2026-09-09.md) is historical.
