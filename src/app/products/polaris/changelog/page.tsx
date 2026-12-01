import type { Metadata } from "next";
import FamilyChangelogPage from "@/components/FamilyChangelogPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Axio Polaris changelog",
  description: "Every release of Axio Polaris, newest first, from its own changelog.",
  alternates: { canonical: "/products/polaris/changelog" },
  openGraph: {
    title: "Axio Polaris changelog",
    description: "Every release of Axio Polaris, newest first, from its own changelog.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Axio Polaris changelog",
    description: "Every release of Axio Polaris, newest first, from its own changelog.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <FamilyChangelogPage id="polaris" />;
}
