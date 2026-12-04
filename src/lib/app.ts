// A relative path: the tests load this file without the bundler's aliases.
import * as record from "../content/app-shots.json";

// The desktop app, as the site shows it. The pictures are of the app itself,
// taken from its demo by scripts/app-shots.mjs: a test agent plays a written
// session on a throwaway project, so no model is called and nothing of
// anyone's is in them. src/content/app-shots.json records the commit.

export interface AppShot {
  src: string;
  width: number;
  height: number;
  /** What the picture shows, for someone who cannot see it. */
  alt: string;
  caption: string;
}

const shot = (name: keyof typeof record.files, alt: string, caption: string): AppShot => ({
  src: `/app/${name}`,
  width: record.files[name].width,
  height: record.files[name].height,
  alt,
  caption,
});

export const APP_SHOTS = {
  question: shot(
    "question.webp",
    "The Axio app with a thread waiting on a question. The agent asks permission to edit src/fetch.js and shows the change as a diff, with Allow and Reject beside it. A list on the left names the threads that need an answer.",
    "A question waiting for you: the agent wants to edit a file, and shows the change before it makes it.",
  ),
  thread: shot(
    "thread.webp",
    "The Axio app with a finished thread. The transcript lists the files each turn changed, with Review, Undo and Commit under them. A panel on the right shows what the thread has cost, what is in the agent's context, and Git with two files picked to commit.",
    "A finished thread: what each turn changed, with a way to review it, undo it or commit it.",
  ),
};

/** The day of the commit the pictures were taken from. */
export const APP_SHOTS_TAKEN = record.committed;

/** What the app does, said once for every page that says it. */
/** What the app does, each point with the name of the Tessera icon beside it. */
export const APP_POINTS = [
  { icon: "Layers", text: "Threads side by side, each in its project’s folder or a Git worktree of its own, with the ones that need you standing out." },
  { icon: "Diff", text: "Approvals show the change or the command they are about. Each turn leaves a checkpoint of the files, with a diff and a way back." },
  { icon: "Terminal", text: "A terminal beside each thread, and a Git panel that commits the files you pick, pushes and opens a pull request with your own GitHub command-line tool." },
  { icon: "Bot", text: "Each thread runs the agent you pick: Axio, or Claude Code, Codex or OpenCode through the Agent Client Protocol." },
  { icon: "Lock", text: "Everything stays on your machine: one local database, and a server that listens on loopback only." },
] as const;
