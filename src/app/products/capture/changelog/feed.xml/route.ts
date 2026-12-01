import { FAMILY_DOCS } from "@/lib/docs";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

// Axio Capture's releases as an Atom feed. Built once; nothing is read per request.
export const dynamic = "force-static";

const body = FAMILY_DOCS.capture.feed!(SITE, PRODUCTS.capture.name);

export function GET() {
  return new Response(body, {
    headers: {
      "content-type": "application/atom+xml; charset=utf-8",
      "cache-control": "public, max-age=300, must-revalidate",
      "x-content-type-options": "nosniff",
    },
  });
}
