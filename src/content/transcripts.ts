// Every string here is one axio prints. They were taken from real sessions of
// axio 0.8.0 in its default permission mode, run against a stand-in model:
// the question is built in the agent's src/permissions.rs, the answers in
// src/agent.rs, the hint in src/ui.rs. tests/approval pins them. The picker
// also draws an empty filter row under the question, which is left out.

/** A command that needs permission, stopped at the question. */
export const ASK = {
  prompt: "run the tests",
  question: "Run `cargo test`?",
  hint: "↑↓ move · Enter choose · Esc means no",
  options: [
    "Yes",
    "Yes, and don't ask again for Bash(cargo test:*) in this project",
    "Yes, for the rest of this session",
    "No",
  ],
};

/**
 * A whole turn: a read, an edit shown as the numbered diff it would make and
 * then asked about, and the reply. The question names the file from the
 * working directory. `order` is the order the agent prints them in, which the
 * page follows.
 */
export const TURN = {
  model: "configured model",
  prompt: "make status read the saved exit",
  read: { tool: "Read", path: "src/session.rs", result: "read 6 lines" },
  order: ["read", "edit", "ask", "reply"],
  question: "Edit src/session.rs?",
  answer: "Yes",
  edit: { tool: "Edit", path: "src/session.rs" },
  diff: [
    { kind: "ctx", text: "3       pub fn status(&self) -> Option<Exit> {" },
    { kind: "del", text: "4 -         self.child.try_wait().ok()" },
    { kind: "add", text: "4 +         self.exit.get()" },
    { kind: "ctx", text: "5       }" },
  ] as { kind: "ctx" | "del" | "add"; text: string }[],
  reply: "Done. `status` now reads the exit the waiter saved.",
  footer: "configured model · 4% context",
};
