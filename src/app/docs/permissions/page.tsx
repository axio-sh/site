import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Permissions · Axio docs",
  description: "What axio asks before it does, the four permission modes, and allow and deny rules.",
  alternates: { canonical: "/docs/permissions" },
  openGraph: {
    title: "Permissions · Axio docs",
    description: "What axio asks before it does, the four permission modes, and allow and deny rules.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Permissions · Axio docs",
    description: "What axio asks before it does, the four permission modes, and allow and deny rules.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="permissions" />;
}
