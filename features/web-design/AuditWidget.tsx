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
      <fieldset className="cg-left mt-8">
        <legend className="mb-3 font-medium">{a.question}</legend>
        <div className="grid gap-3">
          {a.options.map((o) => (
            <label
              key={o.id}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 py-3 has-checked:border-accent"
            >
              <input
                type="radio"
                name="audit"
                value={o.id}
                checked={selected === o.id}
                onChange={() => { setSelected(o.id); store.audit = o.id; track("audit_complete", { answers_count: 1 }); }}
                className="accent-accent"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="cg-right rounded-xl border border-line bg-elevated/85 p-5 backdrop-blur-md md:self-end">
        {option ? (
          <>
            <p className="font-mono text-sm text-fg-3">{a.resultTitle}</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              {option.tips.map((t) => <li key={t}>{t}</li>)}
            </ol>
          </>
        ) : (
          <p className="text-fg-3">{a.intro}</p>
        )}
      </div>
    </>
  );
}
