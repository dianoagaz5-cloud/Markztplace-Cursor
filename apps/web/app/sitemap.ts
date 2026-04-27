import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://marketplace.bj";
  return [
    { url: `${base}/`, changeFrequency: "daily", priority: 1 },
    { url: `${base}/boutique`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/services`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/ebooks`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/vendeurs`, changeFrequency: "weekly", priority: 0.8 }
  ];
}
