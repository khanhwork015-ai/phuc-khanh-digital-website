import "./globals.css";
import { beVietnam, plexMono } from "./fonts";

// Đặt theme trước khi vẽ để tránh nháy. Chỉ lưu "light"/"dark", không dữ liệu cá nhân.
// Gắn class "js" để bật hiệu ứng hiện dần; nếu JS trang không chạy được sau 4s thì hiện hết nội dung.
// Intro mở màn (chỉ trang Thiết kế website, không có #hash, không giảm chuyển động): gắn "intro-on" trước khi vẽ để không nháy trang;
// tự gỡ sau 6s nếu JS trang không chạy. Tắt khôi phục vị trí cuộn để F5 luôn về đầu trang.
// Gắn class "story" (chế độ kể chuyện ghim theo cuộn) trước khi vẽ để tránh nhảy bố cục; giảm chuyển động / tiết kiệm dữ liệu thì không.
const themeScript = `try{var t=localStorage.getItem("pkd-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){}var r=document.documentElement;r.classList.add("js");try{var c=navigator.connection;var dsk=!matchMedia("(pointer: coarse), (max-width: 1100px)").matches;if(dsk&&window.WebGLRenderingContext&&!(c&&c.saveData))r.classList.add("story")}catch(e){}try{if("scrollRestoration" in history)history.scrollRestoration="manual";var p=location.pathname;if(p.length>1&&p.charAt(p.length-1)==="/")p=p.slice(0,-1);if((p==="/thiet-ke-website"||p==="/en/web-design")&&!location.hash){r.classList.add("intro-on");setTimeout(function(){r.classList.remove("intro-on")},6000)}}catch(e){}setTimeout(function(){if(!window.__pkdReveal){r.classList.add("reveal-off");r.classList.remove("story")}},4000);`;

export function RootShell({ lang, children }: { lang: "vi" | "en"; children: React.ReactNode }) {
  return (
    <html lang={lang} data-theme="dark" className={`${beVietnam.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
