import type { PrivacyDoc } from "@/messages/privacy";

export function PrivacyPage({ doc, backHref, backLabel }: { doc: PrivacyDoc; backHref: string; backLabel: string }) {
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-14 md:px-8">
      <a href={backHref} className="text-sm text-fg-2 underline underline-offset-2 hover:text-fg">{backLabel}</a>
      <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">{doc.title}</h1>
      <p className="mt-2 font-mono text-sm text-fg-3">{doc.updated}</p>
      <p className="mt-4 rounded-lg bg-accent-muted px-4 py-3 text-sm text-fg-2">{doc.draftNote}</p>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="text-xl font-semibold">{s.h}</h2>
          {s.p.map((t) => <p key={t} className="mt-3 leading-relaxed text-fg-2">{t}</p>)}
        </section>
      ))}
    </main>
  );
}
