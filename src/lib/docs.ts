// The docs pages and the changelog, drawn from copies of the agent's README
// and CHANGELOG as a release tagged them (scripts/sync-docs.mjs). The site's
// content rule holds by construction: these pages say what that release's
// own documents say. Read once at build time; every page here is static.
//
// Imports nothing from the site, so the tests can load it on its own.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "content", "axio");
const read = (name: string) => readFileSync(join(root, name), "utf8");
const record = JSON.parse(read("source.json")) as { source: string; ref: string };

/** The agent's repository, and the tag the copies were taken at. */
export const DOCS_REPO = record.source;
export const DOCS_REF = record.ref;
export const DOCS_VERSION = record.ref.replace(/^v/, "");

export interface DocPage {
  /** The address under /docs; empty for the first page. */
  slug: string;
  title: string;
  /** One sentence on what the page covers. */
  summary: string;
  /** The README's `##` headings this page holds; none means its opening. */
  sections: string[];
}

// Which README section goes on which page. tests/docs.test.mjs fails when the
// README gains a section that is not placed here.
export const DOC_PAGES: DocPage[] = [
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

export const docHref = (slug: string) => (slug ? `/docs/${slug}` : "/docs");

/** A heading's anchor, as the Markdown renderer makes it. */
const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

/** Applies `change` to the lines outside fenced code, which stay as written. */
function outsideFences(source: string, change: (line: string) => string): string {
  let fenced = false;
  return source
    .split("\n")
    .map((line) => {
      if (/^\s*```/.test(line)) {
        fenced = !fenced;
        return line;
      }
      return fenced ? line : change(line);
    })
    .join("\n");
}

/** The README's opening, and the body under each of its `##` headings. */
function sectionsOf(source: string): { intro: string; bodies: Map<string, string> } {
  const bodies = new Map<string, string[]>();
  const intro: string[] = [];
  let current = intro;
  let fenced = false;
  for (const line of source.split("\n")) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const heading = fenced ? null : /^## (.+)$/.exec(line);
    if (heading) {
      current = [];
      bodies.set(heading[1], current);
      continue;
    }
    current.push(line);
  }
  return {
    // The title line is the page's own heading.
    intro: intro.join("\n").replace(/^# .*\n/, ""),
    bodies: new Map([...bodies].map(([heading, lines]) => [heading, lines.join("\n")])),
  };
}

const { intro: README_INTRO, bodies: README_SECTIONS } = sectionsOf(read("README.md"));

/**
 * Where a link written in the README leads from this site: another docs
 * page for an anchor, the changelog page, or the file in the repository at
 * the tag the copy was taken at.
 */
export function resolveLink(href: string): string {
  if (/^https?:/.test(href)) return href;
  if (href.startsWith("#")) {
    const id = href.slice(1);
    const page = DOC_PAGES.find((p) => p.sections.some((s) => anchor(s) === id));
    if (!page) return "/docs";
    return page.sections.length > 1 ? `${docHref(page.slug)}#${id}` : docHref(page.slug);
  }
  if (href === "CHANGELOG.md") return "/changelog";
  return `${DOCS_REPO}/blob/${DOCS_REF}/${href}`;
}

const withLinks = (source: string) =>
  outsideFences(source, (line) => line.replace(/\]\(([^)\s]+)\)/g, (_, href: string) => `](${resolveLink(href)})`));

/** A docs page as Markdown, its links already leading where they should. */
export function docSource(slug: string): string {
  const page = DOC_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`no docs page ${slug}`);
  const body = (heading: string) => {
    const text = README_SECTIONS.get(heading);
    if (text === undefined) throw new Error(`the README has no section "${heading}"`);
    return text.trim();
  };
  const source =
    page.sections.length === 0
      ? README_INTRO
      : page.sections.length === 1
        ? // The page's title carries a lone section's heading.
          body(page.sections[0])
        : page.sections.map((heading) => `## ${heading}\n\n${body(heading)}`).join("\n\n");
  return withLinks(source.trim());
}

/** The sections of a page that holds several, for its contents box. */
export function docContents(slug: string): { id: string; label: string }[] {
  const page = DOC_PAGES.find((p) => p.slug === slug);
  return page && page.sections.length > 1 ? page.sections.map((s) => ({ id: anchor(s), label: s })) : [];
}

export interface Release {
  version: string;
  /** ISO date, as the changelog writes it. */
  date: string;
  /** The date as the site writes dates: 29 November 2026. */
  shown: string;
  /** The release's notes as Markdown, pull request numbers linked. */
  source: string;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const shownDate = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

function releasesOf(source: string): Release[] {
  const releases: Release[] = [];
  let open: { version: string; date: string; lines: string[] } | null = null;
  const close = () => {
    if (!open) return;
    const notes = outsideFences(open.lines.join("\n").trim(), (line) =>
      line.replace(/(?<![[\w/])#(\d+)\b/g, (_, n: string) => `[#${n}](${DOCS_REPO}/pull/${n})`),
    );
    releases.push({ version: open.version, date: open.date, shown: shownDate(open.date), source: notes });
    open = null;
  };
  for (const line of source.split("\n")) {
    if (line.startsWith("## ")) {
      close();
      const release = /^## \[(\d+\.\d+\.\d+[^\]]*)\] - (\d{4}-\d{2}-\d{2})$/.exec(line);
      // "Unreleased" and anything else that is not a release is left out.
      if (release) open = { version: release[1], date: release[2], lines: [] };
      continue;
    }
    open?.lines.push(line);
  }
  close();
  return releases;
}

/** Every release in the copied changelog, newest first. */
export const RELEASES: Release[] = releasesOf(read("CHANGELOG.md"));

const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The releases as an Atom feed, for a reader that follows them. */
export function feed(site: string): string {
  const page = `${site}/changelog`;
  const entries = RELEASES.map(
    (release) => `<entry>
<title>axio ${xml(release.version)}</title>
<id>${page}#v${xml(release.version)}</id>
<link href="${page}#v${xml(release.version)}"/>
<updated>${release.date}T00:00:00Z</updated>
<content type="text">${xml(release.source)}</content>
</entry>`,
  );
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>Axio releases</title>
<id>${page}</id>
<link href="${page}"/>
<link rel="self" href="${page}/feed.xml"/>
<updated>${RELEASES[0].date}T00:00:00Z</updated>
<author><name>Umbra</name></author>
${entries.join("\n")}
</feed>
`;
}
