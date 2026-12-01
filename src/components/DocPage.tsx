import { Markdown } from "@tessera/marketing";
import { LegalDocument } from "@tessera/patterns";
import type { ReactNode } from "react";
import { DOC_PAGES, DOCS_VERSION, RELEASES, docContents, docHref, docSource } from "@/lib/docs";

// A link the README wrote, already resolved by docSource: one on this site
// stays a plain anchor, one that leaves it says so to the browser.
export function docLink(href: string, children: ReactNode) {
  return href.startsWith("/") || href.startsWith("#") ? (
    <a href={href}>{children}</a>
  ) : (
    <a href={href} rel="noopener">
      {children}
    </a>
  );
}

/**
 * One page of the docs: the README's own words for its sections, in the
 * frame the site's other reference pages use. The first page also lists the
 * rest.
 */
export default function DocPage({ slug }: { slug: string }) {
  const index = DOC_PAGES.findIndex((page) => page.slug === slug);
  const page = DOC_PAGES[index];
  const previous = DOC_PAGES[index - 1];
  const next = DOC_PAGES[index + 1];
  const first = slug === "";
  return (
    <div className="ts-container" data-width="narrow">
      <LegalDocument
        title={first ? "Axio documentation" : page.title}
        summary={
          first ? (
            <>
              For axio {DOCS_VERSION}. These pages are the README that
              release was tagged with, a section to a page.
            </>
          ) : (
            page.summary
          )
        }
        updated={RELEASES[0].shown}
        back={first ? undefined : { label: "Docs", href: "/docs" }}
        contents={first ? DOC_PAGES.slice(1).map((p) => ({ id: p.slug, label: p.title })) : docContents(slug)}
        contentsHref={first ? docHref : undefined}
      >
        <Markdown source={docSource(slug)} renderLink={docLink} />
        <hr />
        <p>
          {previous ? (
            <>
              Previous: <a href={docHref(previous.slug)}>{previous.title}</a>
            </>
          ) : null}
          {previous && next ? " · " : null}
          {next ? (
            <>
              Next: <a href={docHref(next.slug)}>{next.title}</a>
            </>
          ) : null}
        </p>
      </LegalDocument>
    </div>
  );
}
