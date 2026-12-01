import { ReleaseNotes } from "@tessera/patterns/product-docs";
import { FAMILY_DOCS, type FamilyId } from "@/lib/docs";
import { PRODUCTS, productHref } from "@/lib/products";

/** A product's release notes: its own changelog, a release to a section. */
export default function FamilyChangelogPage({ id }: { id: FamilyId }) {
  const docs = FAMILY_DOCS[id];
  const product = PRODUCTS[id];
  return (
    <div className="ts-container" data-width="narrow">
      <ReleaseNotes
        title={`${product.name} changelog`}
        summary={
          <>
            Every release in {product.name}’s changelog, newest first, as its
            repository held it on {docs.updated}.
            {docs.feed ? (
              <>
                {" "}To follow releases in a feed reader, use{" "}
                <a href={`${productHref(id)}/changelog/feed.xml`}>the feed</a>.
              </>
            ) : null}
          </>
        }
        back={{ label: product.name, href: productHref(id), parent: { label: "Products", href: "/products" } }}
        releases={docs.releases}
      />
    </div>
  );
}
