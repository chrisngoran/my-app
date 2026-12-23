import type { MetadataRoute } from "next";
import { products, farmers, published } from "@/lib/data";
import { siteUrl } from "@/lib/qr";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, priority: 1.0, changeFrequency: "weekly" },
    { url: `${base}/our-story`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${base}/buy`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/process`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${base}/trace`, priority: 0.5, changeFrequency: "monthly" },
  ];

  // The shop's coffees and the farmers' pages are still samples; they join the sitemap once published.
  const shopPages: MetadataRoute.Sitemap = published.products ? [{ url: `${base}/shop`, priority: 0.9, changeFrequency: "weekly" }] : [];

  const productPages: MetadataRoute.Sitemap = (published.products ? products : []).map((p) => ({
    url: `${base}/shop/${p.slug}`,
    priority: 0.85,
    changeFrequency: "weekly" as const,
  }));

  const farmerList: MetadataRoute.Sitemap = published.farmers ? [{ url: `${base}/farmers`, priority: 0.6, changeFrequency: "monthly" }] : [];

  const farmerPages: MetadataRoute.Sitemap = (published.farmers ? farmers : []).map((f) => ({
    url: `${base}/farmers/${f.id}`,
    priority: 0.5,
    changeFrequency: "monthly" as const,
  }));

  return [...staticPages, ...shopPages, ...productPages, ...farmerList, ...farmerPages];
}
