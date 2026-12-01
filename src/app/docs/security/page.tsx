import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security and privacy · Axio docs",
  description: "What leaves your machine, what stays on it, what can run, and what axio leaves out.",
  alternates: { canonical: "/docs/security" },
  openGraph: {
    title: "Security and privacy · Axio docs",
    description: "What leaves your machine, what stays on it, what can run, and what axio leaves out.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security and privacy · Axio docs",
    description: "What leaves your machine, what stays on it, what can run, and what axio leaves out.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="security" />;
}
