import type { Metadata } from "next";
import type { Dict } from "@/messages/types";

const SITE = "https://phuckhanh.digital";

export function buildMetadata(d: Dict, path: string): Metadata {
  return {
    metadataBase: new URL(SITE),
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: path,
      languages: { vi: "/thiet-ke-website", en: "/en/web-design", "x-default": "/thiet-ke-website" },
    },
    openGraph: { title: d.meta.title, description: d.meta.description, url: path, siteName: "Phúc Khánh Digital", type: "website" },
    robots: process.env.PKD_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
  };
}
