"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/messages/types";
import { BrandLogo } from "./BrandLogo";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";

const PROFILE_URL = "https://phuckhanh.digital/profile";
const HOME_URL = "https://phuckhanh.digital/";

// Header theo bố cục phuckhanh.digital: trong suốt ở đầu trang, có nền mờ + viền khi cuộn; menu mục trong trang
// (màn rộng), chọn giao diện, Profile, Nhận tư vấn; màn hẹp gom vào nút menu. Thêm nút VI | EN cho trang song ngữ.
export function SiteHeader({ d, locale }: { d: Dict; locale: "vi" | "en" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const other = locale === "vi" ? "en" : "vi";
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const solid = scrolled || open;
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-out ${solid ? "border-line bg-canvas/75 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3.5 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent">{d.nav.skip}</a>
      <nav aria-label={d.nav.main} className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a href={HOME_URL} aria-label={d.logoAlt} className="shrink-0 rounded-lg">
          <BrandLogo alt={d.logoAlt} />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          <li><a href={HOME_URL} className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-fg-2 transition-colors duration-200 hover:text-fg">{locale === "vi" ? "Trang chủ" : "Home"}</a></li>
          {d.nav.links.map((l) => (
            <li key={l.href}><a href={l.href} className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-fg-2 transition-colors duration-200 hover:text-fg">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden sm:contents"><ThemeToggle label={d.nav.themeToggle} names={d.nav.theme} /></span>
          <span className="hidden items-center rounded-xl border border-line bg-surface/90 p-0.5 font-mono text-xs sm:inline-flex" aria-label={d.nav.switchLabel} role="group">
            <span aria-current="true" className="rounded-[10px] bg-accent-muted px-2.5 py-1.5 text-accent">{locale.toUpperCase()}</span>
            <LangSwitch href={d.nav.switchHref} hrefLang={other} label={d.nav.switchAria} text={d.nav.switchText} />
          </span>
          <a href={PROFILE_URL} className="hidden h-9 items-center rounded-xl border border-line-strong px-4 text-sm font-semibold text-fg transition-[border-color,transform] duration-200 hover:-translate-y-px hover:border-fg-3 md:inline-flex">{d.nav.profile}</a>
          <a href="#contact" className="hidden h-9 items-center rounded-xl bg-accent px-4 text-sm font-semibold text-on-accent transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-accent-hover sm:inline-flex" data-cta="header_contact">{d.nav.cta}</a>
          <button type="button" aria-label={d.nav.menu} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)} className="inline-flex size-10 items-center justify-center rounded-xl border border-line text-fg-2 transition-colors hover:border-line-strong hover:text-fg lg:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-5 transition-transform duration-300 ease-out ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      <div id="site-menu" aria-hidden={!open} className={`site-menu lg:hidden ${open ? "is-open" : ""}`}>
        <div className="overflow-hidden border-t border-line">
          <ul className="site-menu-inner mx-auto grid max-w-7xl gap-1 px-5 py-4 md:px-8">
            <li><a href={HOME_URL} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base font-medium text-fg-2 transition-colors hover:bg-surface hover:text-fg">{locale === "vi" ? "Trang chủ" : "Home"}</a></li>
            {d.nav.links.map((l) => (
              <li key={l.href}><a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base font-medium text-fg-2 transition-colors hover:bg-surface hover:text-fg">{l.label}</a></li>
            ))}
            <li className="mt-2 flex flex-wrap items-center gap-2 px-3">
              <a href="#contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="inline-flex h-11 items-center rounded-xl bg-accent px-5 font-semibold text-on-accent">{d.nav.cta}</a>
              <a href={PROFILE_URL} tabIndex={open ? 0 : -1} className="inline-flex h-11 items-center rounded-xl border border-line-strong px-5 font-semibold">{d.nav.profile}</a>
              <a href={d.nav.switchHref} tabIndex={open ? 0 : -1} hrefLang={other} lang={other} className="inline-flex h-11 items-center rounded-xl border border-line px-4 font-mono text-sm text-fg-2">{d.nav.switchText}</a>
            </li>
            <li className="mt-2 px-3 sm:hidden"><ThemeToggle label={d.nav.themeToggle} names={d.nav.theme} /></li>
          </ul>
        </div>
      </div>
    </header>
  );
}
