import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "In scripts · Axio docs",
  description: "The answer as JSON for a script, one object or a line for each step, and a workflow that reviews a pull request.",
  alternates: { canonical: "/docs/scripts" },
  openGraph: {
    title: "In scripts · Axio docs",
    description: "The answer as JSON for a script, one object or a line for each step, and a workflow that reviews a pull request.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "In scripts · Axio docs",
    description: "The answer as JSON for a script, one object or a line for each step, and a workflow that reviews a pull request.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="scripts" />;
}
