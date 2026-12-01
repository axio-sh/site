import type { Metadata } from "next";
import FamilyDocsPage from "@/components/FamilyDocsPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Deck documentation",
  description: "What Axio Deck does on a Windows workstation: the bar, keybinds, dashboard and its undo model, from its own README.",
  alternates: { canonical: "/products/deck/docs" },
  openGraph: {
    title: "Axio Deck documentation",
    description: "What Axio Deck does on a Windows workstation: the bar, keybinds, dashboard and its undo model, from its own README.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Deck documentation",
    description: "What Axio Deck does on a Windows workstation: the bar, keybinds, dashboard and its undo model, from its own README.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyDocsPage id="deck" />;
}
