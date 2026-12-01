import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sub-agents · Axio docs",
  description: "How the Agent tool hands work to separate small processes, and how to write a role.",
  alternates: { canonical: "/docs/sub-agents" },
  openGraph: {
    title: "Sub-agents · Axio docs",
    description: "How the Agent tool hands work to separate small processes, and how to write a role.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sub-agents · Axio docs",
    description: "How the Agent tool hands work to separate small processes, and how to write a role.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="sub-agents" />;
}
