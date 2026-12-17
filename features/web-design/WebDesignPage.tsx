import Image from "next/image";
import type { Dict } from "@/messages/types";
import logoOnDark from "@/public/brand/logo-on-dark.png";
import logoOnLight from "@/public/brand/logo-on-light.png";
import { AuditWidget } from "./AuditWidget";
import { LeadForm } from "./LeadForm";
import { ThemeToggle } from "./ThemeToggle";

// Đích Zalo quan sát trên phuckhanh.digital (NEEDS_APPROVAL: PO xác nhận kênh chính thức).
const ZALO_URL = "https://zalo.me/0886684778";

function Section({ id, title, children, tone = "canvas" }: { id: string; title: string; children: React.ReactNode; tone?: "canvas" | "surface" }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={tone === "surface" ? "bg-surface" : undefined}>
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 id={`${id}-title`} className="max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

const primaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent hover:bg-accent-hover";
const secondaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-6 py-3 font-medium text-fg hover:border-line-accent";

export function WebDesignPage({ d, locale }: { d: Dict; locale: "vi" | "en" }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        {d.nav.skip}
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
          {/* Logo gốc PO cung cấp (brand/original). Bản nền tối/sáng đổi theo theme, không chỉnh sửa logo. */}
          <a href={locale === "vi" ? "/thiet-ke-website" : "/en/web-design"} className="block">
            <Image src={logoOnDark} alt={d.logoAlt} priority sizes="88px" className="logo-dark h-14 w-auto" />
            <Image src={logoOnLight} alt={d.logoAlt} priority sizes="88px" className="logo-light h-14 w-auto" />
          </a>
          <nav className="flex items-center gap-3" aria-label={d.nav.switchLabel}>
            <a href={d.nav.switchHref} hrefLang={locale === "vi" ? "en" : "vi"} className="rounded-md px-3 py-2 font-mono text-sm text-fg-2 hover:text-fg">
              {d.nav.switchText}
            </a>
            <ThemeToggle label={d.nav.themeToggle} />
          </nav>
        </div>
        <p className="bg-accent-muted px-5 py-1 text-center text-xs text-fg-2">{d.draftNotice}</p>
      </header>

      <main id="main">
        {/* S01 Hero */}
        <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-24">
          <p className="font-mono text-sm uppercase tracking-wider text-accent">{d.hero.eyebrow}</p>
          <h1 id="hero-title" className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">{d.hero.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-fg-2">{d.hero.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn} data-cta="hero_zalo">{d.hero.primary}</a>
            <a href="#deliverables" className={secondaryBtn} data-cta="hero_deliverables">{d.hero.secondary}</a>
          </div>
        </section>

        {/* S02 Problem */}
        <Section id="problem" title={d.problem.title} tone="surface">
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {d.problem.items.map((it) => (
              <li key={it.q} className="border-t border-line-accent pt-5">
                <h3 className="text-lg font-semibold">{it.q}</h3>
                <p className="mt-2 text-fg-2">{it.a}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* S03 Interactive audit */}
        <Section id="audit" title={d.audit.title}>
          <AuditWidget a={d.audit} />
        </Section>

        {/* S04 Service fit */}
        <Section id="services" title={d.services.title} tone="surface">
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {d.services.items.map((s) => (
              <article key={s.id} className="rounded-xl border border-line bg-elevated p-6">
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-fg-2">{s.for}</p>
                <ul className="mt-4 space-y-2 text-fg-2">
                  {s.includes.map((i) => <li key={i} className="flex gap-2"><span aria-hidden="true" className="text-accent">—</span>{i}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* S05 Deliverables */}
        <Section id="deliverables" title={d.deliverables.title}>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {d.deliverables.items.map((it, i) => (
              <li key={it} className="flex items-baseline gap-4 border-b border-line pb-4">
                <span className="font-mono text-sm text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{it}</span>
              </li>
            ))}
          </ol>
        </Section>

        {/* S06 Process */}
        <Section id="process" title={d.process.title} tone="surface">
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {d.process.steps.map((s, i) => (
              <li key={s.name}>
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-fg-2">{s.detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* S07 Trust */}
        <Section id="trust" title={d.trust.title}>
          {/* Case khách hàng ẩn cho tới khi có case thật + đồng ý (docs/agency/case-study-checklist.md). */}
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {d.trust.points.map((p) => <li key={p} className="rounded-xl border border-line p-5">{p}</li>)}
          </ul>
        </Section>

        {/* S08 FAQ */}
        <Section id="faq" title={d.faq.title} tone="surface">
          <div className="mt-8 divide-y divide-line border-y border-line">
            {d.faq.items.map((q) => (
              <details key={q.q} className="group py-4">
                <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-medium">
                  {q.q}
                  <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-fg-2">{q.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* S09 Contact */}
        <Section id="contact" title={d.contact.title}>
          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-lg text-fg-2">{d.contact.lead}</p>
              <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} mt-6`} data-cta="contact_zalo">{d.contact.zalo}</a>
            </div>
            <LeadForm f={d.contact.form} locale={locale} />
          </div>
        </Section>
      </main>

      {/* S10 Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-fg-3 md:flex-row md:justify-between md:px-8">
          <span>{d.footer.line}</span>
          <span>
            <a href={`tel:${d.footer.phone.replace(/\s/g, "")}`} className="hover:text-fg">{d.footer.phone}</a>
            {" · "}
            <a href={`mailto:${d.footer.email}`} className="hover:text-fg">{d.footer.email}</a>
            {" · "}
            <a href={d.footer.privacyHref} className="hover:text-fg">{d.footer.privacy}</a>
          </span>
        </div>
      </footer>
    </>
  );
}
