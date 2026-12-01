import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "MCP servers · Axio docs",
  description: "Local and remote MCP servers, sign-in, and how their tools are loaded when needed.",
  alternates: { canonical: "/docs/mcp" },
  openGraph: {
    title: "MCP servers · Axio docs",
    description: "Local and remote MCP servers, sign-in, and how their tools are loaded when needed.",
    url: "./",
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "MCP servers · Axio docs",
    description: "Local and remote MCP servers, sign-in, and how their tools are loaded when needed.",
    images: [SOCIAL_IMAGE],
  },
};

export default function Page() {
  return <DocPage slug="mcp" />;
}
