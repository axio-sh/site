import { FAMILY_DOCS } from "@/lib/docs";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

// Axio Analyst's releases as an Atom feed. Built once; nothing is read per request.
export const dynamic = "force-static";

const body = FAMILY_DOCS.analyst.feed!(SITE, PRODUCTS.analyst.name);

export function GET() {
  return new Response(body, {
    headers: {
      "content-type": "application/atom+xml; charset=utf-8",
      "cache-control": "public, max-age=300, must-revalidate",
      "x-content-type-options": "nosniff",
    },
  });
}
