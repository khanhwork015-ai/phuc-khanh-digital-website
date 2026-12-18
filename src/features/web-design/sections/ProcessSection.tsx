import type { WebDesignDictionary } from "@/messages/types";

interface ProcessSectionProps {
  dict: WebDesignDictionary;
}

export function ProcessSection({ dict }: ProcessSectionProps) {
  const { process } = dict;

  return (
    <section id="quy-trinh" className="border-b border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-section-heading font-bold text-fg">{process.heading}</h2>
          <p className="mt-4 text-body-scale text-fg-2">{process.intro}</p>
        </div>

        <ol className="mt-10 grid divide-y divide-line border-y border-line md:grid-cols-2 md:divide-y-0 lg:grid-cols-4">
          {process.steps.map((item, idx) => (
            <li
              key={item.step}
              className={`flex flex-col justify-between py-7 md:p-7 ${
                idx > 0 ? "lg:border-l lg:border-line" : ""
              } ${idx >= 2 ? "md:border-t md:border-line lg:border-t-0" : ""} ${
                idx % 2 === 1 ? "md:border-l md:border-line" : ""
              }`}
            >
              <div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-accent bg-accent-muted text-sm-scale font-bold text-accent tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-5 text-body-scale font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-body-scale text-fg-2">{item.description}</p>
              </div>

              <p className="mt-6 border-t border-line pt-4 text-sm-scale text-fg-3">
                <span className="font-medium text-fg">{process.checkpointLabel}: </span>
                <span>{item.checkpoint}</span>
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-sm-scale text-fg-3">{process.policyNote}</p>
      </div>
    </section>
  );
}
