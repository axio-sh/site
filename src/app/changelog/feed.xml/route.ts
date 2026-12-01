import { feed } from "@/lib/docs";
import { SITE } from "@/lib/site";

// Served at /changelog/feed.xml: the releases as an Atom feed, so someone
// can follow them without an account anywhere. Built once; nothing is read
// per request.
export const dynamic = "force-static";

const body = feed(SITE);

export function GET() {
  return new Response(body, {
    headers: {
      "content-type": "application/atom+xml; charset=utf-8",
      "cache-control": "public, max-age=300, must-revalidate",
      "x-content-type-options": "nosniff",
    },
  });
}
