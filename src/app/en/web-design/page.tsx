import type { Metadata } from "next";
import { WebDesignLanding } from "@/features/web-design/WebDesignLanding";
import { enDictionary } from "@/messages/en";

export const metadata: Metadata = {
  title: enDictionary.meta.title,
  description: enDictionary.meta.description,
  alternates: {
    canonical: "/en/web-design",
    languages: {
      vi: "/thiet-ke-website",
      en: "/en/web-design",
      "x-default": "/thiet-ke-website"
    }
  },
  openGraph: {
    title: enDictionary.meta.title,
    description: enDictionary.meta.description,
    url: "/en/web-design",
    locale: "en_US",
    type: "website"
  }
};

export default function EnWebDesignPage() {
  return <WebDesignLanding dict={enDictionary} />;
}
