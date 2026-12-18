import "./globals.css";
import { beVietnam, plexMono } from "./fonts";

// Đặt theme trước khi vẽ để tránh nháy. Chỉ lưu "light"/"dark", không dữ liệu cá nhân.
// Gắn class "js" để bật hiệu ứng hiện dần; nếu JS trang không chạy được sau 4s thì hiện hết nội dung.
// Gắn class "story" (chế độ kể chuyện ghim theo cuộn) trước khi vẽ để tránh nhảy bố cục; giảm chuyển động / tiết kiệm dữ liệu thì không.
const themeScript = `try{var t=localStorage.getItem("pkd-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}var r=document.documentElement;r.classList.add("js");try{var c=navigator.connection;if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&window.WebGLRenderingContext&&!(c&&c.saveData))r.classList.add("story")}catch(e){}setTimeout(function(){if(!window.__pkdReveal){r.classList.add("reveal-off");r.classList.remove("story")}},4000);`;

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
