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
import {
  longDate,
  parseChangelog,
  productDocs,
  releaseFeed,
  type ChangelogOptions,
  type ProductDocsPageSpec,
  type Release,
} from "@tessera/patterns/product-docs/content";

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
  { slug: "scripts", title: "In scripts", summary: "The answer as JSON for a script, one object or a line for each step, and a workflow that reviews a pull request.", sections: ["In scripts"] },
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
  { slug: "dependencies", title: "Dependencies and licence", summary: "The three crates axio is built on, where to read how to contribute, and the licence it ships under.", sections: ["Dependencies", "Contributing", "Licence"] },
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

/** Every docs page as the list beside each one: the first page by its
 * title here, and the page being read marked. */
export function docsNav(slug: string): { title: string; href: string; current: boolean }[] {
  return DOC_PAGES.map((page) => ({
    title: page.title,
    href: DOCS.href(page.slug),
    current: page.slug === slug,
  }));
}

/** Every release in the copied changelog, newest first, pull requests linked. */
export const RELEASES = parseChangelog(read("CHANGELOG.md"), {
  pullRequestHref: (number) => `${DOCS_REPO}/pull/${number}`,
});

/** The date the documented release was made, as the site writes dates. */
export const DOCS_UPDATED = RELEASES[0]?.date ? longDate(RELEASES[0].date) : undefined;

/** The releases as an Atom feed, for a reader that follows them. */
export const feed = (site: string) =>
  releaseFeed({ title: "Axio releases", product: "axio", page: `${site}/changelog`, author: "Umbra", releases: RELEASES });

// ---- The rest of the family --------------------------------------------
//
// Each other product has one page of docs, its README kept whole, and release
// notes where its repository keeps a changelog with a release in it. The
// copies live in content/<product>/ beside a record of the commit they came
// from (scripts/sync-docs.mjs). Their words are the product's own, unchanged.

export type FamilyId = "capture" | "analyst" | "local" | "polaris" | "deck";

/** Repositories a visitor cannot open. A link to one leads nowhere, so it is written as its words. */
export const PRIVATE_REPO = /^https:\/\/github\.com\/umbra-me\/axio-(desktop|atrium|deck|polaris|windows-rice)\b/;

// Polaris heads a release with its version and build number, some with a
// date after a dash, and keeps two headings that are history. All of them
// are on the page, named as its changelog names them.
const polarisHeading: ChangelogOptions["heading"] = (text) => {
  if (/^unreleased$/i.test(text)) return null;
  const date = / — (\d{4}-\d{2}-\d{2})$/.exec(text)?.[1];
  const version = text.replace(/ — \d{4}-\d{2}-\d{2}$/, "").replace(/ \(.*\)$/, "").replace(/\s+/g, "-");
  return { version, label: text, ...(date ? { date } : {}) };
};

const FAMILY: Record<FamilyId, { open: boolean; heading?: ChangelogOptions["heading"] }> = {
  capture: { open: true },
  analyst: { open: true },
  local: { open: true },
  polaris: { open: false, heading: polarisHeading },
  deck: { open: false },
};

/**
 * Makes the links in a product's own words work from this site: a file in
 * its repository leads there when a visitor can open it, and a link with
 * nowhere to lead is written as its words. Fenced examples stay as written.
 */
function settle(source: string, fileHref?: (path: string) => string): string {
  let fenced = false;
  return source
    .split("\n")
    .map((line) => {
      if (/^\s*```/.test(line)) {
        fenced = !fenced;
        return line;
      }
      if (fenced) return line;
      return line.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label: string, href: string) => {
        if (PRIVATE_REPO.test(href)) return label;
        if (/^(https?:|mailto:|\/|#)/.test(href)) return whole;
        return fileHref ? `[${label}](${fileHref(href.replace(/^(\.\.?\/)+/, ""))})` : label;
      });
    })
    .join("\n");
}

export interface FamilyDocs {
  /** The product's repository, and the tag or commit the copies were taken at. */
  repo: string;
  ref: string;
  /** Whether a visitor can open the repository. */
  open: boolean;
  /** The day of that commit, as the site writes dates. */
  updated: string;
  /** The README as one page of Markdown, and its sections. */
  page: string;
  contents: { id: string; label: string }[];
  /** The releases its changelog holds; none when it keeps no changelog or has released nothing. */
  releases: Release[];
  /** The releases as a feed, when the newest has a date for a reader to place it by. */
  feed?: (site: string, product: string) => string;
}

function familyDocs(id: FamilyId): FamilyDocs {
  const at = join(process.cwd(), "content", id);
  const text = (name: string) => readFileSync(join(at, name), "utf8");
  const from = JSON.parse(text("source.json")) as { source: string; ref: string; committed: string; files: Record<string, unknown> };
  const { open, heading } = FAMILY[id];
  const kept = "CHANGELOG.md" in from.files;
  const fileHref = open ? (path: string) => `${from.source}/blob/${from.ref}/${path}` : undefined;
  const docs = productDocs({
    source: text("README.md"),
    base: `/products/${id}/docs`,
    routes: kept ? { "CHANGELOG.md": `/products/${id}/changelog` } : {},
    fileHref,
  });
  const releases = kept
    ? parseChangelog(text("CHANGELOG.md"), {
        heading,
        pullRequestHref: open ? (number) => `${from.source}/pull/${number}` : undefined,
      }).map((release) => ({ ...release, source: settle(release.source, fileHref) }))
    : [];
  return {
    repo: from.source,
    ref: from.ref,
    open,
    updated: longDate(from.committed),
    page: settle(docs.source("")),
    contents: docs.contents(""),
    releases,
    feed: releases[0]?.date
      ? (site, product) => releaseFeed({ title: `${product} releases`, product, page: `${site}/products/${id}/changelog`, author: "Umbra", releases })
      : undefined,
  };
}

export const FAMILY_DOCS: Record<FamilyId, FamilyDocs> = {
  capture: familyDocs("capture"),
  analyst: familyDocs("analyst"),
  local: familyDocs("local"),
  polaris: familyDocs("polaris"),
  deck: familyDocs("deck"),
};
