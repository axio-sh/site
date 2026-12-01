import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Profiles and modules · Axio docs",
  description: "The three built-in profiles, the modules each one adds, and how to write your own.",
  alternates: { canonical: "/docs/profiles" },
  openGraph: {
    title: "Profiles and modules · Axio docs",
    description: "The three built-in profiles, the modules each one adds, and how to write your own.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Profiles and modules · Axio docs",
    description: "The three built-in profiles, the modules each one adds, and how to write your own.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="profiles" />;
}
