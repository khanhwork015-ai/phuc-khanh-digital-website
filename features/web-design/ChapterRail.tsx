"use client";

import { useEffect, useState } from "react";

// Thanh chương bên trái (màn hình rộng): cho biết đang ở phần nào của câu chuyện, bấm để nhảy tới.
export function ChapterRail({ label, chapters }: { label: string; chapters: { id: string; name: string }[] }) {
  const [active, setActive] = useState(chapters[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.scene);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-scene]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label={label} className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col gap-1">
        {chapters.map((c, i) => {
          const on = c.id === active;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id === "hero" ? "main" : c.id}`}
                aria-current={on ? "step" : undefined}
                className="group flex min-h-6 items-center gap-3 font-mono text-[11px] uppercase tracking-wider"
              >
                <span aria-hidden="true" className={`block h-px transition-all duration-500 ${on ? "w-8 bg-accent" : "w-3 bg-line-strong group-hover:w-5"}`} />
                <span className={`transition-opacity duration-300 ${on ? "text-accent opacity-100" : "text-fg-3 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
                  {String(i + 1).padStart(2, "0")} {c.name}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
