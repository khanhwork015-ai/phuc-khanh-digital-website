"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";

interface InteractiveAuditSectionProps {
  dict: WebDesignDictionary;
}

export function InteractiveAuditSection({ dict }: InteractiveAuditSectionProps) {
  const { audit } = dict;
  const [mode, setMode] = useState<"before" | "after">("after");
  const active = mode === "before" ? audit.before : audit.after;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      setMode((prev) => (prev === "before" ? "after" : "before"));
    }
  };

  return (
    <section id="kiem-tra-bo-cuc" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-section-heading font-bold text-fg">{audit.heading}</h2>
            <p className="mt-4 text-body-scale text-fg-2">{audit.intro}</p>
          </div>

          <div
            role="tablist"
            aria-label={audit.tablistAria}
            onKeyDown={handleKeyDown}
            className="inline-flex w-fit shrink-0 rounded-xl border border-line bg-surface p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "before"}
              onClick={() => setMode("before")}
              className={`min-h-[44px] rounded-lg px-4 text-sm-scale font-medium transition-colors duration-150 ${
                mode === "before"
                  ? "bg-elevated text-fg"
                  : "text-fg-2 hover:text-fg"
              }`}
            >
              {audit.before.tabLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "after"}
              onClick={() => setMode("after")}
              className={`min-h-[44px] rounded-lg px-4 text-sm-scale font-medium transition-colors duration-150 ${
                mode === "after"
                  ? "bg-accent text-accent-fg"
                  : "text-fg-2 hover:text-fg"
              }`}
            >
              {audit.after.tabLabel}
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-8">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              </div>
              <span className="font-mono text-sm-scale text-fg-3">{audit.demoDomain}</span>
              <span className="text-sm-scale font-medium text-fg-2">{active.tabLabel}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-4">
              <span className="text-sm-scale font-semibold text-fg">Studio Minh Họa</span>
              <div className="flex flex-wrap items-center gap-4">
                {active.navItems.map((navLabel) => (
                  <span key={navLabel} className="text-sm-scale text-fg-2">
                    {navLabel}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-center px-6 py-10 md:px-10 md:py-14">
              <p
                className={`max-w-2xl font-bold tracking-[-0.02em] ${
                  mode === "after"
                    ? "text-2xl text-fg md:text-3xl"
                    : "text-xl text-fg-2 md:text-2xl"
                }`}
              >
                {active.headline}
              </p>

              <p className="mt-4 max-w-[58ch] text-body-scale text-fg-2">{active.subcopy}</p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <span
                  className={`inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm-scale font-semibold transition-colors duration-150 ${
                    mode === "after"
                      ? "bg-accent text-accent-fg"
                      : "border border-line-strong bg-elevated text-fg-2"
                  }`}
                >
                  {active.ctaText}
                </span>

                <span className="text-sm-scale text-fg-3">{active.proofText}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 md:p-8 lg:col-span-4">
            <div>
              <h3 className="text-body-scale font-semibold text-fg">{active.tabLabel}</h3>
              <ul className="mt-5 space-y-4">
                {active.notes.map((note) => (
                  <li key={note} className="flex items-start gap-3 text-body-scale text-fg-2">
                    {mode === "after" ? (
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <Minus className="mt-1 h-4 w-4 shrink-0 text-fg-3" />
                    )}
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-sm-scale text-fg-3">{audit.disclaimer}</p>
              <a
                href="#lien-he"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm-scale font-semibold text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                <span>{audit.afterCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
