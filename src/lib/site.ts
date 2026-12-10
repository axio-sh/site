import { environmentUrl } from "../../public-environment.mjs";
// Site-wide facts. Everything a page or the metadata repeats lives here once.

import { AGENT_INSTALL_REPO, PRODUCT_LIST, productHref } from "./products";

export const SITE = environmentUrl("https://axio.sh");
export const SITE_NAME = "Axio";
export const TAGLINE = "Developer tools that stay on your machine.";
export const DESCRIPTION =
  "Axio is a minimal coding agent in one Rust binary, and Umbra's family of local-first capture, analysis and workstation tools. No product telemetry.";

// A subpage's Open Graph object replaces the layout's object, including its
// file-generated image. Keep that image explicit when giving a page its title.
export const SOCIAL_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Axio — developer tools that stay on your machine",
};

export const ORG = "https://github.com/umbra-me";
const AGENT_REPO = AGENT_INSTALL_REPO;
export const UMBRA = environmentUrl("https://umbra.me");

/**
 * Umbra is the brand. Umbral is the registered business that operates it, and
 * the legal pages name that business once.
 */
export const COMPANY = {
  name: "Umbra",
  operator: "Umbral",
  operatorLocation: "Perth, Western Australia",
  description: "an independent product studio",
  location: "Australia",
  jurisdiction: "Western Australia",
  courts: "Western Australia",
};

export const CONTACT = {
  privacy: "privacy@umbral.au",
  legal: "legal@umbral.au",
  security: "security@umbral.au",
};

/** Default visible legal date; pages with newer policy text override it. */
export const LEGAL_UPDATED = "9 December 2026";

export const NAV = {
  main: [
    { name: "Products", href: "/products" },
    { name: "Docs", href: "/docs" },
    { name: "Download", href: "/download" },
    { name: "About", href: "/about" },
  ],
  legal: [
    { name: "Privacy", href: "https://umbral.au/legal/privacy#axio" },
    { name: "Terms", href: "https://umbral.au/legal/terms#axio" },
    { name: "Security", href: "/legal/security" },
    { name: "Licences", href: "/legal/licenses" },
  ],
};

/** The footer's one-line description of the family. */
export const TAGLINE_LONG =
  "A minimal coding agent, and local-first capture, analysis and workstation tools for macOS, Windows and Linux, built by Umbra.";

/** Footer columns, in the shape Tessera's SiteFooter takes. */
export const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [
      ...PRODUCT_LIST.map((p) => ({ label: p.name, href: productHref(p.id) })),
      { label: "Download", href: "/download" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Changelog", href: "/changelog" },
      { label: "Install script", href: "/install" },
      { label: "Repository", href: AGENT_REPO },
      { label: "Security policy", href: `${AGENT_REPO}/blob/main/SECURITY.md` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Axio", href: "/about" },
      // data-umbra-link is what the shared collector watches for. The press is
      // counted as an hourly total against this site and this link name, with
      // no visitor identifier.
      { label: "Umbra", href: UMBRA, attributes: { "data-umbra-link": "umbra-attribution" } as const },
      { label: "Legal hub", href: "https://umbral.au/legal" },
      ...NAV.legal.map((item) => ({ label: item.name, href: item.href })),
    ],
  },
];

