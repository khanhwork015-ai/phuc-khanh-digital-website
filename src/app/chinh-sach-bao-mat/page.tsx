import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/features/web-design/components/BrandMark";
import { viDictionary } from "@/messages/vi";

export const metadata: Metadata = {
  title: viDictionary.privacyPage.title,
  description: viDictionary.privacyPage.sections[0]?.body,
  alternates: {
    canonical: "/chinh-sach-bao-mat"
  }
};

export default function PrivacyPolicyPage() {
  const { privacyPage } = viDictionary;

  return (
    <main className="min-h-screen bg-canvas px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-line pb-6">
          <Link href="/thiet-ke-website" aria-label={viDictionary.header.homeLabel}>
            <BrandMark />
          </Link>
          <Link
            href="/thiet-ke-website"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line px-4 text-sm-scale font-medium text-fg-2 transition-colors duration-150 hover:border-line-strong hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{privacyPage.backLink}</span>
          </Link>
        </div>

        <h1 className="text-section-heading font-bold text-fg">{privacyPage.heading}</h1>
        <p className="mt-3 text-sm-scale text-fg-3">{privacyPage.updatedAt}</p>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {privacyPage.sections.map((section) => (
            <section key={section.title} className="py-7">
              <h2 className="text-body-scale font-semibold text-fg">{section.title}</h2>
              <p className="mt-2 max-w-[65ch] text-body-scale text-fg-2">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
