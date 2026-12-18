import { ChevronDown } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";

interface FaqSectionProps {
  dict: WebDesignDictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  const { faq } = dict;

  return (
    <section id="hoi-dap" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-section-heading font-bold text-fg">{faq.heading}</h2>
          <p className="mt-4 max-w-[44ch] text-body-scale text-fg-2">{faq.intro}</p>
        </div>

        <div className="divide-y divide-line border-y border-line lg:col-span-7">
          {faq.items.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-body-scale font-semibold text-fg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-fg-2 transition-transform duration-200 group-open:rotate-180 group-open:text-accent" />
              </summary>
              <p className="mt-3 max-w-[62ch] text-body-scale text-fg-2">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
