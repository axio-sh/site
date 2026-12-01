import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dependencies and licence · Axio docs",
  description: "The three crates axio is built on, where to read how to contribute, and the licence it ships under.",
  alternates: { canonical: "/docs/dependencies" },
  openGraph: {
    title: "Dependencies and licence · Axio docs",
    description: "The three crates axio is built on, where to read how to contribute, and the licence it ships under.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dependencies and licence · Axio docs",
    description: "The three crates axio is built on, where to read how to contribute, and the licence it ships under.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="dependencies" />;
}
