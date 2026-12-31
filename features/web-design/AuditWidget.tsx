"use client";

import { useState } from "react";
import type { Dict } from "@/messages/types";
import { track } from "./track";
import { store } from "./story/timeline";

export function AuditWidget({ a }: { a: Dict["audit"] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const option = a.options.find((o) => o.id === selected);
  return (
    <>
      <fieldset className="mt-8">
        <legend data-reveal className="mb-4 text-lg font-medium md:text-xl">{a.question}</legend>
        <div className="grid gap-3">
          {a.options.map((o, i) => (
            <label
              key={o.id}
              data-reveal
              style={{ "--i": i + 1 } as React.CSSProperties}
              className="flex min-h-12 cursor-pointer items-center gap-4 rounded-xl border border-line-strong bg-surface/70 px-5 py-3.5 text-lg transition-colors hover:border-line-accent has-checked:border-accent has-checked:bg-accent-muted"
            >
              <input
                type="radio"
                name="audit"
                value={o.id}
                checked={selected === o.id}
                onChange={() => { setSelected(o.id); store.audit = o.id; track("audit_complete", { answers_count: 1 }); }}
                className="size-5 accent-accent"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" data-reveal style={{ "--i": a.options.length + 1 } as React.CSSProperties} className="audit-result mt-8 border-l-2 border-accent pl-6">
        {option ? (
          <>
            <p className="chapter-label inline-flex rounded-full font-mono text-[15px] font-semibold uppercase tracking-[0.18em] text-accent">{a.resultTitle}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-lg text-fg/85">
              {option.tips.map((t) => <li key={t}>{t}</li>)}
            </ol>
          </>
        ) : (
          <p className="text-lg text-fg-2">{a.intro}</p>
        )}
      </div>
    </>
  );
}
