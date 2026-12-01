import { ProductDocsPage } from "@tessera/patterns/product-docs";
import { DOCS, DOCS_UPDATED, DOCS_VERSION, DOC_PAGES } from "@/lib/docs";

/**
 * One page of the docs: the README's own words for its sections, in
 * Tessera's document frame. The first page also lists the rest.
 */
export default function DocPage({ slug }: { slug: string }) {
  const page = DOC_PAGES.find((p) => p.slug === slug)!;
  const first = slug === "";
  return (
    <div className="ts-container" data-width="narrow">
      <ProductDocsPage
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
        updated={DOCS_UPDATED}
        back={first ? undefined : { label: "Docs", href: DOCS.href("") }}
        source={DOCS.source(slug)}
        contents={first ? DOCS.index() : DOCS.contents(slug)}
        contentsHref={first ? DOCS.href : undefined}
        pager={DOCS.neighbours(slug)}
      />
    </div>
  );
}
