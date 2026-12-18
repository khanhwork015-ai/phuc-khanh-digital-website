"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";
import { BrandMark } from "./BrandMark";

interface SiteHeaderProps {
  dict: WebDesignDictionary;
}

export function SiteHeader({ dict }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("pkd-theme", next);
    } catch {
      return;
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a
          href="#top"
          aria-label={dict.header.homeLabel}
          className="inline-flex shrink-0 items-center rounded-md py-1"
        >
          <BrandMark />
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {dict.header.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm-scale font-medium whitespace-nowrap text-fg-2 transition-colors duration-150 hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dict.header.themeToggleAria}
            title={theme === "dark" ? dict.header.themeLightLabel : dict.header.themeDarkLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface/80 text-fg-2 transition-colors duration-150 hover:border-line-strong hover:text-fg"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href={dict.otherLocalePath}
            className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface/80 px-3 text-sm-scale font-semibold text-fg transition-colors duration-150 hover:border-line-strong"
          >
            {dict.otherLocaleLabel}
          </Link>

          <a
            href="#lien-he"
            className="hidden h-10 items-center justify-center rounded-xl bg-accent px-4 text-sm-scale font-semibold whitespace-nowrap text-accent-fg transition-colors duration-150 hover:bg-accent-hover sm:inline-flex"
          >
            {dict.header.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.header.menuCloseAria : dict.header.menuOpenAria}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface/80 text-fg transition-colors duration-150 hover:border-line-strong lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {scrolled && (
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-accent transition-transform duration-100"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-line bg-canvas/95 px-5 py-5 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {dict.header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-body-scale font-medium text-fg-2 transition-colors duration-150 hover:bg-surface hover:text-fg"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#lien-he"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[48px] items-center justify-center rounded-xl bg-accent px-5 text-sm-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
            >
              {dict.header.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
