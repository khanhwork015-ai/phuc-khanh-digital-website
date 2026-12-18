import Image from "next/image";
import type { Dict } from "@/messages/types";
import logoOnDark from "@/public/brand/logo-on-dark.png";
import logoOnLight from "@/public/brand/logo-on-light.png";
import { AuditWidget } from "./AuditWidget";
import { ChapterRail } from "./ChapterRail";
import { LangSwitch } from "./LangSwitch";
import { LeadForm } from "./LeadForm";
import { RevealObserver } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";
import { HeroPoster } from "./scene/HeroPoster";
import { SceneStage } from "./scene/SceneStage";
import { SCENE_IDS, type SceneId } from "./scene/states";

// Đích Zalo quan sát trên phuckhanh.digital (NEEDS_APPROVAL: PO xác nhận kênh chính thức).
const ZALO_URL = "https://zalo.me/0886684778";

// Mỗi section là một "chương" của câu chuyện 3D (data-scene). Nền trong suốt để lớp 3D phía sau lộ ra;
// tone "surface" chỉ là dải chuyển màu mềm, giúp các section nối vào nhau thay vì cắt khối.
function Section({ id, title, chapter, children, tone = "canvas" }: { id: SceneId; title: string; chapter: string; children: React.ReactNode; tone?: "canvas" | "surface" }) {
  const n = SCENE_IDS.indexOf(id) + 1;
  return (
    <section id={id} data-scene={id} aria-labelledby={`${id}-title`} className={tone === "surface" ? "section-tint" : undefined}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
        <p data-reveal className="chapter-label flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span>{String(n).padStart(2, "0")}</span>
          <span aria-hidden="true" className="chapter-line block h-px w-10 bg-accent" />
          <span>{chapter}</span>
        </p>
        <h2 id={`${id}-title`} data-reveal style={{ "--i": 1 } as React.CSSProperties} className="mt-4 max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

const d_ = (i: number) => ({ "--i": i }) as React.CSSProperties;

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
            <LangSwitch href={d.nav.switchHref} hrefLang={locale === "vi" ? "en" : "vi"} label={d.nav.switchAria} text={d.nav.switchText} />
            <ThemeToggle label={d.nav.themeToggle} />
          </nav>
        </div>
        <p className="bg-accent-muted px-5 py-1 text-center text-xs text-fg-2">{d.draftNotice}</p>
      </header>

      <SceneStage />
      <RevealObserver />
      <ChapterRail label={d.scenes.rail} chapters={SCENE_IDS.map((id) => ({ id, name: d.scenes.chapters[id] }))} />

      <main id="main" className="relative z-10">
        {/* S01 Hero: chữ hiện bằng CSS (không chờ JS) để không làm chậm LCP; 3D nạp sau, poster tĩnh giữ chỗ. */}
        <section id="hero" data-scene="hero" aria-labelledby="hero-title" className="relative">
          <div className="relative mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-6xl flex-col justify-center px-5 pb-64 pt-10 md:px-8 md:pb-24 md:pt-14">
            <HeroPoster />
            <p className="rise font-mono text-sm uppercase tracking-wider text-accent">{d.hero.eyebrow}</p>
            <h1 id="hero-title" className="rise mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:max-w-[44rem] lg:text-[4.25rem]" style={d_(1)}>{d.hero.title}</h1>
            <p className="rise mt-6 max-w-xl text-lg text-fg-2" style={d_(2)}>{d.hero.lead}</p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={d_(3)}>
              <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn} data-cta="hero_zalo">{d.hero.primary}</a>
              <a href="#deliverables" className={secondaryBtn} data-cta="hero_deliverables">{d.hero.secondary}</a>
            </div>
            <p className="rise scroll-hint absolute bottom-8 left-5 hidden md:flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fg-3 md:left-8" style={d_(5)}>
              <span aria-hidden="true" className="scroll-hint-line block h-8 w-px bg-line-strong" />
              {d.scenes.hint}
            </p>
          </div>
        </section>

        {/* S02 Problem */}
        <Section id="problem" chapter={d.scenes.chapters.problem} title={d.problem.title} tone="surface">
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {d.problem.items.map((it, i) => (
              <li key={it.q} data-reveal style={d_(i + 2)} className="border-t border-line-accent pt-5">
                <h3 className="text-lg font-semibold">{it.q}</h3>
                <p className="mt-2 text-fg-2">{it.a}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* S03 Interactive audit */}
        <Section id="audit" chapter={d.scenes.chapters.audit} title={d.audit.title}>
          <div data-reveal style={d_(2)}><AuditWidget a={d.audit} /></div>
        </Section>

        {/* S04 Service fit */}
        <Section id="services" chapter={d.scenes.chapters.services} title={d.services.title} tone="surface">
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {d.services.items.map((s, i) => (
              <article key={s.id} data-reveal style={d_(i + 2)} className="card-lift rounded-xl border border-line bg-elevated/85 p-6 backdrop-blur-md">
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
        <Section id="deliverables" chapter={d.scenes.chapters.deliverables} title={d.deliverables.title}>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {d.deliverables.items.map((it, i) => (
              <li key={it} data-reveal style={d_(i + 2)} className="flex items-baseline gap-4 border-b border-line pb-4">
                <span className="font-mono text-sm text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{it}</span>
              </li>
            ))}
          </ol>
        </Section>

        {/* S06 Process */}
        <Section id="process" chapter={d.scenes.chapters.process} title={d.process.title} tone="surface">
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {d.process.steps.map((s, i) => (
              <li key={s.name} data-reveal style={d_(i + 2)} className="process-step relative pt-5">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-semibold">{s.name}</h3>
                <p className="mt-1 text-sm text-fg-2">{s.detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* S07 Trust */}
        <Section id="trust" chapter={d.scenes.chapters.trust} title={d.trust.title}>
          {/* Case khách hàng ẩn cho tới khi có case thật + đồng ý (docs/agency/case-study-checklist.md). */}
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {d.trust.points.map((p, i) => <li key={p} data-reveal style={d_(i + 2)} className="rounded-xl border border-line bg-canvas/60 p-5 backdrop-blur-md">{p}</li>)}
          </ul>
        </Section>

        {/* S08 FAQ */}
        <Section id="faq" chapter={d.scenes.chapters.faq} title={d.faq.title} tone="surface">
          <div data-reveal style={d_(2)} className="mt-8 divide-y divide-line border-y border-line">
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
        <Section id="contact" chapter={d.scenes.chapters.contact} title={d.contact.title}>
          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <div data-reveal style={d_(2)}>
              <p className="text-lg text-fg-2">{d.contact.lead}</p>
              <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} mt-6`} data-cta="contact_zalo">{d.contact.zalo}</a>
            </div>
            <div data-reveal style={d_(3)} className="rounded-2xl border border-line bg-canvas/75 p-5 backdrop-blur-md md:p-8">
              <LeadForm f={d.contact.form} locale={locale} />
            </div>
          </div>
        </Section>
      </main>

      {/* S10 Footer */}
      <footer className="relative z-10 border-t border-line bg-canvas">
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
