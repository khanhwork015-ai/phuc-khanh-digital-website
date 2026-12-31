import type { ChapterKey, Dict } from "@/messages/types";
import { AuditWidget } from "./AuditWidget";
import { ChapterRail } from "./ChapterRail";
import { Faq } from "./Faq";
import { Typed, Words } from "./TextFx";
import { LeadForm } from "./LeadForm";
import { RevealObserver } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { QuickContact } from "./QuickContact";
import { Intro } from "./Intro";
import { SiteHeader } from "./SiteHeader";
import { StoryStage } from "./story/StoryStage";
import { Timeline } from "./story/ScrollTimeline";
import { CHAPTERS, PIN_VH } from "./story/timeline";

// Đích Zalo quan sát trên phuckhanh.digital (G0 report; NEEDS_APPROVAL: PO xác nhận kênh chính thức).
const ZALO_URL = "https://zalo.me/0886684778";

const primaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover";
const secondaryBtn = "inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-6 py-3 font-medium text-fg transition-colors hover:border-line-accent";
const two = (n: number) => String(n).padStart(2, "0");

/**
 * Một chương của câu chuyện. Bố cục chia vùng rõ ràng: chữ nằm trong một cột bên trái (điện thoại: phía dưới),
 * logo 3D nằm vùng còn lại (story/engine.ts dời tâm 3D bằng lệch ống kính) nên không bao giờ đè lên chữ.
 * Chương ghim (pin) giữ khung hình đứng yên trong lúc cuộn qua các nhịp; chữ và logo đổi theo cùng nhịp.
 * Không có 3D (giảm chuyển động, không WebGL, không JS): chương thành khối nội dung bình thường.
 */
function Chapter({ id, d, children, head, wide = false, side }: { id: ChapterKey; d: Dict; children?: React.ReactNode; head?: React.ReactNode; wide?: boolean; side?: "right" }) {
  const n = CHAPTERS.indexOf(id) + 1;
  const pin = PIN_VH[id];
  return (
    <section
      id={id}
      data-chapter={id}
      data-pin={pin ? "" : undefined}
      data-side={side}
      aria-labelledby={`${id}-title`}
      className="chapter"
      style={pin ? ({ "--pin": pin } as React.CSSProperties) : undefined}
    >
      <div className="chapter-stage">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className={wide ? "copy copy-wide" : "copy"}>
            <header className="chapter-head" data-reveal>
              <p className="chapter-label inline-flex items-center gap-3 rounded-full font-mono text-[15px] font-semibold uppercase tracking-[0.18em] text-accent">
                <span>{two(n)}</span>
                <span aria-hidden="true" className="chapter-line block h-px w-10 bg-accent" />
                <Typed text={d.scenes.chapters[id]} />
              </p>
              {head}
            </header>
            {children}
            {id !== "contact" && (
              <p className="bridge" data-scrub>
                <span aria-hidden="true" className="bridge-line" />
                <Words className="fx-scrub" text={d.scenes.bridges[id as Exclude<ChapterKey, "contact">]} />
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const H2 = ({ id, children }: { id: string; children: string }) => (
  <h2 id={`${id}-title`} className="fx-rise mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-balance md:text-5xl"><Words text={children} /></h2>
);
const Count = ({ i, n }: { i: number; n: number }) => (
  <span className="step-count inline-flex items-center gap-1.5 rounded-full font-mono text-[15px] font-semibold tracking-widest text-accent">{two(i + 1)} <span className="text-fg-2">/ {two(n)}</span></span>
);
const body = "text-lg leading-relaxed text-fg/80 md:text-xl";

export function WebDesignPage({ d, locale }: { d: Dict; locale: "vi" | "en" }) {
  return (
    <>
      <Intro d={d} />
      <SiteHeader d={d} locale={locale} />

      <StoryStage />
      <Timeline />
      <RevealObserver />
      <ChapterRail label={d.scenes.rail} chapters={CHAPTERS.map((id) => ({ id, name: d.scenes.chapters[id] }))} />

      <main id="main" className="relative z-10">
        {/* 01 Mở đầu: chữ hiện bằng CSS ngay (không chờ JS) để không làm chậm LCP. Logo 3D ở vùng phải. */}
        <section id="hero" data-chapter="hero" data-pin="" aria-labelledby="hero-title" className="chapter chapter-hero" style={{ "--pin": PIN_VH.hero } as React.CSSProperties}>
          <div className="chapter-stage">
            <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
              {/* Bản tĩnh khi không chạy 3D: logo gốc, không chỉnh sửa. */}
              <div aria-hidden="true" className="hero-poster">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo-mark.svg" alt="" width={612} height={530} className="logo-dark h-auto w-full" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo-mark-light.svg" alt="" width={612} height={530} className="logo-light h-auto w-full" />
              </div>
              <div className="copy hero-copy">
                <p className="chapter-label rise inline-flex rounded-full font-mono text-[15px] font-semibold uppercase tracking-[0.18em] text-accent">{d.hero.eyebrow}</p>
                <h1 id="hero-title" className="mt-5 text-[2.6rem] font-bold leading-[1.04] tracking-tight text-balance md:text-6xl xl:text-7xl">
                  {d.hero.title}
                </h1>
                <p className={`rise mt-6 ${body}`} style={{ "--i": 2 } as React.CSSProperties}>{d.hero.lead}</p>
                <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as React.CSSProperties}>
                  <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn} data-cta="hero_zalo">{d.hero.primary}</a>
                  <a href="#deliverables" className={secondaryBtn} data-cta="hero_deliverables">{d.hero.secondary}</a>
                </div>
                <p className="hero-hint rise mt-10 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fg-2 md:flex" style={{ "--i": 5 } as React.CSSProperties}>
                  <span aria-hidden="true" className="scroll-hint-line block h-8 w-px" />
                  {d.scenes.hint}
                </p>
                <p className="bridge" data-scrub>
                  <span aria-hidden="true" className="bridge-line" />
                  <Words className="fx-scrub" text={d.scenes.bridges.hero} />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 Vấn đề: desktop đổi theo 3D; mobile/tablet xếp thẻ dọc kèm SVG sắc nét. */}
        <Chapter id="problem" d={d} side="right" head={<H2 id="problem">{d.problem.title}</H2>}>
          <ol className="swap mt-10">
            {d.problem.items.map((it, i) => {
              const svg = ["/story/phone-bad1.svg", "/story/phone-bad2.svg", "/story/phone-bad3.svg"][i];
              return (
                <li key={it.q} data-s={i} data-reveal className="step-card mobile-art-card">
                  {svg && (
                    <div className="mobile-svg-wrap mb-5 overflow-hidden rounded-xl border border-line bg-canvas/80 p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={svg} alt="" loading="lazy" className="mx-auto block h-auto max-h-56 w-auto" />
                    </div>
                  )}
                  <Count i={i} n={d.problem.items.length} />
                  <h3 className="mt-3 text-2xl font-semibold leading-snug md:text-3xl"><Words className="fx-in" text={it.q} /></h3>
                  <p className={`mt-4 ${body}`}>{it.a}</p>
                </li>
              );
            })}
          </ol>
        </Chapter>

        {/* 03 Tự kiểm tra: lựa chọn của bạn đổi luôn logo 3D. */}
        <Chapter id="audit" d={d} head={<H2 id="audit">{d.audit.title}</H2>}>
          <AuditWidget a={d.audit} />
        </Chapter>

        {/* 04 Dịch vụ: ba ô pixel của logo lớn lên thành ba loại website. */}
        <Chapter id="services" d={d} head={<H2 id="services">{d.services.title}</H2>}>
          <ol className="stack-tabs mt-8 flex flex-wrap gap-2 font-mono text-[14px] font-semibold">
            {d.services.items.map((s, i) => (
              <li key={s.id} data-s={i} className="tab-item rounded-full border border-line-strong px-3 py-1.5">{two(i + 1)} · {s.name}</li>
            ))}
          </ol>
          <div className="swap mt-8">
            {d.services.items.map((s, i) => {
              const svg = ["/story/phone-site.svg", "/story/phone-landing.svg", "/story/tablet-catalog.svg"][i];
              return (
                <article key={s.id} data-s={i} data-reveal className="step-card mobile-art-card">
                  {svg && (
                    <div className="mobile-svg-wrap mb-5 overflow-hidden rounded-xl border border-line bg-canvas/80 p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={svg} alt="" loading="lazy" className="mx-auto block h-auto max-h-60 w-auto" />
                    </div>
                  )}
                  <h3 className="text-2xl font-semibold md:text-3xl">{s.name}</h3>
                  <p className={`mt-3 ${body}`}>{s.for}</p>
                  <ul className="mt-5 space-y-2.5 text-lg text-fg/80">
                    {s.includes.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-3 block h-px w-4 flex-none bg-accent" />{x}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </Chapter>

        {/* 05 Bàn giao: mỗi thứ bạn nhận được lắp thêm một bộ phận vào logo. */}
        <Chapter id="deliverables" d={d} head={<H2 id="deliverables">{d.deliverables.title}</H2>}>
          <ol className="stack mt-8">
            {d.deliverables.items.map((it, i) => (
              <li key={it} data-s={i} data-reveal style={{ "--i": i } as React.CSSProperties} className="stack-item flex items-baseline gap-5 border-b border-line py-4">
                <span className="font-mono text-[15px] font-semibold text-accent">{two(i + 1)}</span>
                <span className="text-lg md:text-xl">{it}</span>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 06 Quy trình: năm hạt trên sợi chỉ, logo được làm dần lên theo từng bước. */}
        <Chapter id="process" d={d} head={<H2 id="process">{d.process.title}</H2>}>
          <ol className="stack mt-8">
            {d.process.steps.map((s, i) => (
              <li key={s.name} data-s={i} data-reveal style={{ "--i": i } as React.CSSProperties} className="stack-item process-item border-l-2 border-line py-2.5 pl-6">
                <h3 className="flex items-baseline gap-4 text-xl font-semibold md:text-2xl">
                  <span className="font-mono text-[15px] font-semibold text-accent">{two(i + 1)}</span>
                  {s.name}
                </h3>
                <div className="step-detail"><p className="overflow-hidden pl-9 pt-1 text-lg text-fg/80">{s.detail}</p></div>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* 07 Cam kết: sợi chỉ khép thành vòng quanh logo (desktop); thẻ sạch gọn (mobile/tablet). */}
        <Chapter id="trust" d={d} head={<H2 id="trust">{d.trust.title}</H2>}>
          <ol className="swap mt-10">
            {d.trust.points.map((p, i) => (
              <li key={p} data-s={i} data-reveal className="step-card mobile-art-card">
                <Count i={i} n={d.trust.points.length} />
                <p className="mt-4 text-2xl font-semibold leading-snug md:text-4xl"><Words className="fx-in" text={p} /></p>
              </li>
            ))}
          </ol>
          {/* Case khách hàng ẩn cho tới khi có case thật + đồng ý (docs/agency/case-study-checklist.md). */}
        </Chapter>

        {/* 08 Hỏi đáp: accordion mở/đóng mượt, mỗi lúc một câu. */}
        <Chapter id="faq" d={d} wide head={<H2 id="faq">{d.faq.title}</H2>}>
          <Faq items={d.faq.items} />
        </Chapter>

        {/* 09 Liên hệ: chuông rung, quả chuông 3D bay tới và hoá thành form này. */}
        <Chapter
          id="contact"
          d={d}
          head={
            <>
              <H2 id="contact">{d.contact.title}</H2>
              <p className={`mt-5 ${body}`}>{d.contact.lead}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className={primaryBtn} data-cta="contact_zalo">{d.contact.zalo}</a>
                <a href={`tel:${d.footer.phone.replace(/\s/g, "")}`} className="font-mono text-lg text-fg hover:text-accent">{d.footer.phone}</a>
              </div>
            </>
          }
        >
          <div data-reveal className="form-card mt-10 rounded-2xl bg-surface/95 p-6 shadow-2xl shadow-black/30 ring-1 ring-line md:p-8" data-morph-target>
            <LeadForm f={d.contact.form} locale={locale} />
          </div>
        </Chapter>
      </main>

      <SiteFooter d={d} locale={locale} />
      <QuickContact d={d} />
    </>
  );
}
