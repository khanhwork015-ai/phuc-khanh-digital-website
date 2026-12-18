"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";
import { useFormDraft } from "../context/FormDraftContext";

interface ServiceFitSectionProps {
  dict: WebDesignDictionary;
}

export function ServiceFitSection({ dict }: ServiceFitSectionProps) {
  const { services } = dict;
  const { selectServiceAndScroll } = useFormDraft();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const active = services.items[selectedIndex] ?? services.items[0];
  if (!active) {
    return null;
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % services.items.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + services.items.length) % services.items.length);
    }
  };

  return (
    <section id="dich-vu" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-section-heading font-bold text-fg">{services.heading}</h2>
          <p className="mt-4 text-body-scale text-fg-2">{services.intro}</p>
        </div>

        <div
          role="tablist"
          aria-label={services.tablistAria}
          onKeyDown={handleKeyDown}
          className="mt-10 flex flex-wrap gap-2 border-b border-line pb-4"
        >
          {services.items.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`min-h-[44px] rounded-xl px-5 text-sm-scale font-semibold transition-colors duration-150 ${
                  isSelected
                    ? "bg-accent text-accent-fg"
                    : "border border-line bg-surface text-fg-2 hover:border-line-strong hover:text-fg"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 rounded-2xl border border-line bg-surface p-6 md:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-fg">{active.title}</h3>
              <p className="mt-5 text-sm-scale font-semibold text-accent">{services.bestForLabel}</p>
              <p className="mt-2 max-w-[48ch] text-body-scale text-fg-2">{active.bestFor}</p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => selectServiceAndScroll(active.key)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover sm:w-auto"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <h4 className="text-sm-scale font-semibold text-fg">{services.includedLabel}</h4>
              <ul className="mt-4 space-y-3.5">
                {active.included.map((entry) => (
                  <li key={entry} className="flex items-start gap-3 text-body-scale text-fg-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm-scale font-semibold text-fg-3">{services.excludedLabel}</h4>
              <ul className="mt-4 space-y-3.5">
                {active.excluded.map((entry) => (
                  <li key={entry} className="flex items-start gap-3 text-body-scale text-fg-3">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-fg-3" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
