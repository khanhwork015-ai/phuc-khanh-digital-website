import type { Metadata } from "next";
import { WebDesignLanding } from "@/features/web-design/WebDesignLanding";
import { viDictionary } from "@/messages/vi";

export const metadata: Metadata = {
  title: viDictionary.meta.title,
  description: viDictionary.meta.description,
  alternates: {
    canonical: "/thiet-ke-website",
    languages: {
      vi: "/thiet-ke-website",
      en: "/en/web-design",
      "x-default": "/thiet-ke-website"
    }
  },
  openGraph: {
    title: viDictionary.meta.title,
    description: viDictionary.meta.description,
    url: "/thiet-ke-website",
    locale: "vi_VN",
    type: "website"
  }
};

export default function ThietKeWebsitePage() {
  return <WebDesignLanding dict={viDictionary} />;
}
