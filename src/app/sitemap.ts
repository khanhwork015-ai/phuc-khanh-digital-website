import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://phuckhanh.digital/thiet-ke-website",
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: "https://phuckhanh.digital/en/web-design",
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: "https://phuckhanh.digital/chinh-sach-bao-mat",
      changeFrequency: "monthly",
      priority: 0.4
    }
  ];
}
