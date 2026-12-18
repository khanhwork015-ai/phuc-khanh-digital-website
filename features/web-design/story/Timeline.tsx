"use client";

import { useEffect } from "react";
import { CHAPTERS, STEPS, computeTimeline, stepOf, store, type ChapterId } from "./timeline";

// Đo vị trí cuộn một lần mỗi khung hình khi có cuộn, rồi:
// - ghi --p (tiến độ chương) và lớp is-active/is-past cho từng ý nội dung (DOM),
// - cập nhật kho chung cho 3D. Chữ và 3D vì thế luôn cùng một nhịp.
export function Timeline() {
  useEffect(() => {
    const root = document.documentElement;
    const els = CHAPTERS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const items = els.map((el) => Array.from(el.querySelectorAll<HTMLElement>("[data-s]")));
    const lastStep = els.map(() => -1);
    const morphTarget = document.querySelector<HTMLElement>("[data-morph-target]");
    const contact = document.getElementById("contact");
    // Chữ "sáng dần theo cuộn": cuộn tới đâu, từ sáng tới đó (--sp 0..1).
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const story = root.classList.contains("story");
      const rects = els.map((el) => el.getBoundingClientRect());
      const pinned = els.map((el) => story && el.hasAttribute("data-pin"));
      const st = computeTimeline(rects.map((r) => ({ top: r.top, height: r.height })), pinned, vh);
      els.forEach((el, k) => {
        const p = st.ps[k] ?? 0;
        el.style.setProperty("--p", p.toFixed(4));
        const id = el.id as ChapterId;
        const step = stepOf(p, STEPS[id]);
        el.classList.toggle("is-bridge", p > 0.8);
        if (step !== lastStep[k]) {
          lastStep[k] = step;
          el.dataset.step = String(step);
          for (const it of items[k]!) {
            const s = Number(it.dataset.s);
            it.classList.toggle("is-active", s === step);
            it.classList.toggle("is-past", s < step);
          }
        }
      });
      if (morphTarget) {
        const r = morphTarget.getBoundingClientRect();
        store.morph = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.55)));
        contact?.style.setProperty("--m", store.morph.toFixed(4));
      }
      for (const el of scrubs) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const sp = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.45)));
        el.style.setProperty("--sp", sp.toFixed(3));
      }
      root.dataset.chapter = CHAPTERS[st.i];
      store.set(st);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return null;
}
