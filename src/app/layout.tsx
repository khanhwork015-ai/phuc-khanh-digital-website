import type { Metadata } from "next";
import { Be_Vietnam_Pro, IBM_Plex_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { FormDraftProvider } from "@/features/web-design/context/FormDraftContext";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap"
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://phuckhanh.digital"),
  title: "Thiết kế Website doanh nghiệp & Landing Page | Phúc Khánh Digital",
  description:
    "Phúc Khánh Digital tại Cà Mau thiết kế website doanh nghiệp, landing page và catalog rõ cấu trúc, nhanh trên di động và tối ưu chuyển đổi qua Zalo hoặc form."
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("pkd-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      data-theme="dark"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <FormDraftProvider>{children}</FormDraftProvider>
      </body>
    </html>
  );
}
