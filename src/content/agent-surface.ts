import type { AgentSurfaceProps } from "@tessera/mocks";

/**
 * The desktop app, drawn rather than screenshotted, because it is in
 * development and has no released interface to photograph: four threads
 * across two projects, one of them holding a question the person has not
 * answered yet. Marked aria-hidden; every fact in it is stated in words
 * beside it.
 */
export const agentSurface: AgentSurfaceProps = {
  color: "var(--ts-product-agent)",
  program: "Axio",
  summary: "4 threads",
  railTitle: "Projects",
  projects: [
    { name: "parser", sessions: [{ label: "span table", accent: "var(--ts-product-agent)", state: "running", age: "4m" }, { label: "saved exit status", accent: "var(--ts-product-agent)", state: "waiting", age: "2m", active: true }] },
    { name: "axio-sh", sessions: [{ label: "installer wording", accent: "var(--ts-text-link)", state: "running", age: "11m" }, { label: "dependency audit", accent: "var(--ts-product-agent)", state: "idle", age: "1h" }] },
  ],
  crumbs: { items: ["parser"], current: "saved exit status" },
  diff: [
    { kind: "hunk", text: "@@ -3,3 +3,3 @@ impl Session" },
    { kind: "ctx", text: "   fn status(&self) -> Option<Exit> {" },
    { kind: "del", text: "-      self.child.try_wait().ok()" },
    { kind: "add", text: "+      self.exit.get()" },
    { kind: "ctx", text: "   }" },
    { kind: "ctx", text: "" },
    { kind: "hunk", text: "@@ -21,2 +21,5 @@ fn wait(&self)" },
    { kind: "ctx", text: "   let status = child.wait()?;" },
    { kind: "add", text: "+  // Saved once, read by status." },
    { kind: "add", text: "+  self.exit.set(status);" },
    { kind: "ctx", text: "   Ok(status)" },
  ],
  prompt: { title: "Edit src/session.rs?", row: "Yes   Accept all edits   No" },
  status: [{ tone: "ok", text: "2 running" }, { text: "1 idle" }, { tone: "warn", text: "1 needs you" }],
};
