import type { Metadata } from "next";
import { privacyEn } from "@/messages/privacy";
import { PrivacyPage } from "@/features/web-design/PrivacyPage";

export const metadata: Metadata = {
  title: "Privacy policy | Phuc Khanh Digital",
  alternates: { canonical: "/en/privacy", languages: { vi: "/chinh-sach-quyen-rieng-tu", en: "/en/privacy" } },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PrivacyPage doc={privacyEn} backHref="/en/web-design" backLabel="← Web design" />;
}
