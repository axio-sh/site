import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio documentation",
  description: "Install axio and run it for the first time.",
  alternates: { canonical: "/docs" },
  openGraph: {
    title: "Axio documentation",
    description: "Install axio and run it for the first time.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio documentation",
    description: "Install axio and run it for the first time.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="" />;
}
