import type { Metadata } from "next";
import { privacyVi } from "@/messages/privacy";
import { PrivacyPage } from "@/features/web-design/PrivacyPage";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư | Phúc Khánh Digital",
  alternates: { canonical: "/chinh-sach-quyen-rieng-tu", languages: { vi: "/chinh-sach-quyen-rieng-tu", en: "/en/privacy" } },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PrivacyPage doc={privacyVi} backHref="/thiet-ke-website" backLabel="← Thiết kế website" />;
}
