import type { Metadata } from "next";
import FamilyDocsPage from "@/components/FamilyDocsPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Polaris documentation",
  description: "What Axio Polaris includes, how it is built and how its release stands, from its own README.",
  alternates: { canonical: "/products/polaris/docs" },
  openGraph: {
    title: "Axio Polaris documentation",
    description: "What Axio Polaris includes, how it is built and how its release stands, from its own README.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Polaris documentation",
    description: "What Axio Polaris includes, how it is built and how its release stands, from its own README.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyDocsPage id="polaris" />;
}
