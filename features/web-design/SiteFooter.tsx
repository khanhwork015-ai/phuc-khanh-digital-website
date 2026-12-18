import type { Dict } from "@/messages/types";
import { BrandLogo } from "./BrandLogo";

// Footer theo bố cục phuckhanh.digital: logo + giới thiệu | Điều hướng | Liên hệ, dòng dưới: © + kênh nhắn tin.
// Thông tin liên hệ lấy y nguyên từ footer phuckhanh.digital (đọc 2026-12-18).
const ZALO_URL = "https://zalo.me/0886684778";
const MESSENGER_URL = "https://m.me/61597044384950";
const HOME_URL = "https://phuckhanh.digital";

export function SiteFooter({ d, locale }: { d: Dict; locale: "vi" | "en" }) {
  const f = d.footer;
  const other = locale === "vi" ? "en" : "vi";
  const link = "text-fg-2 transition-colors hover:text-fg";
  return (
    <footer className="relative z-10 border-t border-line bg-canvas pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <a href={HOME_URL} className="inline-flex rounded-lg" aria-label={d.logoAlt}><BrandLogo alt={d.logoAlt} /></a>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-fg-2">{f.tagline}</p>
          </div>
          <div>
            <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-fg-3">{f.navTitle}</h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {d.nav.links.map((l) => <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>)}
              <li><a href="#contact" className="text-accent transition-colors hover:text-accent-hover">{d.nav.cta}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-fg-3">{f.contactTitle}</h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li><a href={`tel:${f.phone.replace(/\s/g, "")}`} className="text-fg transition-colors hover:text-accent">{f.callLabel}: {f.phone}</a></li>
              <li><a href={`mailto:${f.email}`} className="break-all text-fg transition-colors hover:text-accent">{f.email}</a></li>
              <li className="text-fg-2">{f.hours}</li>
              <li className="text-fg-2">{f.address}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[13px] text-fg-3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {f.line}. {f.rights}</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li><a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={link} data-cta="footer_zalo">{f.zalo}</a></li>
            <li><a href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" className={link}>{f.messenger}</a></li>
            <li><a href={HOME_URL} className={link}>{f.home}</a></li>
            <li><a href={f.privacyHref} className={link}>{f.privacy}</a></li>
            <li><a href={d.nav.switchHref} hrefLang={other} lang={other} className={link}>{f.langTitle}: {d.nav.switchText}</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
