import type { Metadata } from "next";
import FamilyDocsPage from "@/components/FamilyDocsPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Capture documentation",
  description: "How to use Axio Capture: capturing, the editor, settings, updates and building it, from its own README.",
  alternates: { canonical: "/products/capture/docs" },
  openGraph: {
    title: "Axio Capture documentation",
    description: "How to use Axio Capture: capturing, the editor, settings, updates and building it, from its own README.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Capture documentation",
    description: "How to use Axio Capture: capturing, the editor, settings, updates and building it, from its own README.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyDocsPage id="capture" />;
}
