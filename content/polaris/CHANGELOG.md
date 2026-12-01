# Changelog

Customer versions and build numbers are explicit packaging inputs; development
defaults use `VERSION` and the commit count (see the README's Versioning section).

## 0.3.5 (215)

Signed, notarized and published on 6 October 2026; installed on the owner Mac.
Wallpaper Browser, thirteen QA repairs and deployment evidence are recorded in the
[release record](../../docs/product/umbra-customer-release-2026-10-06.md).

- **Media exports:** failed conversions preserve existing files; successful exports
  choose a new name rather than overwriting an earlier result. Image conversion
  honours EXIF orientation and only offers encoders available on this Mac. OCR
  renders PDF pages with bounded image sizes and reports page-limit failures.
- **Extensions and AI:** plugin output drains without pipe deadlocks, with explicit
  failure, cancellation and size-limit feedback. A dropped AI stream is reported
  as incomplete instead of silently marking the answer finished.
- **Wallpaper and capture cleanup:** stopped wallpapers reject stale image work;
  overlapping fades keep the newest content; closing a capture pin releases its
  image even when AppKit retains its window.
- **Dock clicks:** hide/minimize/cycle run after the Dock handles mouse-up, preventing its native activation from immediately undoing the action.
- **Cursor-follow recording:** dynamic crop updates use the continuous `.mov`
  recorder with separate audio tracks. The old macOS recording-output path ended
  the file at the first crop update.

- **Wallpaper Browser:** open it from Settings → Wallpapers or the launcher.
  Browse Wallhaven stills, online live clips, the local library and favourites
  in a resizable native gallery with a zoomable preview and optional inspector.
- **Search and filters:** subject/excluded-tag search, Full HD through 8K minimum
  resolution, landscape/portrait/square/ultrawide, category, colour and sorting.
  Popular searches span the catalogue; title/resolution sorts apply to loaded
  results, with explicit pagination for stills.
- **Original-image library:** imports and downloads preserve original bytes,
  verify dimensions and honour EXIF portrait orientation. Favourites, titles and
  tags persist locally; damaged manifests are reported without being overwritten.
- **Display controls:** still images use macOS desktop assignment with explicit
  display and fill/fit/stretch choices. Live playback stops before assignment
  and stays disabled across restart; the existing live-library apply path
  enables it again. Native desktop/Lock Screen acceptance remains separate.
- **Validation:** 831 Mac unit tests, original-image checks, browser window
  teardown and isolated light/dark UI walkthroughs pass. Local installation
  does not update the public release or Sparkle feed.

## 0.3.4 (212)

Signed, notarized and published on 5 October 2026. Customer notes:
`docs/release-notes/0.3.4.md`; receipt:
[0.3.4](../../docs/product/umbra-customer-release-2026-10-05.md); package
evidence: [the candidate record](../../docs/product/polaris-0.3.4-candidate-2026-10-05.md).

- **Anthropic replies:** streamed replies arrive again. The stream was read
  line by line, which drops the blank lines that end each server-sent event,
  so every Anthropic reply came back empty; raw bytes now reach the parser.
- **Notch countdowns:** a running timer or Pomodoro no longer reposts its pill
  every second. The pill stays put, honours the inactivity timeout and a
  dismissal, and its digits redraw on their own layer.
- **Finished timers:** the "Done" pill clears itself after one minute by
  default instead of staying until tapped or swiped away. Settings → Notch →
  Live Activities → Clear a finished timer offers 30 seconds to 15 minutes, or
  Never.
- **Notch motion:** the song-title marquee, recording pulse, finished-timer
  bell, download spinner, Timers dial, peek progress bar and calendar
  countdown run on Core Animation layers instead of SwiftUI clocks that laid
  the whole island out on every tick. `scripts/check-notch-animations.py`
  fails on a new `repeatForever`, `TimelineView` or `Timer.publish` in the notch.
- **Notch clipboard:** the tab follows the clipboard store's change
  notification instead of re-reading 120 entries every second, builds rows
  lazily and loads downsampled, cached icons off the main thread.
- **Settings:** about 150 copies of preferences taken when a page opened are
  gone; every page binds to the live value, so a change made from the notch,
  the launcher or another page shows at once and is never written back stale
  (Quick Apps, Shortcuts columns, to-do completed, wing order among them).
- **Assistant streaming:** text reaches the transcript at most about twelve
  times a second, is shown plain while streaming and parsed as Markdown once
  finished; the notch Assistant no longer lays the island out per chunk.
- **Background work:** notification mirroring scans every 30 seconds instead of
  2 when its Accessibility observer is live, off the main thread; Settings
  reads the helper and login-item status off the main thread on open,
  activation and every 15 seconds; the Permissions page reuses the app's
  permission poll. Two notch observers no longer outlive a restart, Now
  Playing helper output is read in order, and a calendar countdown no longer
  restarts its clock on every redraw.
- **Accessibility:** icon-only buttons in the menu bar panel, Notch, App
  Shortcuts and Capture settings have spoken labels; Smart View Edit and
  Delete name their view, and Escape cancels the Smart View editor.
- **Tasks:** "This Smart View was deleted" goes back to the screen it came
  from instead of stacking another Tasks screen.
- **Task sync safety:** a missing or damaged `tasks.json` now makes the next
  sync re-read the server copy instead of sending a deletion for every task
  on every device; the store leaves a `tasks.sync-reset` marker that survives
  a quit. A batch this device sent and later edited no longer comes back as a
  "(conflict copy)". A batch the server refuses (a task over 32 KiB, the
  account quota) is rebuilt from current tasks instead of resent forever, and
  deletions go first so an account at quota can free space. Mac and iPhone.
- **Smart Views:** names are compared the same way on save and load in every
  locale, and a file with one clashing entry keeps the others.
- **Downloads:** a cross-volume move deletes the original only after a
  positive size and digest match; an unreadable size or digest now fails.
- **Agent bridge:** `polaris-agent` talks only to a socket owned by the same
  user, and Polaris refuses a `/tmp` fallback directory it does not own.
- **Licensing service:** the 32 KiB task limit applies to the merged task,
  each account has a storage quota (HTTP 413 with `task_too_large` or
  `sync_quota_exceeded`), superseded sync revisions are compacted so sync no
  longer stops after 10,000 edits, and `/seats` no longer releases Macs on a
  licence linked to an Umbra account. The retired Python service is removed.
- **Checks:** `check-all.sh` runs the licensing service and browser extension
  tests and the notch animation lint.

Installed on the owner Mac as local 0.3.3 (210) and then as notarized
0.3.4 (211) and (212) on 5 October, permissions intact each time; idle and
running-timer CPU are recorded in
[the install record](../../docs/ux/local-install-2026-10-05.md). Still to check
by eye: the countdown pill's behaviour, the layer animations, the clipboard tab,
a paid Anthropic reply and a VoiceOver pass; see
[RELIABILITY](docs/RELIABILITY.md#ui-layer-review-fixes--5-october-2026).

## 0.3.3 (208)

Signed and notarized customer update published on 23 September 2026.

- **Polaris Assistant:** resizable chat workspace, saved conversations/drafts,
  model selection, streaming, stop/retry and reviewed Ollama actions for task
  lookup/create/complete, focus, app lookup/open and basic Mac information.
  Anthropic remains chat-only. No arbitrary shell or file access.
- **Assistant in the notch:** compact chat and action review, shared conversation
  and draft, full-window handoff, typing lock and content-free status pills.
  Hiding the notch preserves an active response; Stop cancels it.
- **Setup export:** preserve Assistant, Agents and Notifications tab ordering
  through export/import while continuing to reject unknown tab IDs.
- **AI reliability:** validate bounded tool calls and complete streams, preserve
  unreadable/unsaved history, never replay pending actions after restart, keep
  rejected oversized drafts, and prevent hidden thinking exhausting short replies.
- **Task planning:** Today, Upcoming, No date, High priority and Completed views;
  note/tag/project search; session deletion undo; task-labelled focus; predictable
  ordering; save retry and quit protection. Fix `p0`/`!none` and stale brief text.
- **Window navigation:** Option-Tab searches open/minimised windows;
  Control-Option-Tab cycles thumbnails. Search offers confirmed Force Quit App
  with process-lifetime validation and preserves customised shortcut assignments.
- **Notifications:** per-card selection in shared Notification Centre hosts,
  consecutive-scan deduplication, corrected app labels and metadata-only
  diagnostics. Narrow the unmarked banner fallback to system-dialog windows;
  real false-positive, reply and dismissal acceptance remain open after release.
- **Notes:** show save state; keep an editor open after a failed save and offer
  Save Copy. Retry failed conflict copies without overwriting either version.
- **Transfers:** show separate upload and URL-shortening operations with honest
  success, failure and cancellation, plus Cancel and Retry controls.
- **Meeting preparation:** create a task, note template or bounded focus
  interval from an upcoming Calendar event.
- **Notch opening:** retain expanded backing bounds between openings to avoid
  the measured AppKit event-shape work on repeated compact-to-expanded resizes.
  Physical before/after acceptance remains open.

See the [delivery receipt](../../docs/ux/local-install-2026-09-22.md),
[AI guide](docs/AI-ASSISTANT.md) and [functional review](../../docs/ux/review-2026-09-22.md).

## 0.3.2 (182)

- **Onboarding**: Continue applies a chosen My Setup preset (or other draft
  edits) before the permissions page. The welcome tour now says Umbra
  sign-in is next, and a locked command bar lists Licence first.

## 0.3.1 (179)

Prism glass chrome on the floating surfaces. System `hudWindow` blur,
chromatic rim (`#7BA0FF` / `#FF7AD9`), spacing 4 / 8 / 12 / 16 / 20,
and the notch spring (0.32 / 0.86). Reduce Motion is a 0.12 linear snap.

- Launcher sheet, row selection and the ⌘K action panel use the shared
  tokens.
- Menu-bar panel is a glass sheet; selected section chips use the
  frosted pill.
- Settings search, titles, hits and the search-anchor glow use the
  tokens. Grouped Form controls are unchanged.
- Notch slab keeps its geometry and springs; the rim is sides and
  bottom only.
- Numbers live in `PolarisKit.PrismMetrics`. Helper protocol stays 3.
  Licence and Identity are unchanged.

## 0.3.0 (178)

Customer Polariss is this Mac’s 177 tree: Umbra sign-in is required for
the trial and a paid licence. An existing 0.2.7 key is claimed after
sign-in; `/v1` key-only activation is not enough. Helper protocol stays 3.

### Lean follow-up

- Turning Capture, the notch island, Focus, or Reminders off now stops that
  sidecar: no capture prune timer, no island observers, no Focus 1 Hz ticker
  unless a locked session is still running, and no Reminders start at launch
  when mirroring is off. Capture Off is refused while a recording is active;
  Notch Off is refused while the island is locked open.
- The island and Capture stay on by default. Each notch tab and live-activity
  pill now loads only while its Settings switch is on: Now Playing, EventKit,
  battery, Bluetooth, the tray, notification mirroring, and media keys follow
  those switches instead of starting at launch.
- Wallpaper pauses when opaque windows together cover 90 % of a display, not
  only when one other app covers 98 %. Polariss Settings and the launcher
  count; the wallpaper windows themselves do not.
- A disabled launcher extension is not constructed. Settings still lists it;
  turning it On builds it and starts its providers. Polariss stays loaded.
- The leftover timer status item is gone; a running countdown draws on the
  Polariss item. The island no longer has a Task Manager tab — use the
  menu-bar panel or the window. End task still asks and shows a HUD.

### Reliability follow-up

- Keep the Umbra session in Keychain when the clock jumps; re-anchor from a
  successful server refresh. Trial clock-jump evaluation now re-arms a timer
  and `startTrial` uses the same high-water re-anchor as a paid validation.
- Do not revoke a product session when Identity is merely unavailable. Cache
  OIDC JWKS by `kid`. Stop `/v1` activate/deactivate after a key is claimed.
  Give up on undeliverable licence mail after 12 attempts so `/healthz` cannot
  latch 503.
- Helper: refuse fan writes without readable min/max, reject invalid manual
  targets, saturate `fpe2` encoding, revert manual mode if the target
  write fails, require the LaunchDaemon plist's Label, time out `launchctl`
  and `pmset`, and refuse to signal Apple system daemons.
- Guard Accessibility casts in WindowManager and DragSnapper. Reschedule a
  Downloads scan that arrives mid-walk. Do not auto-enable the login item or
  start Polaris task sync. Gate URL schemes and TCC prompt requests. Put
  capture deletes in Trash. Keep extra pasteboard flavours when cleaning URLs.
  Confine extension executables to relative paths, time them out after 15 seconds,
  omit secret preferences from their environment and use manual paste.
  Place UploadHUD on the active display. Keep the recorder zoom timer alive
  under menus. Defer radial/quick/switcher teardown off the click stack.

### Hidden-window follow-up

Installed locally in build 172, then rebuilt as signed development build 173;
not a customer release.
- Create launcher and notch windows only while needed; release Shelf, quick and
  radial panels, switcher thumbnails, Dock previews and other transient views
  when dismissed. Preserve Shelf contents and scratchpad text separately.
- Release expired HUDs and prevent an older fade from hiding a newer message
  or reopened menu-bar panel.
- Add development-only `--window-report` metadata diagnostics. Identify the
  remaining `TUINSWindow` as macOS text-input infrastructure, not an app canvas.


### Capture and resource review

Installed locally as signed development build 171; not published as a customer
release. See [validation and resource observations](docs/RELIABILITY.md#capture-resource-review--17-september-2026).

- Default captures to Pictures/Axio Polaris/year/month/day, named with time
  first and the window/app name. Choose 24-hour or 12-hour time with AM/PM;
  preserve customised workflows and save in the selected image format.
- Copy PNG directly and reuse PNG data in clipboard history, avoiding full-size
  TIFF round trips. Dismiss the launcher before capturing the desktop.
- Close the screenshot editor after a successful copy (configurable); pipeline
  captures continue automatic saving and other configured steps.
- Expand percent date tokens in save folders and file names. Folder templates
  create missing directories; automatic saves avoid filename collisions.
- Combine all displays using their macOS arrangement, with transparent gaps and
  a common pixel scale. Reject composites exceeding 256 MiB before allocation.
- Tear down capture overlays, editors, pins and after-capture panels on close;
  release hidden notch view trees and ignore late Task Manager samples.

### Added
- **Launcher**: a command whose title the query names outright ("task man" →
  Task Manager) now outranks computed rows such as "Add task: …"; an empty
  query heads the rows you have used "Recent" and the rest "Everything"; the
  ⌘K menu filters as you type; ⌘Y opens Quick Look for file results; the
  panel is resizable and remembers its size; the pointer only changes the
  selection when it actually moves, so arrow keys no longer fight a resting
  mouse; every screen can say why it is empty (Clipboard History does).
- **Settings**: every switch binds to the shared preferences, so a change made
  from the launcher, the notch or the menu bar panel shows in an open Settings
  window at once (and the 1.5 s poll is gone); the radial menu's slices and the
  Quick Panel's favourites are edited in Settings › Quick Panel & Dock (add,
  remove, drag to reorder) instead of a JSON file or only the ⌘K menu; the menu
  bar panel's Quick actions tiles are any launcher commands, chosen under
  Settings › Menu Bar Stats.
- **HUD styles**: a message that reports a failure shows a warning symbol and
  stays a little longer instead of a green tick; the HUD appears on the display
  under the pointer.
- **Task Manager**: the Energy column uses fixed bands (10 mW, 100 mW, 1 W,
  5 W) instead of a share of the busiest process, so an idle Mac reads as idle.
- **Notes editor**: an edit made to the same note in another app is noticed
  before autosave; a clean buffer reloads, a dirty one offers Reload or
  Overwrite, and closing a conflicted note keeps both versions.
- **Downloads**: Sort Now honours the readiness gate and reports files that
  are still arriving; the install notification finds a file the rules have
  since moved; the journal records inodes so undo never moves an unrelated
  file that took the same path.
- **Uploads**: chain uploads and re-uploads show progress and can be
  cancelled; SFTP links include the dated remote directory.
- **Settings search lands on the row**: a result opens its pane and tab,
  scrolls to the section and highlights it for a moment.
- **Text size**: the launcher, Settings, the menu bar panel, the Task
  Manager, the capture editor chrome, the AI selection bar and the notes
  editor follow System Settings › Accessibility › Display › Text Size
  (`Font.ui`). The notch island keeps fixed sizes; see
  [localisation and text size](docs/LOCALISATION.md).
- **Localisation groundwork**: the package declares its default
  localisation, ships `en.lproj/Localizable.strings`, and `build.sh` copies
  every `*.lproj` into the app, so a translation is one sibling folder. SwiftUI
  literals are keys already; strings built outside SwiftUI still need
  `String(localized:)` wrapping.
- **Extension preferences**: a third-party extension's `manifest.json` can
  declare `preferences` (text, secret, toggle, choice, number); Settings ›
  Extensions shows a form per extension and every script run receives the
  values as `POLARIS_PREF_<ID>` and `POLARIS_PREFS_JSON`. See
  [writing extensions](docs/EXTENSIONS.md).

### Changed
- Ending a process from the menu bar panel, the notch tab or a launcher row
  asks first when "Ask before ending a process" is on, like the window.
- Escape pressed in another app no longer unlocks and closes an island the
  user locked open; the lock button, menu and launcher command still do.
- Quit sits beside Settings in the menu bar panel as a plain, smaller control.
- The welcome tour opens before the licence pane on a first launch; the
  licence pane follows it when there is no trial or licence.
- Permission probes poll every 3 s only while Settings or the welcome window
  is open, otherwise every 30 s.
- Settings no longer scrolls its sidebar on first open, which clipped "My
  Setup" under the search field.
- Upload retries only pre-flight failures (no host, DNS, offline), never a
  timed-out POST that may already have created the remote object.

### Fixed
- A capture workflow no longer deletes the local file after an upload that
  failed, was skipped or produced no link; the chain says "Kept the file".
- Two concurrent Stop Recording calls ran the after-capture chain twice; a
  stream failure mid-recording left a stuck "Already recording".
- Window captures used a different flip height from the overlay on a display
  placed above the main one.
- The after-capture window's Save, Upload and Delete now update the history
  entry written before it opened.
- Temporary PNGs written for an unsaved upload are removed afterwards.
- Convert and compress no longer overwrite an existing output file.
- A forward clock jump that was later corrected locked a paid licence for
  good; a successful server validation now re-anchors the high-water mark.
- Account refresh signed the Mac out whenever the server's session expiry
  moved; only a subject mismatch signs out now.
- Task edits made while a sync write landed could be lost to a stale
  snapshot; the store serialises its writes and flushes on quit.
- The AI selection paste restored the previous clipboard on a fixed timer, so
  a slow app pasted the old clipboard over the selection; the paste is now
  confirmed first and a failed paste leaves the result on the clipboard.
- The Reminders mirror kept applying a run in flight after being switched off.
- The Shelf could trash or rename the user's original file when it had adopted
  it in place; such rows now refuse rename and confirm before trashing, and
  only rows whose file reached the Trash disappear.
- Login items were parsed by splitting on ", " and toggled with unescaped
  AppleScript; names and paths are read as a structured list and escaped.
- The native wallpaper engine reinstalled and re-exported the video on every
  rotation tick; baked Lock Screen scene renders ignored palette and speed.
- The Daily Brief stacked day-change and wake observers on every re-enable.
- Clipboard auto-clear could wipe a copy made during Polaris's own pasteboard
  use; the idle clock now refreshes on any change.
- An unreadable timers file silently stopped persisting new timers; it is set
  aside and reported. Read-only task, Pomodoro and note-pin stores say so once.
- QuickLook thumbnails for slow files were never retried in the Downloads
  screen.
- **Workspace layout proposals**: active-member-only layouts with per-workspace
  style and minimum sizes. Automatic application remains gated on recovery of
  identical-geometry windows across workspaces.
- **Internal workspace coordinator**: asynchronous switch polling, shared
  Stop/Restore, stale-completion guards and desktop lifecycle cancellation.
  VM scenarios compile; native acceptance and launcher exposure remain pending.
- **Internal workspace worker**: connects staged switching/move/follow to native
  visibility requests with cross-switch recovery records and topology guards.
  Launcher exposure is gated on VM testing. Fixture `--compile-only` validates
  harness compilation on the host without signing or launching apps.
- **Workspace transaction foundation**: checkpoint-first visibility changes,
  show-before-hide ordering, asynchronous readback and conservative rollback.
  Native workspace execution and VM acceptance are still pending.
- **Workspace state foundation**: staged switch and move/follow plans, named
  workspaces, per-workspace layouts and stale-plan rejection. Pure tests only;
  native workspace execution is not yet connected.
- **Visibility recovery foundation**: version-2 journals preserve original
  minimized state and recover validated minimized identities after process exit.
  Workspace commands remain disabled. Native window tests now require a macOS
  VM and skip the owner's physical desktop.
- **Workspace feasibility probe**: optional disposable-window diagnostic compares
  minimization with clamped edge/offscreen placement and verifies restoration.
  Logical workspace switching is not yet enabled.
- **Desktop recovery journal**: private, atomically replaced original-frame
  checkpoints survive a Polaris restart. Stop/restore validates live process and
  window identities; pending or damaged journals block new layouts. Native tests
  cover abrupt writer exit, cross-process restore and stale-process rejection.
- **Responsive desktop operations**: window discovery, placement and restoration
  run on a serial worker. Stop cancels pending work and waits for recovery;
  orderly quit also awaits restoration. Native fixture tests cover a stalled
  worker, UI responsiveness and cancellation of a pending automatic start.
- **Desktop tiling**: explicit single-display dwindle/master-and-stack placement,
  opt-in two-second automatic reconciliation, verified frame writes and session
  restoration. Manual window changes, Space changes and display geometry changes
  pause automatic tiling. Stop/restore and status remain available without licence
  access. Native disposable-window tests cover placement, automatic reconciliation,
  manual-move pause and restoration; general app/hardware acceptance remains open.
- **Desktop preview**: explicitly started, read-only Accessibility observation
  and dwindle/master-and-stack layout proposals in the launcher. No windows
  are moved and no workspace management is enabled. See
  [Desktop mode preview](docs/DESKTOP-MODE.md) for limitations and the roadmap.
- **Repeating tasks**: "every day", "every weekday", "every week", "every month"
  and "every friday" in task input, a Repeat action on each task, and completion
  that keeps a completed copy while the task moves to its next occurrence.
- **Reminders mirror** (opt-in, Settings › Productivity › Tasks): an "Axio
  Polaris" list in Reminders follows your tasks. Completing, reopening, adding or
  deleting a reminder there comes back; if many reminders vanish at once they are
  recreated instead of deleting those tasks.
- **Pomodoro focus hooks** (Settings › Productivity › Timers): run a chosen
  Shortcut as each focus phase starts and ends, and hide a Focus blocklist's apps
  during it.
- **Agent sessions in the notch**: Claude Code, Codex, Droid, Cursor, OpenCode,
  Pi and any tool using the bundled `polaris-agent` report working, blocked,
  waiting, done and error states. Claude Code, Codex and OpenCode permission
  prompts can be allowed or denied from the notch or a notification. Settings ›
  AI › Agents installs each integration beside other tools' hooks, with a
  backup. See [agent sessions](docs/AGENT-SESSIONS.md).
- **AI on the selection**: ⌃⌥A opens a prompt bar beside selected text in any app
  with Fix Grammar, Rewrite, Summarise, Explain, Translate, Ask and your own
  actions. Results replace the selection, go below it, are copied or open in the
  AI window. Every action is also a launcher command with its own optional
  hotkey, and an opt-in toolbar button appears beside selections.
- **Signature change detection**: Polaris records which permissions were granted
  under which code signature. When a differently signed build loses some, it
  opens Settings › Permissions with one reset for all of them.
- **Diagnostics** in Settings › About: signing identity, permission summary and a
  copyable report. `--permission-report` now includes the signature, lost
  permissions and helper status.
- `scripts/check-all.sh` runs every local check; `build.sh --verify` installs and
  checks the running app.

### Changed
- `build.sh` signs with Developer ID when the keychain holds it, refuses to install
  over a differently signed copy without `--allow-identity-change`, warns before
  installing uncommitted changes, and removes the dist copy after `--install`.

### Fixed
- Idle CPU while any player reported playing (a browser tab counts, through
  MediaRemote, while Spotify sits paused): the media pill's equaliser resized
  its capsules through `.frame(height:)` eighteen times a second, and every
  tick re-laid out the whole island hosting view, about 11 % of a core on
  0.2.6 build 152, and a `Canvas` still ran the island's hosting-view layout
  on every tick. The bars are now Core Animation layers with a repeating
  keyframe track from pure `EqualizerGeometry` in PolarisKit, which the render
  server plays: the display-link branch fell from 424 to 2 samples in a
  ten-second profile and the app idles at 0–2 % with a browser tab playing
  (build 159). The one-second Focus
  tick no longer asks LaunchServices about every running app unless a session
  is actually blocking something, and the fan curve remembers the helper's
  readiness for a minute and the HID sensor list for five instead of asking
  the daemons on every tick.
- The Task Manager's Network performance view crashed the app (three times
  between 2026-09-14 and 2026-09-16). Interface byte counters are 32-bit and
  wrap, and a closing VPN tunnel takes its bytes with it; the wrapping
  subtraction then reported 9e18 B/s, whose session total overflowed the
  integer conversion. A counter that goes backwards now reads as no traffic,
  and the session totals format without trapping.
- Polaris kept 8–9% CPU in the background after the Task Manager had been
  used. The floating panel hides when the app deactivates without closing, so
  its engine lease survived and every process on the machine was sampled every
  two seconds, with the hidden table rebuilt on each tick. The lease now
  follows the window's occlusion state, every secondary window (menu bar panel,
  Task Manager, AI chat, Scratchpad, Settings, onboarding) is torn down on
  close, only the Performance tab reads temperatures, fans, GPU and volumes,
  the sensor list is read once per tick instead of twice, and purgeable-space
  queries to the CacheDelete daemon are served for 30 s at a time.
  `--window-teardown-test` proves it on a development build.
- With the Task Manager open, Polaris used 7–10% CPU and hundreds of megabytes.
  The sampler now asks the kernel and the workspace for a process's path, name
  and bundle once per process instead of every tick, the table's heat-cell
  ceilings are computed once per snapshot rather than four times per render,
  and process icons are cached as 16-point bitmaps instead of handing every
  row a full application icon set. The per-app volume mixer no longer polls
  CoreAudio every three seconds; it listens for process-list and output-state
  changes and reconciles once per burst.
- Task sync uploads cleared fields as nulls. The server merges uploaded fields
  into the stored record, so an omitted field could not clear a stored value such
  as a reopened task's completion or a removed due date. Every task uploads once
  after updating.
- `check-app-launch.py` and `check-app-shortcuts.py` compile `PersonalSetup.swift`,
  which the bindings store has needed since personal setups were added.
- The ⌥Tab window switcher closes and switches again. Its borderless panel could
  not become key, so releasing ⌥, Return and Esc never reached it and the grid
  stayed on screen without focusing the chosen window. Clicking a window now
  switches to it, and releasing ⌥ before the grid appears switches to the
  previous window. `check-window-switcher.py` covers all three.

## 0.2.7 (129) — 2026-09-17

Last `/v1` key-only customer release, cut from published 0.2.6 (128) on
`release/0.2.7`. Reliability only; no Umbra sign-in.

- Failed upload + delete-file chains keep the local capture.
- Download undo checks inode and size before moving a file.
- Shelf confirms before trashing a file it adopted in place.
- Task Manager Network counters that go backwards no longer trap; sampling
  stops when the window is hidden.
- End task uses process birth time (helper protocol 3).
- A corrected clock jump no longer locks a trial or licence.

## 0.2.4 (104) — 2026-09-10

- Replace the paired-star app icon with the north-pointing compass mark.
- Publish matching website and real-app video branding.
- Signed, notarized update installed through Sparkle on the owner Mac; trial retained.

## 0.2.0–0.2.3 (100–103) — 2026-09-10

Customer distribution, Stripe licensing and signed update acceptance are recorded
in [the payment ledger](../../docs/product/payment-release-2026-09-10.md).
The development changes below were included in this release sequence.

## 0.2.0 development history

### Added
- **App shortcuts**: Settings → Shortcuts offers direct app selection, one-click
  recording and a key chooser, open/focus/hide behavior, durable bundle-identity
  resolution, and editable launch groups that open apps in order.
- **Shortcut conflict feedback**: checks existing Polaris bindings, enabled macOS
  shortcuts and exclusive global registration. Rejected assignments preserve
  existing bindings; runtime failures remain visible. App-local shortcuts and
  event-tap tools cannot be exhaustively detected. See [app shortcuts](docs/APP-SHORTCUTS.md).
- **Productivity suite**: timers and a stopwatch with a menu bar countdown,
  Pomodoro with daily stats, tasks with natural-language capture, a Daily
  Brief built from calendar events, reminders, tasks, timers and system state,
  markdown notes over any folder with a floating editor and quick capture.
- **Developer tools inline**: JSON, base64, URL encode and parse, UUID, hashes,
  timestamps, case conversion, lorem ipsum, counts, passwords, JWT decode,
  kill port, IPs, HTTP status codes, cron explanation, regex on the clipboard.
- **AI**: Ollama by default with a live model list (GLM 5.3 Flash cloud out of
  the box) or the Claude API with the key in the Keychain; a streaming chat
  window and clipboard commands (summarise, fix grammar, explain, translate,
  rewrite, commit message, explain error).
- **Notch island**: hover, click or swipe the camera notch to open ten tabs
  (Music, Timer, Calendar, Shelf, Notes, To-dos, Clipboard, Mirror, Shortcuts,
  Apps); live activities in the wings (now playing, timers, upcoming events
  with meeting join, battery, Bluetooth, shelf, update available, opt-in
  notification mirroring); volume, brightness and keyboard-backlight HUD
  replacement; themes, width, translucency, fine-tune, a non-notch handle,
  external-display targets, per-app and fullscreen hiding, menu-overlap
  avoidance; launcher commands, a status submenu and `axio-polaris://notch/…`.
- **Permissions pane** covering all nine permissions with live probes, a
  "switched on but ignored" detector with Reset & Ask Again, and the
  `--request-permission` and `--permission-report` diagnostics.
- **Sparkle update rehearsal** (`scripts/rehearse-update.sh`) over a signed
  loopback feed, with `UpdateFeedPolicy` guarding feed URLs.
- **Freeze Screen**: every display held still the instant the hotkey fires,
  frozen window picks, a loupe, and a Hotkeys tab with recommended shortcuts.
- **Screen capture, ShareX-class**: fifteen capture modes including scrolling,
  freehand, delayed, all displays and GIF; workflows with after-capture task
  chains, file-name patterns, image effects with presets, pin to screen, a
  searchable history; ShareX-compatible custom uploaders (`.sxcu`), S3, SFTP,
  Imgur and URL shorteners; an editor with twenty-two tools, unlimited undo,
  multi-format export, QR decode and OCR.
- **Downloads manager**: rules-based sorting with preview and undo, part-file
  detection, a Downloads screen with thumbnails and source sites, duplicate
  finder, and progress / completion pills in the notch.
- Settings panes: Productivity, AI, Notch; sub-tabs on every long pane with
  search deep links and a regrouped sidebar.
- Notch UX: several live activities at once in configurable wing slots, chip
  tabs, a music tab with a volume knob and record button, spring animations
  throughout, and system-wide Now Playing through a signed MediaRemote helper.

### Changed
- **Refresh Apps** makes the existing rescan command easier to find, reports the
  app count and scans off the UI thread; existing shortcuts keep working.
- **Release tooling naming (breaking)**: GitHub release variables and secrets
  now use `POLARIS_*` without old-prefix fallbacks. Release and rehearsal scripts
  default to Sparkle Keychain account `polaris`; notarization examples use
  `polaris-notary`. Provision the matching credentials or explicitly select an
  existing account/profile before packaging. Existing signing keys are not
  rotated or migrated by the scripts.
- **Naming cleanup**: current documentation and migration fixtures contain only
  Polaris names. Historical identifiers remain available in Git history; shared
  extraction fingerprints and the verified timer contract remain checked.
- **Polaris module names**: the Swift targets are `Polaris`, `PolarisKit`,
  `PolarisHelper` and `PolarisHelperShared`; built-in commands are `polaris.*`,
  the Info.plist build keys and the `POLARIS_*` environment variables follow.
  Script headers are `@polaris.*`, plugins receive `POLARIS_QUERY` and
  `POLARIS_EXTENSION_DIR`, and `axio-polaris://` is the only URL scheme. The
  pre-rename identity migration and every old-name alias were removed.

### Fixed
- Launcher discovery now includes nested user application folders such as
  Helium's Chromium Apps, without indexing helpers inside application bundles.
  Settings → General adds a searchable manual refresh control.
- Standard text-editing shortcuts (including Select All) are connected through
  the app's Edit menu, including Settings search fields.
- Hold-to-quit and hold-to-close now respect their separate Settings switches.
- Launch-at-login failures are shown beside the actual macOS registration state.
- The radial-menu configuration is created before editing; invalid user edits
  are preserved and the instructions match click/number-key activation.
- Hardened-runtime entitlements for camera, microphone and calendars; without
  them macOS refused access silently.
- Stale Accessibility and Input Monitoring records after reinstalls are now
  detected and reset from Settings.
- A hardening pass over the new code fixed 42 confirmed defects: a lock-button
  hang and idle CPU in the notch, two crashes, four data-loss paths in stores
  and notes, a regex hang, ranking hijacks, and a dozen UX issues. Details in
  docs/RELIABILITY.md.

### Known
- Notification quick reply in the notch cannot take keyboard focus while the
  island is only showing a pill.

## 0.1.0

First feature-complete local build: launcher, clipboard, window management,
system commands, media tools, screen capture, audio, wallpapers, Homebrew,
licensing with a 14-day trial, signed Sparkle updates. See docs/ROADMAP.md.
