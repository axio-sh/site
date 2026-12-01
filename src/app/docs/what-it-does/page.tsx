import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "What it does · Axio docs",
  description: "The four tools, the model providers, sign-in, context files, sessions and compaction.",
  alternates: { canonical: "/docs/what-it-does" },
  openGraph: {
    title: "What it does · Axio docs",
    description: "The four tools, the model providers, sign-in, context files, sessions and compaction.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "What it does · Axio docs",
    description: "The four tools, the model providers, sign-in, context files, sessions and compaction.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="what-it-does" />;
}
