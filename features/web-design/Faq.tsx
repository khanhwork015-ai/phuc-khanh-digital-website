"use client";

import { useId, useState } from "react";

// Hỏi đáp dạng accordion: mở/đóng có chuyển động (grid-template-rows 0fr → 1fr), một câu mở một lúc.
// Không JS: câu trả lời vẫn hiện (lớp .js do script đầu trang gắn), nên không mất nội dung.
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ol className="faq mt-10 border-t border-line">
      {items.map((it, i) => {
        const on = open === i;
        const id = `${base}-${i}`;
        return (
          <li key={it.q} data-reveal style={{ "--i": i } as React.CSSProperties} className={`faq-item border-b border-line ${on ? "is-open" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={id}
                onClick={() => setOpen(on ? null : i)}
                className="faq-q flex w-full min-h-11 items-start gap-5 py-6 text-left text-xl font-semibold leading-snug md:text-2xl"
              >
                <span className="faq-n pt-1.5 font-mono text-[15px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{it.q}</span>
                <span aria-hidden="true" className="faq-icon relative mt-2 block h-5 w-5 flex-none" />
              </button>
            </h3>
            <div id={id} role="region" className="faq-a" aria-hidden={!on}>
              <div className="overflow-hidden">
                <p className="pb-7 pl-11 pr-10 text-lg leading-relaxed text-fg/80">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
