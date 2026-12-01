import type { MetadataRoute } from "next";
import { DOCS, DOC_PAGES } from "@/lib/docs";
import { FAMILY, PRODUCT_LIST, productHref } from "@/lib/products";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/app`, changeFrequency: "monthly", priority: 0.8 },
    ...PRODUCT_LIST.map((p) => ({
      url: `${SITE}${productHref(p.id)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE}/products/polaris/licence`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...DOC_PAGES.map((page) => ({
      url: `${SITE}${DOCS.href(page.slug)}`,
      changeFrequency: "weekly" as const,
      priority: page.slug ? 0.6 : 0.8,
    })),
    { url: `${SITE}/changelog`, changeFrequency: "weekly", priority: 0.6 },
    // Each other product's own README and changelog as pages.
    ...FAMILY.flatMap((p) => [p.docs, ...(p.changelog ? [p.changelog] : [])]).map((path) => ({
      url: `${SITE}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${SITE}/download`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.5 },
    ...NAV.legal.map((item) => ({
      url: `${SITE}${item.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ];
  return pages;
}
