import type { Metadata } from "next";
import FamilyChangelogPage from "@/components/FamilyChangelogPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Analyst changelog",
  description: "Every release of Axio Analyst, newest first, from its own changelog.",
  alternates: {
    canonical: "/products/analyst/changelog",
    types: { "application/atom+xml": "/products/analyst/changelog/feed.xml" },
  },
  openGraph: {
    title: "Axio Analyst changelog",
    description: "Every release of Axio Analyst, newest first, from its own changelog.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Analyst changelog",
    description: "Every release of Axio Analyst, newest first, from its own changelog.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyChangelogPage id="analyst" />;
}
