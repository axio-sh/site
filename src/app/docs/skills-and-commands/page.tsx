import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skills and commands · Axio docs",
  description: "Skill files the model reads when a task matches, and your own slash commands.",
  alternates: { canonical: "/docs/skills-and-commands" },
  openGraph: {
    title: "Skills and commands · Axio docs",
    description: "Skill files the model reads when a task matches, and your own slash commands.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills and commands · Axio docs",
    description: "Skill files the model reads when a task matches, and your own slash commands.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="skills-and-commands" />;
}
