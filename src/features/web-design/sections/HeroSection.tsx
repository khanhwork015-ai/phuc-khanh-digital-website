import { ArrowRight } from "lucide-react";
import type { WebDesignDictionary } from "@/messages/types";
import { WebsiteAnatomyStage } from "../components/WebsiteAnatomyStage";

interface HeroSectionProps {
  dict: WebDesignDictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section
      id="hero-section"
      className="relative overflow-hidden border-b border-line pk-gold-ambient pt-24 pb-12 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-[clamp(2.15rem,4.8vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-fg">
            {dict.hero.h1}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-body-scale text-fg-2">
            {dict.hero.subhead}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <a
              href="https://zalo.me/0886684778"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 text-body-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover sm:w-auto"
            >
              <span>{dict.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#dau-ra"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm-scale font-medium text-fg-2 underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-fg"
            >
              <span>{dict.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        <WebsiteAnatomyStage
          controlsAria={dict.hero.stageControlsAria}
          layers={dict.hero.layers}
          disclaimer={dict.hero.disclaimer}
        />
      </div>
    </section>
  );
}
