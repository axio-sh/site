import { ProductDocsPage } from "@tessera/patterns/product-docs";
import DocsNav from "@/components/DocsNav";
import { DOCS, DOCS_UPDATED, DOCS_VERSION, DOC_PAGES } from "@/lib/docs";

/**
 * One page of the docs: the README's own words for its sections, in
 * Tessera's document frame, with every page listed beside it. A section
 * page lists its own sections too.
 */
export default function DocPage({ slug }: { slug: string }) {
  const page = DOC_PAGES.find((p) => p.slug === slug)!;
  const first = slug === "";
  return (
    <div className="ts-container docs-layout">
      <DocsNav slug={slug} />
      <div className="docs-layout__page">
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
        contents={first ? undefined : DOCS.contents(slug)}
        pager={DOCS.neighbours(slug)}
      />
      </div>
    </div>
  );
}
