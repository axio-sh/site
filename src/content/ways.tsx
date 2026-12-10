import { icons } from "@tessera/ui";
import { APP_VERSION } from "@/lib/products";
import type { ReactNode } from "react";

/**
 * The three ways into Axio, in the shape Tessera's FeatureGrid takes. The
 * kicker is what you type, or what the thing is called. The home page and the
 * agent's page both draw from here, so they cannot tell two stories.
 */
export const WAYS: { kicker: string; icon: ReactNode; title: ReactNode; body: ReactNode }[] = [
  {
    kicker: "axio -p",
    icon: <icons.ZapIcon />,
    title: <>One command.</>,
    body: (
      <>
        One answer, then it exits. The prompt comes from its arguments or
        from a pipe, so <code>{'git diff | axio -p "review this"'}</code>{" "}
        works in a script. With no one to ask, a call that needs permission
        is refused, with a note on how to allow it.
      </>
    ),
  },
  {
    kicker: "axio",
    icon: <icons.TerminalIcon />,
    title: <>A session in your terminal.</>,
    body: (
      <>
        Interactive, and printed into your terminal’s own scrollback, so it
        scrolls, selects and copies like any other output.{" "}
        <code>axio -c</code>{" "}continues the last session in a folder and{" "}
        <code>axio -r</code>{" "}picks one.
      </>
    ),
  },
  {
    kicker: "Axio.app · in development",
    icon: <icons.MonitorIcon />,
    title: <>A desktop app.</>,
    body: (
      <>
        Many threads at once across your projects, with the ones that need
        you standing out: a question waiting, a failed turn, a finished one.
        It drives the same agent. Version {APP_VERSION} is out for macOS.
      </>
    ),
  },
];
