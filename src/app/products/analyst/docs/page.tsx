import type { Metadata } from "next";
import FamilyDocsPage from "@/components/FamilyDocsPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Analyst documentation",
  description: "How to use Axio Analyst in Binary Ninja: quick start, features and its security model, from its own README.",
  alternates: { canonical: "/products/analyst/docs" },
  openGraph: {
    title: "Axio Analyst documentation",
    description: "How to use Axio Analyst in Binary Ninja: quick start, features and its security model, from its own README.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Analyst documentation",
    description: "How to use Axio Analyst in Binary Ninja: quick start, features and its security model, from its own README.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyDocsPage id="analyst" />;
}
