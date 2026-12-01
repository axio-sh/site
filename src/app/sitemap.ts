import type { MetadataRoute } from "next";
import { DOC_PAGES, docHref } from "@/lib/docs";
import { PRODUCT_LIST, productHref } from "@/lib/products";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/products`, changeFrequency: "weekly", priority: 0.9 },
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
      url: `${SITE}${docHref(page.slug)}`,
      changeFrequency: "weekly" as const,
      priority: page.slug ? 0.6 : 0.8,
    })),
    { url: `${SITE}/changelog`, changeFrequency: "weekly", priority: 0.6 },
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
