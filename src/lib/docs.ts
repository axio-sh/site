// The docs pages and the changelog, drawn from copies of the agent's README
// and CHANGELOG as a release tagged them (scripts/sync-docs.mjs). Tessera's
// product-docs pattern does the work: it splits the README into pages, makes
// its links work from a site, reads the releases and writes the feed. This
// file says which section goes on which page and where a link leads from
// this site. The site's content rule holds by construction: the pages say
// what that release's own documents say.
//
// Imports nothing from the site, so the tests can load it on its own.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { longDate, parseChangelog, productDocs, releaseFeed, type ProductDocsPageSpec } from "@tessera/patterns/product-docs/content";

const root = join(process.cwd(), "content", "axio");
const read = (name: string) => readFileSync(join(root, name), "utf8");
const record = JSON.parse(read("source.json")) as { source: string; ref: string };

/** The agent's repository, and the tag the copies were taken at. */
export const DOCS_REPO = record.source;
export const DOCS_REF = record.ref;
export const DOCS_VERSION = record.ref.replace(/^v/, "");

// Which README section goes on which page. tests/docs.test.mjs fails when the
// README gains a section that is not placed here.
export const DOC_PAGES: ProductDocsPageSpec[] = [
  { slug: "", title: "Getting started", summary: "Install axio and run it for the first time.", sections: [] },
  { slug: "what-it-does", title: "What it does", summary: "The four tools, the model providers, sign-in, context files, sessions and compaction.", sections: ["What it does"] },
  { slug: "profiles", title: "Profiles and modules", summary: "The three built-in profiles, the modules each one adds, and how to write your own.", sections: ["Profiles and modules"] },
  { slug: "permissions", title: "Permissions", summary: "What axio asks before it does, the four permission modes, and allow and deny rules.", sections: ["Permissions"] },
  { slug: "sub-agents", title: "Sub-agents", summary: "How the Agent tool hands work to separate small processes, and how to write a role.", sections: ["Sub-agents"] },
  { slug: "settings", title: "Settings and trust", summary: "The settings file, fast mode, effort, and when a project's own configuration loads.", sections: ["Settings and trust"] },
  { slug: "hooks-and-plugins", title: "Hooks and plugins", summary: "Hook events, the plugin layout, and using what other harnesses already have.", sections: ["Hooks and plugins", "Using what other harnesses already have"] },
  { slug: "skills-and-commands", title: "Skills and commands", summary: "Skill files the model reads when a task matches, and your own slash commands.", sections: ["Skills and commands"] },
  { slug: "mcp", title: "MCP servers", summary: "Local and remote MCP servers, sign-in, and how their tools are loaded when needed.", sections: ["MCP servers"] },
  { slug: "keys", title: "Keys and commands", summary: "Every key and slash command in the terminal session.", sections: ["Keys"] },
  { slug: "editors", title: "Editors and clients (ACP)", summary: "Running axio as the agent of an editor or another client over the Agent Client Protocol.", sections: ["Editors and Axio Atrium (ACP)"] },
  { slug: "security", title: "Security and privacy", summary: "What leaves your machine, what stays on it, what can run, and what axio leaves out.", sections: ["Security and privacy", "What it leaves out"] },
  { slug: "dependencies", title: "Dependencies and licence", summary: "The three crates axio is built on, and the licence it ships under.", sections: ["Dependencies", "Licence"] },
];

/** The agent's documentation: its pages, their Markdown and where its links lead. */
export const DOCS = productDocs({
  source: read("README.md"),
  pages: DOC_PAGES,
  base: "/docs",
  routes: { "CHANGELOG.md": "/changelog" },
  // Any other file the README links is in the repository, at the tag.
  fileHref: (path) => `${DOCS_REPO}/blob/${DOCS_REF}/${path}`,
});

/** Every release in the copied changelog, newest first, pull requests linked. */
export const RELEASES = parseChangelog(read("CHANGELOG.md"), {
  pullRequestHref: (number) => `${DOCS_REPO}/pull/${number}`,
});

/** The date the documented release was made, as the site writes dates. */
export const DOCS_UPDATED = RELEASES[0]?.date ? longDate(RELEASES[0].date) : undefined;

/** The releases as an Atom feed, for a reader that follows them. */
export const feed = (site: string) =>
  releaseFeed({ title: "Axio releases", product: "axio", page: `${site}/changelog`, author: "Umbra", releases: RELEASES });
