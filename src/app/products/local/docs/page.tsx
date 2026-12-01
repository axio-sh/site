import type { Metadata } from "next";
import FamilyDocsPage from "@/components/FamilyDocsPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Local documentation",
  description: "How to install and use Axio Local, what it protects and how it is configured, from its own README.",
  alternates: { canonical: "/products/local/docs" },
  openGraph: {
    title: "Axio Local documentation",
    description: "How to install and use Axio Local, what it protects and how it is configured, from its own README.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Local documentation",
    description: "How to install and use Axio Local, what it protects and how it is configured, from its own README.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyDocsPage id="local" />;
}
