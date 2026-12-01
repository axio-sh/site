# Axio Deck

Current source changes and verification gates: [September 5 change set](docs/change-set-2026-09-05.md).

An opinionated control surface for a Windows 11 workstation, and part of the
Axio family alongside [axio-windows-rice](https://github.com/umbra-me/axio-windows-rice).

Axio Deck **draws its own status bar** on every monitor and **owns its own
global keybinds**. It is not a configurator for someone else's bar. Alongside
that it ships four working pillars — a debloat catalog with snapshot recovery for settings and manual recovery for app removal, a drives section covering disk health,
quarantined cleanup and reference-repo updates, a tiling section that drives
komorebi, and a packages section covering seven package managers, curated
bundles and live search — plus a scaffold for theming.

## Not a Linux port

Hyprland, Wayland, Waybar and sway are Linux-only and always will be. The
Windows counterparts are real, and they are what this targets:

| Concept | On Windows |
|---|---|
| Tiling window manager | komorebi today; GlazeWM is a visible, unwired target |
| Status bar | **Axio Deck draws it** |
| Keybind daemon | **Axio Deck owns it** |
| Package manager | winget, Scoop |
| Theming | accent, wallpaper, Terminal, editor themes |

## The bar

One borderless, always-on-top window per monitor, registered with the shell via
`SHAppBarMessage` so the strip comes out of the desktop work area and maximized
windows stop underneath it instead of covering it. That registration is the
difference between a window that looks like a bar and one that is one.

Verified on a three-monitor setup including a portrait panel at a negative
origin: 34px reserved per monitor, each bar flush to its monitor's top.

Everything the bar shows is measured. CPU reads `--` until two samples exist
rather than printing a confident zero, and values cross into amber at 70% and
rose at 90% — a bar that renders 96% exactly like 4% is displaying a number, not
reporting status.

Section 4 composes it: which modules, in which of the three slots, and how each
one reads. Two styles — **Plain**, values running as text along one strip, and
**Pills**, where there is no strip at all and each module floats over the
desktop in its own capsule. Changes reach every monitor as you make them, with
nothing to apply.

A monitor's bar gets out of the way while something is full screen on it, and
comes back when that ends — per monitor, so a video on one screen leaves the
other bars alone.

The mark at the left opens a menu: pinned applications, the eight sections, the
machine's controls, and power. Launchers wear their **own icons**, pulled from
the executable the way Explorer draws them. Lock and sleep act immediately;
restart and shut down ask a second time, and neither forces anything closed.

**Clean** quarantines temp files, purges the batches old enough to delete, and
can flush DNS or restart a wedged Explorer — then tells you what it did. It does
**not** free memory: every booster on Windows calls `EmptyWorkingSet`, which
pushes a process's pages to disk so the free figure rises while the program gets
slower faulting them back in. That is a placebo, and this app does not ship one.
The reasoning, and what the two *real* memory operations would cost, is in
[docs/drives.md](docs/drives.md).

## The keybinds

A `WH_KEYBOARD_LL` hook, because `RegisterHotKey` cannot take `Super+<key>` off
the shell.

**Every chord is configurable** in the Keys section — key, modifiers and action,
saved and swapped live. These are what ships:

| Combo | Action |
|---|---|
| `Super+S` | Open the dashboard |
| `Super+Space` | Open the mark's menu |
| `Super+Q` | Close the focused window |
| `Super+Alt+B` | Toggle the bar |
| `Super+Left` / `Super+Right` | Previous / next workspace, or virtual desktop without komorebi |
| `Super+1` .. `Super+9` | Focus that komorebi workspace, on the monitor the pointer is over |
| `Super`+drag | Move a window from anywhere inside it |
| `Super`+right-drag | Resize it from the corner you grabbed nearest |

Everything is `Super` plus something, because anything else belongs to the
application with focus. A `launch` binding names a **launcher**, not a path, so
changing which terminal a chord opens is editing one launcher rather than
hunting through the keybind list.

The last three rows are not editable, and cannot be. `Super+1..9` is claimed
only while komorebi is running — nine keys whose ownership changes with a
process, which a table entry cannot express. Without it they fall through to the
shell and launch pinned taskbar apps exactly as they always did; a key that does
nothing is worse than one that behaves normally. The drag chords are mouse
gestures.

`Super`+drag moves a window; it never decides where windows *go*. komorebi sees
the move land and re-tiles in response, which is how dragging one tiled window
onto another swaps them — and it is the only thing that works with komorebi
stopped.

## The dashboard

Eight **sections**, switched with `Alt+1..8`. They are not workspaces:
workspaces belong to komorebi and live on `Super+1..9`. Mica backdrop with glass
panes over it.

| # | Section | State |
|---|---|---|
| 1 | Overview | Live |
| 2 | Packages | Live — seven package managers, curated bundles, per-manager browse and live search |
| 3 | Tiling | Live — drives komorebi: workspaces, borders, gaps, rules |
| 4 | Bar | Live — composes the bar this app draws |
| 5 | Theme | Scaffold |
| 6 | System | Live — the debloat catalog |
| 7 | Drives | Live — disk health, quarantined cleanup, reference clones |
| 8 | Keys | Live — the chords this app takes off the shell |

Every scaffold opens with a banner saying it is not wired up and naming what
would make it real. A mock that reads as shipped is worse than no mock.

The dashboard uses one worklist grammar throughout. A 3px state edge makes
machine state scannable without repeating a status pill on every row: mint is
healthy or configured, ink is open, amber needs attention, rose is dangerous,
and iris is the current selection. System supplies the reference worklist and a
permanent Inspector; Overview, Drives, Tiling, Bar and Keys use the same state
language for their own data. Theme deliberately uses the scaffold state even
while its illustrative controls remain explorable.

Overview, System and the app-wide drift banner all derive their counts from the
same audit predicate in `src/audit.ts`, so one machine cannot report two drift
counts in adjacent surfaces.

## Starting with Windows

Off by default. Turned on, Axio Deck registers itself in `HKCU\...\Run` and comes
back at login hidden to the tray: the bar is up, the chords are live and the
drift monitor is running before you have opened anything. It can bring komorebi
with it, and put komorebi back if it stops unexpectedly.

The entry is an ordinary `Run` value, so it runs as you and unelevated, and it
shows up in the System section's own Startup list like any other login item -
the app does not hide its own machine changes from the list built to show them.
The registry is the only record of whether it is on; there is no setting file
claiming otherwise for Task Manager to contradict.

## The undo model

Revert is **snapshot-first**:

1. Before the first change to an item, the exact current state is recorded —
   including the case where a registry value did not exist at all.
2. Revert replays that recording. An absent value is *deleted*, not set to zero.
3. With no snapshot, it falls back to a declared inverse and **says so in the
   result**, because that is a guess rather than a restore.

The snapshot is written once and never overwritten, so applying twice cannot
record the already-modified state as the original.

State lives in `%LOCALAPPDATA%\AxioDeck\state.json` with a plain-text audit log
beside it.

## What it deliberately will not do

Edge, Defender, the Windows Update stack and WinSxS are not in the catalog, and
`guard.rs` refuses a protected list of services and packages at apply time:

- Removing Edge breaks WebView2-dependent apps, including Outlook for Windows
  and Teams. Servicing reinstalls it anyway.
- Disabling Defender is what Tamper Protection exists to prevent.
- `UsoSvc`, `DoSvc` and `WaaSMedicSvc` are the update stack, and `WaaSMedicSvc`
  exists to repair a tampered one. Killing them stops the machine patching.
- `SharedAccess` carries WSL2's NAT networking.
- The `HEVC`/`AV1`/`VP9`/`WebP`/`HEIF`/`RAW` packages are codecs, not bloat.

## Privileged changes

**Prompt each time (default).** A short-lived elevated helper runs one batch and
exits. One prompt per batch. The dashboard never elevates, so its browser engine
never runs as admin either.

**Background service (opt-in).** No prompt, but a system process making
privileged changes for an unelevated caller is a standing escalation surface.
Low and Medium risk only, and `force` cannot lift that cap. See
[docs/privilege.md](docs/privilege.md) for the threat model, including why the
pipe cannot simply be ACL'd to Administrators.

## Running it

```bash
pnpm install
pnpm app          # dev: Vite + the app
pnpm app:build    # installer (NSIS)
pnpm app:exe      # standalone release exe
pnpm build        # TypeScript check + production frontend bundle
cd src-tauri && cargo test
cd src-tauri && cargo clippy
```

Requires Rust (MSVC toolchain), Node, and the WebView2 runtime that ships with
Windows 11.

A plain `cargo build --release` is **not** enough: Tauri decides
dev-vs-production from the `custom-protocol` feature rather than the cargo
profile. Use the scripts above.

## Documentation

- [docs/shell.md](docs/shell.md) — the bar and the keybinds, including the
  appbar placement race
- [docs/tiling.md](docs/tiling.md) — komorebi, and the line between the app and
  the window manager
- [docs/drives.md](docs/drives.md) — quarantined cleanup, NVMe health, the repo
  sweep
- [docs/packages.md](docs/packages.md) — the seven-manager seam, the elevated
  package route, and the uninstall refusal list
- [docs/design.md](docs/design.md) — design system and its rules
- [docs/privilege.md](docs/privilege.md) — how privileged changes happen
- [docs/build-traps.md](docs/build-traps.md) — four things that compile clean and
  fail later
- [plans/bar-roadmap.md](plans/bar-roadmap.md) — the 50 planned bar additions,
  what is built, and the two blocked on a security decision
- [docs/verification.md](docs/verification.md) — what is tested and what needs a
  human
- [plans/handoff.md](plans/handoff.md) — current repository state, exact checks,
  limitations and next work
- [docs/superpowers/specs/2026-08-11-ui-restyle-design.md](docs/superpowers/specs/2026-08-11-ui-restyle-design.md)
  — the completed section-by-section restyle record
- `AGENTS.md` — architecture and the non-obvious constraints

Frontend lint and standalone typecheck commands: [September 5 verification](docs/receipts/2026-09/lint-verification-2026-09-05.md).
