"use client";
import { useEffect, useRef } from "react";
import type { Dict } from "@/messages/types";

// Intro mở màn (kịch bản A, PO duyệt 2026-12-18): chuông PKD rung → sợi chỉ vàng vẽ ra, chữ hiện theo nét →
// sợi chỉ xé đôi màn để lộ trang. ~3,2s. Toàn bộ chuyển động bằng CSS (globals.css, mục Intro); file này chỉ
// lo vòng đời: gỡ khi chạy xong, bỏ qua khi bấm/cuộn/nhấn phím, đưa trang về đầu.
// Chỉ hiện khi script đầu trang đã gắn html.intro-on (trang này, không #hash, không giảm chuyển động).
const DURATION = 3200;

export function Intro({ d }: { d: Dict }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-on")) return;
    window.scrollTo(0, 0);
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      root.classList.remove("intro-on");
      off();
    };
    const skip = () => {
      if (done) return;
      ref.current?.classList.add("is-skipping");
      window.setTimeout(end, 260);
    };
    // Kết thúc đúng lúc màn tách xong (animationend), không đoán bằng giờ: gỡ sớm khi màn đang tách làm trang giật.
    // Hẹn giờ chỉ là dự phòng (CSS chạy từ lần vẽ đầu, JS có thể nạp muộn).
    const el = ref.current;
    const onAnimEnd = (e: AnimationEvent) => { if (e.animationName === "intro-down") end(); };
    el?.addEventListener("animationend", onAnimEnd);
    const t = window.setTimeout(end, Math.max(300, DURATION + 600 - performance.now()));
    const opts = { passive: true } as const;
    const onKey = (e: KeyboardEvent) => { if (e.key !== "Tab") skip(); };
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchstart", skip, opts);
    window.addEventListener("pointerdown", skip, opts);
    window.addEventListener("keydown", onKey);
    function off() {
      window.clearTimeout(t);
      el?.removeEventListener("animationend", onAnimEnd);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", onKey);
    }
    // Không gỡ intro-on khi dọn effect: React dev (StrictMode) gắn → dọn → gắn lại, gỡ ở đây làm intro tắt sớm.
    return off;
  }, []);

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <div className="intro-half intro-top">
        <div className="intro-bell">
          <span className="intro-wave" />
          <span className="intro-wave intro-wave-2" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark.svg" alt="" width={656} height={538} className="intro-mark" />
        </div>
      </div>
      <div className="intro-half intro-bottom">
        <div className="intro-words">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-wordmark.svg" alt="" width={1012} height={168} className="intro-wordmark" />
          <span className="intro-tag">{d.hero.eyebrow}</span>
        </div>
      </div>
      <svg className="intro-thread" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="intro-gold" x1="0" x2="1">
            <stop offset="0" stopColor="#a86a10" stopOpacity="0" />
            <stop offset=".25" stopColor="#e9be57" />
            <stop offset=".5" stopColor="#fff2b8" />
            <stop offset=".75" stopColor="#e9be57" />
            <stop offset="1" stopColor="#a86a10" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path pathLength={1} d="M500 20 C 400 6, 300 34, 200 20 S 40 12, 0 20" />
        <path pathLength={1} d="M500 20 C 600 34, 700 6, 800 20 S 960 28, 1000 20" />
      </svg>
      <button type="button" className="intro-skip" tabIndex={-1}>{d.intro.skip}</button>
    </div>
  );
}
