import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hooks and plugins · Axio docs",
  description: "Hook events, the plugin layout, and using what other harnesses already have.",
  alternates: { canonical: "/docs/hooks-and-plugins" },
  openGraph: {
    title: "Hooks and plugins · Axio docs",
    description: "Hook events, the plugin layout, and using what other harnesses already have.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hooks and plugins · Axio docs",
    description: "Hook events, the plugin layout, and using what other harnesses already have.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="hooks-and-plugins" />;
}
