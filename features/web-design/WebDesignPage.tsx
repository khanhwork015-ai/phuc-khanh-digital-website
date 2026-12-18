import Image from "next/image";
import type { ChapterKey, Dict } from "@/messages/types";
import logoOnDark from "@/public/brand/logo-on-dark.png";
import logoOnLight from "@/public/brand/logo-on-light.png";
import { AuditWidget } from "./AuditWidget";
import { ChapterRail } from "./ChapterRail";
import { LangSwitch } from "./LangSwitch";
import { LeadForm } from "./LeadForm";
import { RevealObserver } from "./Reveal";
import { ThemeToggle } from "./ThemeToggle";
import { HeroPoster } from "./story/HeroPoster";
import { StoryStage } from "./story/StoryStage";
import { Timeline } from "./story/Timeline";
import { CHAPTERS, PIN_VH } from "./story/timeline";

// Đích Zalo quan sát trên phuckhanh.digital (G0 report; NEEDS_APPROVAL: PO xác nhận kênh chính thức).
const ZALO_URL = "https://zalo.me/0886684778";
const HOME_URL = "https://phuckhanh.digital";

const primaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover";
const secondaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-6 py-3 font-medium text-fg transition-colors hover:border-line-accent";
const two = (n: number) => String(n).padStart(2, "0");

/**
 * Một chương của câu chuyện. Chương ghim (pin) giữ khung hình đứng yên trong lúc cuộn qua các nhịp;
 * chữ bên phải đổi theo nhịp, trang web 3D ở giữa đổi theo cùng nhịp đó (story/director.ts).
 * Không có 3D (giảm chuyển động, không WebGL, không JS): chương thành khối nội dung bình thường.
 */
function Chapter({ id, d, children, head, bridge = true }: { id: ChapterKey; d: Dict; children: React.ReactNode; head?: React.ReactNode; bridge?: boolean }) {
  const n = CHAPTERS.indexOf(id) + 1;
  const pin = PIN_VH[id];
  return (
    <section
      id={id}
      data-chapter={id}
      data-pin={pin ? "" : undefined}
      aria-labelledby={`${id}-title`}
      className="chapter"
      style={pin ? ({ "--pin": pin } as React.CSSProperties) : undefined}
    >
      <div className="chapter-stage">
        <div className="cg mx-auto w-full max-w-7xl px-5 md:px-8">
          <header className="cg-left chapter-head" data-reveal>
            <p className="chapter-label flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span>{two(n)}</span>
              <span aria-hidden="true" className="chapter-line block h-px w-10 bg-accent" />
              <span>{d.scenes.chapters[id]}</span>
            </p>
            {head}
          </header>
          {children}
        </div>
        {bridge && id !== "contact" && (
          <p className="bridge">
            <span aria-hidden="true" className="bridge-line" />
            {d.scenes.bridges[id as Exclude<ChapterKey, "contact">]}
          </p>
        )}
      </div>
    </section>
  );
}

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={`${id}-title`} className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight md:text-[2.6rem]">{children}</h2>
);
const Count = ({ i, n }: { i: number; n: number }) => (
  <span className="font-mono text-xs tracking-widest text-fg-3">{two(i + 1)} / {two(n)}</span>
);

export function WebDesignPage({ d, locale }: { d: Dict; locale: "vi" | "en" }) {
  const other = locale === "vi" ? "en" : "vi";
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        {d.nav.skip}
      </a>
      <header className="site-header sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          {/* Logo gốc PO cung cấp (brand/original). Bản nền tối/sáng đổi theo theme, không chỉnh sửa logo. */}
          <a href={locale === "vi" ? "/thiet-ke-website" : "/en/web-design"} className="block">
            <Image src={logoOnDark} alt={d.logoAlt} priority sizes="88px" className="logo-dark h-14 w-auto" />
            <Image src={logoOnLight} alt={d.logoAlt} priority sizes="88px" className="logo-light h-14 w-auto" />
          </a>
          <nav className="flex items-center gap-2" aria-label={d.nav.switchLabel}>
            <span className="lang-seg flex rounded-md border border-line-strong p-0.5 font-mono text-xs">
              <span aria-current="true" className="rounded bg-accent-muted px-2.5 py-1.5 text-accent">{locale.toUpperCase()}</span>
              <LangSwitch href={d.nav.switchHref} hrefLang={other} label={d.nav.switchAria} text={d.nav.switchText} />
            </span>
            <ThemeToggle label={d.nav.themeToggle} />
          </nav>
        </div>
        <p className="bg-accent-muted px-5 py-1 text-center text-xs text-fg-2">{d.draftNotice}</p>
      </header>

      <StoryStage />
      <Timeline />
      <RevealObserver />
      <ChapterRail label={d.scenes.rail} chapters={CHAPTERS.map((id) => ({ id, name: d.scenes.chapters[id] }))} />

      <main id="main" className="relative z-10">
        {/* 01 Mở đầu: chữ hiện bằng CSS ngay (không chờ JS) để không làm chậm LCP. */}
        <section id="hero" data-chapter="hero" data-pin="" aria-labelledby="hero-title" className="chapter chapter-hero" style={{ "--pin": PIN_VH.hero } as React.CSSProperties}>
          <div className="chapter-stage">
            <div className="hero-grid relative mx-auto w-full max-w-7xl px-5 md:px-8">
              <HeroPoster />
              <div className="hero-top">
                <p className="rise font-mono text-sm uppercase tracking-[0.2em] text-accent">{d.hero.eyebrow}</p>
                <h1 id="hero-title" className="rise mt-4 max-w-[17ch] text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl lg:text-[4.4rem]" style={{ "--i": 1 } as React.CSSProperties}>
                  {d.hero.title}
                </h1>
              </div>
              <div className="hero-bottom">
                <div className="hero-cta rise" style={{ "--i": 3 } as React.CSSProperties}>
                  <p className="max-w-md text-base text-fg-2 md:text-lg">{d.hero.lead}</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn} data-cta="hero_zalo">{d.hero.primary}</a>
                    <a href="#deliverables" className={secondaryBtn} data-cta="hero_deliverables">{d.hero.secondary}</a>
                  </div>
                </div>
                <div className="hero-thread rise" style={{ "--i": 5 } as React.CSSProperties}>
                  <p className="text-sm leading-relaxed text-fg-2">{d.scenes.thread}</p>
                  <p className="mt-4 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-3 md:flex">
                    <span aria-hidden="true" className="scroll-hint-line block h-8 w-px" />
                    {d.scenes.hint}
                  </p>
                </div>
              </div>
            </div>
            <p className="bridge">
              <span aria-hidden="true" className="bridge-line" />
              {d.scenes.bridges.hero}
            </p>
          </div>
        </section>

        {/* 02 Vấn đề: mỗi câu hỏi ứng với một chỗ hỏng trên trang web 3D. */}
        <Chapter id="problem" d={d} head={<H2 id="problem">{d.problem.title}</H2>}>
          <ol className="cg-right swap">
            {d.problem.items.map((it, i) => (
              <li key={it.q} data-s={i} className="step-card">
                <Count i={i} n={d.problem.items.length} />
                <h3 className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{it.q}</h3>
                <p className="mt-3 text-fg-2">{it.a}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 03 Tự kiểm tra: lựa chọn của bạn đổi luôn trang web 3D. */}
        <Chapter id="audit" d={d} head={<H2 id="audit">{d.audit.title}</H2>}>
          <AuditWidget a={d.audit} />
        </Chapter>

        {/* 04 Dịch vụ: camera lướt qua 3 mô hình, thẻ bên phải đổi theo. */}
        <Chapter
          id="services"
          d={d}
          head={
            <>
              <H2 id="services">{d.services.title}</H2>
              <ol className="stack-tabs mt-6 space-y-2 font-mono text-sm">
                {d.services.items.map((s, i) => (
                  <li key={s.id} data-s={i} className="tab-item">{two(i + 1)} · {s.name}</li>
                ))}
              </ol>
            </>
          }
        >
          <div className="cg-right swap">
            {d.services.items.map((s, i) => (
              <article key={s.id} data-s={i} className="step-card rounded-2xl border border-line bg-elevated/80 p-6 backdrop-blur-md">
                <Count i={i} n={d.services.items.length} />
                <h3 className="mt-3 text-2xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-fg-2">{s.for}</p>
                <ul className="mt-4 space-y-2 text-fg-2">
                  {s.includes.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-accent">—</span>{x}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Chapter>

        {/* 05 Bàn giao: mỗi thứ bạn nhận được hiện lên trên trang web 3D. */}
        <Chapter id="deliverables" d={d} head={<H2 id="deliverables">{d.deliverables.title}</H2>}>
          <ol className="cg-right stack">
            {d.deliverables.items.map((it, i) => (
              <li key={it} data-s={i} className="stack-item flex items-baseline gap-4 border-b border-line py-4">
                <span className="font-mono text-sm text-accent">{two(i + 1)}</span>
                <span className="text-lg">{it}</span>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 06 Quy trình: năm hạt trên sợi chỉ, trang web được làm dần lên theo từng bước. */}
        <Chapter id="process" d={d} head={<H2 id="process">{d.process.title}</H2>}>
          <ol className="cg-right stack">
            {d.process.steps.map((s, i) => (
              <li key={s.name} data-s={i} className="stack-item process-item border-l border-line py-3 pl-5">
                <span className="font-mono text-xs text-accent">{two(i + 1)}</span>
                <h3 className="mt-1 text-lg font-semibold">{s.name}</h3>
                <p className="step-detail mt-1 text-sm text-fg-2">{s.detail}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 07 Cam kết: sợi chỉ khép thành vòng quanh trang web. */}
        <Chapter id="trust" d={d} head={<H2 id="trust">{d.trust.title}</H2>}>
          <ol className="cg-right swap">
            {d.trust.points.map((p, i) => (
              <li key={p} data-s={i} className="step-card">
                <Count i={i} n={d.trust.points.length} />
                <p className="mt-3 text-2xl font-semibold leading-snug">{p}</p>
              </li>
            ))}
          </ol>
          {/* Case khách hàng ẩn cho tới khi có case thật + đồng ý (docs/agency/case-study-checklist.md). */}
        </Chapter>

        {/* 08 Hỏi đáp */}
        <Chapter id="faq" d={d} head={<H2 id="faq">{d.faq.title}</H2>}>
          <div className="cg-right faq-list divide-y divide-line border-y border-line" data-reveal>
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
        </Chapter>

        {/* 09 Liên hệ: nút liên hệ 3D bay tới và hoá thành form này. */}
        <Chapter
          id="contact"
          d={d}
          head={
            <>
              <H2 id="contact">{d.contact.title}</H2>
              <p className="mt-4 max-w-md text-lg text-fg-2">{d.contact.lead}</p>
              <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={`${primaryBtn} mt-6`} data-cta="contact_zalo">{d.contact.zalo}</a>
            </>
          }
        >
          <div className="cg-right form-card rounded-2xl border border-line-accent bg-canvas/85 p-5 backdrop-blur-md md:p-7" data-morph-target>
            <LeadForm f={d.contact.form} locale={locale} />
          </div>
        </Chapter>
      </main>

      <footer className="relative z-10 border-t border-line bg-canvas">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
          <div>
            <Image src={logoOnDark} alt={d.logoAlt} sizes="88px" className="logo-dark h-14 w-auto" />
            <Image src={logoOnLight} alt={d.logoAlt} sizes="88px" className="logo-light h-14 w-auto" />
            <p className="mt-4 max-w-xs text-fg-2">{d.footer.tagline}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{d.footer.contactTitle}</h2>
            <ul className="mt-4 space-y-3 text-fg-2">
              <li><a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-fg" data-cta="footer_zalo">{d.footer.zalo}: {d.footer.phone}</a></li>
              <li><a href={`tel:${d.footer.phone.replace(/\s/g, "")}`} className="hover:text-fg">{d.footer.phone}</a></li>
              <li><a href={`mailto:${d.footer.email}`} className="break-all hover:text-fg">{d.footer.email}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{d.footer.linksTitle}</h2>
            <ul className="mt-4 space-y-3 text-fg-2">
              <li><a href={HOME_URL} className="hover:text-fg">{d.footer.home}</a></li>
              <li><a href={d.footer.privacyHref} className="hover:text-fg">{d.footer.privacy}</a></li>
              <li>
                <span className="text-fg-3">{d.footer.langTitle}: </span>
                <a href={d.nav.switchHref} hrefLang={other} lang={other} className="hover:text-fg">{d.nav.switchAria}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{d.footer.legalTitle}</h2>
            <dl className="mt-4 space-y-3 text-fg-2">
              <div>
                <dt className="text-fg-3">{d.footer.addressLabel}</dt>
                <dd data-needs-approval={d.footer.address ? undefined : "address"}>{d.footer.address ?? d.footer.pending}</dd>
              </div>
              <div>
                <dt className="text-fg-3">{d.footer.taxIdLabel}</dt>
                <dd data-needs-approval={d.footer.taxId ? undefined : "tax-id"}>{d.footer.taxId ?? d.footer.pending}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-fg-3 md:px-8">© {new Date().getFullYear()} {d.footer.line}. {d.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
