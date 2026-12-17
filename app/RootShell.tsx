import "./globals.css";
import { beVietnam, plexMono } from "./fonts";

// Đặt theme trước khi vẽ để tránh nháy. Chỉ lưu "light"/"dark", không dữ liệu cá nhân.
const themeScript = `try{var t=localStorage.getItem("pkd-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export function RootShell({ lang, children }: { lang: "vi" | "en"; children: React.ReactNode }) {
  return (
    <html lang={lang} data-theme="dark" className={`${beVietnam.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
