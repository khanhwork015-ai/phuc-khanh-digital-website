import { MapPin } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";

interface TrustSectionProps {
  dict: WebDesignDictionary;
}

export function TrustSection({ dict }: TrustSectionProps) {
  const { trust } = dict;

  return (
    <section id="tin-cay" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-section-heading font-bold text-fg">{trust.heading}</h2>
          <p className="mt-4 max-w-[46ch] text-body-scale text-fg-2">{trust.intro}</p>

          <div className="mt-8 flex items-start gap-3 border-t border-line pt-6">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
            <div>
              <p className="text-sm-scale font-semibold text-fg">{trust.locationLabel}</p>
              <p className="mt-1 text-body-scale text-fg-2">{trust.address}</p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-line border-y border-line lg:col-span-7">
          {trust.pillars.map((pillar) => (
            <div key={pillar.title} className="py-7 first:pt-2 last:pb-2 md:py-8">
              <h3 className="text-body-scale font-semibold text-fg">{pillar.title}</h3>
              <p className="mt-2 max-w-[60ch] text-body-scale text-fg-2">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
