import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Keys and commands · Axio docs",
  description: "Every key and slash command in the terminal session.",
  alternates: { canonical: "/docs/keys" },
  openGraph: {
    title: "Keys and commands · Axio docs",
    description: "Every key and slash command in the terminal session.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keys and commands · Axio docs",
    description: "Every key and slash command in the terminal session.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="keys" />;
}
