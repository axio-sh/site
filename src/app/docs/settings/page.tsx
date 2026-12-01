import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Settings and trust · Axio docs",
  description: "The settings file, fast mode, effort, and when a project's own configuration loads.",
  alternates: { canonical: "/docs/settings" },
  openGraph: {
    title: "Settings and trust · Axio docs",
    description: "The settings file, fast mode, effort, and when a project's own configuration loads.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Settings and trust · Axio docs",
    description: "The settings file, fast mode, effort, and when a project's own configuration loads.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="settings" />;
}
