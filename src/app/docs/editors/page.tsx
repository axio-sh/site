import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editors and clients (ACP) · Axio docs",
  description: "Running axio as the agent of an editor or another client over the Agent Client Protocol.",
  alternates: { canonical: "/docs/editors" },
  openGraph: {
    title: "Editors and clients (ACP) · Axio docs",
    description: "Running axio as the agent of an editor or another client over the Agent Client Protocol.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Editors and clients (ACP) · Axio docs",
    description: "Running axio as the agent of an editor or another client over the Agent Client Protocol.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="editors" />;
}
