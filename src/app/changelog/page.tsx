import { ReleaseNotes } from "@tessera/patterns/product-docs";
import type { Metadata } from "next";
import { DOCS_REPO, RELEASES } from "@/lib/docs";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every release of axio, the coding agent, newest first, with what each one added, changed and fixed.",
  alternates: {
    canonical: "/changelog",
    types: { "application/atom+xml": "/changelog/feed.xml" },
  },
  openGraph: {
    title: "Changelog",
    description: "Every release of axio, the coding agent, newest first, with what each one added, changed and fixed.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Changelog",
    description: "Every release of axio, the coding agent, newest first, with what each one added, changed and fixed.",
    images: [SOCIAL_IMAGE],
  },
};

// The agent's own CHANGELOG, a release to a section, in Tessera's frame.
export default function ChangelogPage() {
  return (
    <div className="ts-container" data-width="narrow">
      <ReleaseNotes
        title="Changelog"
        summary={
          <>
            Every release of axio, newest first. Numbers are pull requests in
            the <a href={DOCS_REPO} rel="noopener">repository</a>. To follow
            releases in a feed reader, use <a href="/changelog/feed.xml">the feed</a>.
          </>
        }
        releases={RELEASES}
      />
    </div>
  );
}
