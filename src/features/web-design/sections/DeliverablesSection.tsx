import { ArrowRight } from "lucide-react";
import type { DeliverableItem, WebDesignDictionary } from "@/messages/types";

interface DeliverablesSectionProps {
  dict: WebDesignDictionary;
}

function DeliverableWireframe({ kind }: { kind: DeliverableItem["kind"] }) {
  if (kind === "sitemap") {
    return (
      <svg viewBox="0 0 280 112" fill="none" aria-hidden="true" className="h-24 w-full">
        <rect x="104" y="10" width="72" height="22" rx="6" fill="var(--pk-elevated)" stroke="var(--pk-accent)" strokeWidth="1.2" />
        <path d="M140 32V52M52 52H228M52 52V68M140 52V68M228 52V68" stroke="var(--pk-line-strong)" strokeWidth="1.2" />
        <rect x="16" y="68" width="72" height="28" rx="6" fill="var(--pk-canvas)" stroke="var(--pk-line-strong)" />
        <rect x="104" y="68" width="72" height="28" rx="6" fill="var(--pk-canvas)" stroke="var(--pk-line-strong)" />
        <rect x="192" y="68" width="72" height="28" rx="6" fill="var(--pk-canvas)" stroke="var(--pk-accent)" />
      </svg>
    );
  }

  if (kind === "responsive") {
    return (
      <svg viewBox="0 0 280 112" fill="none" aria-hidden="true" className="h-24 w-full">
        <rect x="20" y="14" width="164" height="84" rx="10" fill="var(--pk-canvas)" stroke="var(--pk-line-strong)" />
        <line x1="20" y1="32" x2="184" y2="32" stroke="var(--pk-line)" />
        <rect x="34" y="44" width="76" height="10" rx="3" fill="var(--pk-line-strong)" />
        <rect x="34" y="62" width="52" height="18" rx="5" fill="var(--pk-accent)" />
        <rect x="198" y="22" width="56" height="78" rx="10" fill="var(--pk-elevated)" stroke="var(--pk-accent)" strokeWidth="1.2" />
        <rect x="210" y="38" width="32" height="8" rx="2" fill="var(--pk-line-strong)" />
        <rect x="210" y="68" width="32" height="16" rx="4" fill="var(--pk-accent)" />
      </svg>
    );
  }

  if (kind === "leadflow") {
    return (
      <svg viewBox="0 0 280 112" fill="none" aria-hidden="true" className="h-24 w-full">
        <rect x="16" y="32" width="64" height="48" rx="8" fill="var(--pk-canvas)" stroke="var(--pk-line-strong)" />
        <path d="M80 56H108" stroke="var(--pk-accent)" strokeWidth="1.5" />
        <rect x="108" y="28" width="72" height="56" rx="8" fill="var(--pk-elevated)" stroke="var(--pk-accent)" strokeWidth="1.2" />
        <path d="M180 56H208" stroke="var(--pk-accent)" strokeWidth="1.5" />
        <rect x="208" y="32" width="56" height="48" rx="8" fill="var(--pk-canvas)" stroke="var(--pk-success)" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 112" fill="none" aria-hidden="true" className="h-24 w-full">
      <rect x="36" y="14" width="208" height="84" rx="10" fill="var(--pk-canvas)" stroke="var(--pk-line-strong)" />
      <rect x="54" y="30" width="84" height="10" rx="3" fill="var(--pk-accent)" />
      <rect x="54" y="50" width="172" height="8" rx="3" fill="var(--pk-line-strong)" />
      <rect x="54" y="66" width="136" height="8" rx="3" fill="var(--pk-line)" />
      <rect x="54" y="82" width="98" height="6" rx="3" fill="var(--pk-line)" />
    </svg>
  );
}

export function DeliverablesSection({ dict }: DeliverablesSectionProps) {
  const { deliverables } = dict;

  return (
    <section id="dau-ra" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-section-heading font-bold text-fg">{deliverables.heading}</h2>
          <p className="mt-4 text-body-scale text-fg-2">{deliverables.intro}</p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-2">
          {deliverables.items.map((item, idx) => (
            <article
              key={item.title}
              className={`p-6 md:p-9 ${idx >= 2 ? "border-t border-line" : ""} ${
                idx % 2 === 1 ? "md:border-l md:border-line" : ""
              } ${idx === 1 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <div className="mb-6 rounded-xl bg-elevated/50 p-4">
                <DeliverableWireframe kind={item.kind} />
              </div>
              <h3 className="text-body-scale font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 max-w-[54ch] text-body-scale text-fg-2">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 border-t border-line pt-6 md:flex-row md:items-center">
          <p className="max-w-3xl text-sm-scale text-fg-3">{deliverables.ownershipNote}</p>
          <a
            href="#lien-he"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm-scale font-semibold text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            <span>{deliverables.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
