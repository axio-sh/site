# Axio Polaris by Umbra

[Current UX reference and acceptance](docs/ux/README.md) separates source,
fixture results and live acceptance. Signed and notarized **0.3.5 (215)** is on
the public feed and installed on the owner Mac. It includes the Wallpaper Browser
and thirteen QA repairs. The QA VM completed a staged Sparkle update from
notarized build 212 to 215 with its granted permissions retained.
See [the release and installation receipt](docs/product/umbra-customer-release-2026-10-06.md).

The [6 October repair record](docs/ux/full-feature-repairs-2026-10-06.md)
retains individual regressions and broader acceptance gaps. Publication does not
establish acceptance of every feature, hardware path or legacy runtime assertion.

Polaris is Axio’s native personal utility product. This monorepo holds the
working Mac application and a private native iPhone migration fixture.
The Mac app, shared Swift logic and a local Chromium focus extension are implemented.
The Mac app is publicly available; the Chromium companion remains development
source and is not included in the customer download. Website blocking is not
part of this release.

## Current customer release

Signed and notarized **0.3.5 (215)** is the published customer release,
built from clean `745705a4a`. Umbra
sign-in is required for the trial and a paid licence. A 0.2.7 key is
claimed after sign-in; `/v1` key-only activation is not enough. Anyone
still on 0.2.7 (129) can keep using a key until they update. Download
from [the Polaris page](https://axio.sh/products/polaris).
The offer is a 14-day explicit free trial, then **A$59 once for two Macs**, with
no subscription or automatic trial charge. Stripe checkout and the Singapore
licence service are live. Source and signing secrets remain private.
See [the 0.3.5 receipt](docs/product/umbra-customer-release-2026-10-06.md);
0.3.4 (212) is the rollback feed ([its receipt](docs/product/umbra-customer-release-2026-10-05.md)).

See [payment acceptance](docs/product/payment-release-2026-09-10.md) and
[the 104 branding release](docs/product/branding-release-2026-09-10.md).
Sandbox payment, fulfilment and revocation passed, and the first genuine live
sale completed on 2026-09-11: signed webhook, licence issued, email delivered
three seconds after payment, and the owner Mac activated one of two seats. The
paid path is proven end to end on live infrastructure. Refund revocation was
proven live by the refund that followed, and second-seat enforcement,
deactivation, seat reuse and recovery ran against the live service with the
internal testing licence the same day. Hardware acceptance uses one physical Mac plus a macOS VM;
104 was updated on the owner Mac. The existing Sparkle account is `polaris` and
the working notarization profile remains `lodestar-notary`.

## What 0.3.5 includes

A searchable, filterable Wallpaper Browser with high-resolution original images,
favourites, editable metadata, adjustable previews and display controls. Thirteen
repairs cover safe media exports, image/PDF handling, extension subprocesses, AI
stream completion, wallpaper and capture cleanup, cursor-follow recording and
Dock click handling. See [customer notes](apps/macos/docs/release-notes/0.3.5.md).

## What 0.3.4 included

0.3.4 (212) adds saved Smart Views for tasks, makes Anthropic replies stream
again, cuts the notch's idle and running-timer cost (Core Animation motion, no
per-second island layout), clears a finished timer's pill after a minute by
default, stops Settings from undoing changes made elsewhere, and makes task
sync restore rather than delete after a lost task file. See
[the release receipt](docs/product/umbra-customer-release-2026-10-05.md) and
[RELIABILITY](apps/macos/docs/RELIABILITY.md).

## What 0.3.3 included

0.3.3 (208) added note save recovery,
Transfer Activity, meeting preparation, notification filtering, and notch
backing reuse. The [release receipt](docs/product/umbra-customer-release-2026-09-23.md)
lists native checks still open. Onboarding Continue now applies the selected setup before the permissions
page, explains Umbra sign-in, and puts Licence first in the locked command bar.
Prism glass is the shared chrome on the launcher, menu-bar panel,
Settings chrome and the notch. 0.3.0's capture save rules, close-on-copy,
Settings search, text size, off-is-total sidecars, lazy launcher
extensions and Umbra sign-in stay in that cut. See
[Prism glass](docs/archive/superpowers/specs/2026-09-18-prism-glass-design.md),
[capture settings](apps/macos/docs/CAPTURE.md#save-rules-and-close-after-copy),
[authentication](docs/product/umbra-authentication-2026-09-13.md) and
[the changelog](apps/macos/CHANGELOG.md).

Opt-in task sync between the private iPhone fixture and Mac is transitional:
Evade Tracker owns the mobile companion and canonical task records. Do not
extend or publicly distribute the standalone iPhone target. See
[task sync](docs/product/task-sync-2026-09-13.md) and Umbra ADR 0023.

The source includes nested browser-app discovery and Settings fixes
for text editing, app refresh, quit/close protection, login-item feedback and
radial configuration. **Refresh Apps** also reports the discovered count directly
in the launcher. These changes were tested in development build 86 and an
isolated preview, then installed and checked in release-configuration build 87.
See [verification and remaining checks](docs/product/settings-launcher-polish-2026-09-10.md).
Build 122 (2026-09-11) adds the Task Manager, the menu bar panel and the notch
tab; see [the Task Manager guide](apps/macos/docs/TASK-MANAGER.md).

AI on the selection, coding-agent sessions, repeating tasks, the Reminders
mirror, Pomodoro hooks, signature diagnostics and the 17 September deep-dive
fixes are in 0.3.0. See
[agent sessions](apps/macos/docs/AGENT-SESSIONS.md),
[productivity](apps/macos/docs/PRODUCTIVITY.md),
[the fix record](apps/macos/docs/RELIABILITY.md#deep-dive-remediation--17-september-2026)
and [the changelog](apps/macos/CHANGELOG.md).

## Current Mac source additions

The [Wallpaper Browser](apps/macos/README.md#wallpaper-browser) adds a native
visual gallery for original still images and existing live wallpapers. It has
Wallhaven discovery, resolution/shape/category/colour filters, favourites,
editable titles and tags, adjustable previews and display/scaling controls.
Original images are retained without video conversion. It ships in 0.3.5 (215);
[browser checks](apps/macos/docs/UX-TESTING.md#wallpaper-browser) document the
scope of native acceptance.

[Polaris Assistant](apps/macos/docs/AI-ASSISTANT.md) provides saved conversations,
model selection, streaming replies and reviewed Ollama actions for tasks, focus,
apps and basic Mac information. The notch Assistant tab shares the same chat,
draft and action review, with status pills and a full-window handoff. Anthropic supports plain chat. Mac actions are
opt-in per conversation and need approval for each operation. Local history does
not guarantee local inference; the configured server/model determines that.

[Task planning](apps/macos/docs/PRODUCTIVITY.md#tasks) adds Today, Upcoming,
No date, High priority and Completed views, note/tag/project search, session
deletion undo, task-labelled focus and save-failure recovery. Window search uses
Option-Tab; thumbnail cycling uses Control-Option-Tab. Notification banner-card
selection and diagnostic changes are included, with remaining capture/reply
limitations in the [notification record](docs/ux/notification-structure-2026-09-21.md).
These additions are in the 0.3.3 release candidate, with public delivery
recorded separately from the source and local installation.

## Desktop mode development

An optional Omarchy/Hyprland/Quickshell-inspired macOS desktop experience is
being developed: automatic layouts, workspaces, a configurable bar/panels and
coordinated themes. Development source now includes a read-only window/layout
preview, verified single-display placement/restoration, recovery after a Polaris
restart and opt-in automatic tiling. The complete desktop is not implemented or
part of the customer release.
See the [design](docs/superpowers/specs/2026-09-16-desktop-mode-design.md) and
[implementation ledger](docs/superpowers/plans/2026-09-16-desktop-mode.md).
Development commands and limitations are in the
[preview guide](apps/macos/docs/DESKTOP-MODE.md).

## App shortcuts

Use **Settings → Shortcuts → Add App…** to choose an app and record a global
shortcut. Apps can open/focus or toggle hidden, and launch groups open several
apps in order. The page shows detected Polaris, macOS and global-registration
conflicts, with a key chooser for shortcuts the system intercepts. See
[app shortcuts](apps/macos/docs/APP-SHORTCUTS.md) for setup and detection limits.

## Build and validate

On an Apple Silicon Mac with macOS 15+ and Xcode 26+ (macOS 26 SDK, Swift 6 tooling):

```sh
./build.sh --debug
swift test --package-path packages/apple-core
swift test --package-path apps/macos
apps/macos/scripts/check-all.sh
./tooling/build/validate.sh
```

The packaged app is `apps/macos/dist/Axio Polaris.app`, with executable `Polaris`
and bundle ID `me.umbra.axio.polaris`. The one-time migration from the previous
bundle identity is complete and its code removed; the migration handoff keeps the
record and rollback locations.
`./build.sh` builds without installing or launching; use an isolated preview for UI checks:

```sh
python3 apps/macos/scripts/preview-ux.py
```

The preview uses separate preferences and sample data. It is not an OS sandbox;
see [the Mac UX walkthrough](apps/macos/docs/UX-TESTING.md) for limitations.

## Repository layout

- `apps/macos`: SwiftUI/AppKit app, Mac adapter library, helper, the
  `polaris-agent` bridge, resources, packaging, platform tests and historical
  Mac documentation.
- `apps/ios`: private SwiftUI migration fixture with offline task capture,
  process-local focus, Umbra sign-in and transitional task sync. It is not a
  public Polaris product target.
- `packages/apple-core`: Foundation-only calculator, duration and task parsing,
  task models/formatting, repeat rules and sync reconciliation, Reminders mirror
  planning, Pomodoro state machine and focus hooks, focus policies/schedules and
  URL cleaning.
- `apps/browser-extension`: full-page and visible-page screenshots sent to the
  Mac editor through a local native bridge, plus Chromium navigation blocking,
  budgets, visit delays and optional usage totals. Focus state remains local
  with explicit Mac snapshot import.
- `tooling/build`, `tooling/migration`, `tooling/release`: validation, compatibility
  evidence and release entry-point guidance.
- `docs/architecture`, `docs/platforms`, `docs/product`: decisions, capability
  matrix, reuse boundaries and staged roadmap.
- `tests/fixtures`, `tests/contracts`: synthetic compatibility samples and checks.

Future app/package locations and their creation criteria are documented in
[the target structure](docs/architecture/target-structure.md). No empty apps,
Tauri rewrite or additional client platform is implied by that structure. The
production Stripe licence service lives in `services/licensing`.

## Focus development

Open **Focus Sessions** in the launcher or Settings → Productivity → Focus.
Mac restrictions hide selected apps. Development website-blocking code lives
in the separate, unshipped browser companion. Neither is administrator-proof. No focus controls are enabled by default.

- [Detailed Freedom inventory: 190 capabilities and constraints](docs/research/freedom-feature-inventory.md)
- [Implementation plan and acceptance requirements](docs/product/freedom-parity-plan.md)
- [Delivered scope, checks and remaining work](docs/product/freedom-parity-delivery.md)
- [Browser extension setup and limitations](apps/browser-extension/README.md)

## Vorssaint parity

Polaris targets the full Vorssaint utility set. The installed Vorssaint 3.3.5
was inventoried on 11 September 2026; the task manager, single menu bar panel
and notch tab are the first work driven by it.

- [Detailed Vorssaint inventory: 179 capabilities and constraints](docs/research/vorssaint-feature-inventory.md)
- [Task Manager and menu bar panel design](docs/superpowers/specs/2026-09-11-task-manager-design.md)

## Compatibility and recovery

This is an ordinary component clone at `brands/axio/repos/axio-polaris`, owned by
Axio’s workspace manifest. The workspace itself is Umbra’s gitlink. Its canonical
source repository is private `umbra-me/axio-polaris`, published with the complete
history of the original app. The legacy remote is retained only as migration
provenance and a recovery reference.

Read [the migration handoff](docs/product/migration-handoff.md) before installation,
release work or cleanup. Mac feature details remain in [the platform README](apps/macos/README.md).

## Licensing container package floor

The final Bookworm image requires the existing `perl-base` package at
`5.36.0-7+deb12u4` or newer. The image build upgrades it through Debian
repositories and rejects an older installed version. Application configuration,
commands and dependency locks are unchanged; image scans and provider/runtime
acceptance remain separate release gates.
