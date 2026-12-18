import type { WebDesignDictionary } from "@/messages/types";

interface ProblemSectionProps {
  dict: WebDesignDictionary;
}

export function ProblemSection({ dict }: ProblemSectionProps) {
  const { problem } = dict;

  return (
    <section id="van-de" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-section-heading font-bold text-fg">{problem.heading}</h2>
            <p className="mt-4 max-w-[46ch] text-body-scale text-fg-2">{problem.intro}</p>
          </div>
        </div>

        <div className="divide-y divide-line border-y border-line lg:col-span-7">
          {problem.items.map((item) => (
            <article key={item.title} className="py-8 first:pt-2 last:pb-2 md:py-10">
              <h3 className="text-body-scale font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 max-w-[62ch] text-body-scale text-fg-2">{item.symptom}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-l-2 border-line-strong bg-surface/70 px-4 py-3">
                  <p className="text-sm-scale font-medium text-fg-3">{problem.beforeLabel}</p>
                  <p className="mt-1 text-sm-scale text-fg-2">{item.beforeSnippet}</p>
                </div>

                <div className="border-l-2 border-accent bg-surface px-4 py-3">
                  <p className="text-sm-scale font-medium text-ivory">{problem.afterLabel}</p>
                  <p className="mt-1 text-sm-scale text-fg">{item.afterSnippet}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
