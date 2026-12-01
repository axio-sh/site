import { ProductDocsPage } from "@tessera/patterns/product-docs";
import { FAMILY_DOCS, type FamilyId } from "@/lib/docs";
import { PRODUCTS, productHref } from "@/lib/products";

/**
 * A product's documentation: its README, whole and unchanged, in Tessera's
 * document frame. The line under the title says which commit it is from.
 */
export default function FamilyDocsPage({ id }: { id: FamilyId }) {
  const docs = FAMILY_DOCS[id];
  const product = PRODUCTS[id];
  // A tag names a release; anything else is the repository as it stood.
  const tagged = /^v\d/.test(docs.ref);
  return (
    <div className="ts-container" data-width="narrow">
      <ProductDocsPage
        title={`${product.name} documentation`}
        summary={
          tagged
            ? `The README that ${product.name} ${docs.ref.slice(1)} was tagged with, unchanged.`
            : `The README of ${product.name} as its repository held it on ${docs.updated}, unchanged.`
        }
        updated={docs.updated}
        back={{ label: product.name, href: productHref(id), parent: { label: "Products", href: "/products" } }}
        source={docs.page}
        contents={docs.contents}
      />
    </div>
  );
}
