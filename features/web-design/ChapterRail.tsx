"use client";

import { useEffect, useState } from "react";
import { store } from "./story/timeline";

// Thanh chương (màn hình rộng): biết đang ở chặng nào của câu chuyện, bấm để nhảy tới.
export function ChapterRail({ label, chapters }: { label: string; chapters: { id: string; name: string }[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const l = () => setActive(store.state.i);
    store.listeners.add(l);
    return () => void store.listeners.delete(l);
  }, []);
  return (
    <nav aria-label={label} className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-end gap-1">
        {chapters.map((c, i) => {
          const on = i === active;
          return (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={on ? "step" : undefined} className="group flex min-h-6 items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className={`whitespace-nowrap rounded bg-canvas/80 px-1.5 transition-opacity duration-300 ${on ? "text-accent opacity-100" : "text-fg-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
                  {String(i + 1).padStart(2, "0")}{on ? "" : ` ${c.name}`}
                </span>
                <span aria-hidden="true" className={`block h-px transition-all duration-500 ${on ? "w-8 bg-accent" : "w-3 bg-line-strong group-hover:w-5"}`} />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
