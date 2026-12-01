import type { Metadata } from "next";
import FamilyChangelogPage from "@/components/FamilyChangelogPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Capture changelog",
  description: "Every release of Axio Capture, newest first, from its own changelog.",
  alternates: {
    canonical: "/products/capture/changelog",
    types: { "application/atom+xml": "/products/capture/changelog/feed.xml" },
  },
  openGraph: {
    title: "Axio Capture changelog",
    description: "Every release of Axio Capture, newest first, from its own changelog.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Capture changelog",
    description: "Every release of Axio Capture, newest first, from its own changelog.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyChangelogPage id="capture" />;
}
