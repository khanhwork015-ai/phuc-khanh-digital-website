"use client";

import { useEffect } from "react";
import { AUTO_STEP_MS, CHAPTERS, STEPS, autoProgress, computeTimeline, stepOf, store, type ChapterId } from "./timeline";

// Đo vị trí cuộn một lần mỗi khung hình khi có cuộn, rồi:
// - ghi --p (tiến độ chương) và lớp is-active/is-past cho từng ý nội dung (DOM),
// - cập nhật kho chung cho 3D. Chữ và 3D vì thế luôn cùng một nhịp.
export function Timeline() {
  useEffect(() => {
    const root = document.documentElement;
    const els = CHAPTERS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const items = els.map((el) => Array.from(el.querySelectorAll<HTMLElement>("[data-s]")));
    const lastStep = els.map(() => -1);
    const lastP: string[] = els.map(() => "");
    const lastBridge: boolean[] = els.map(() => false);
    const morphTarget = document.querySelector<HTMLElement>("[data-morph-target]");
    const contact = document.getElementById("contact");
    // Chữ "sáng dần theo cuộn": cuộn tới đâu, từ sáng tới đó (--sp 0..1).
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let raf = 0;

    // Tự chạy nhịp: chỉ bật cho tablet / mobile (khớp breakpoint StoryStage & globals.css).
    // Desktop giữ nguyên cuộn tay theo tiến độ thật, không khoá cuộn.
    const touchOrCompact = window.matchMedia("(pointer: coarse), (max-width: 1100px)");
    const auto = els.map((el) => STEPS[el.id as ChapterId] > 1);
    const played = els.map(() => false);
    const lastTop = els.map(() => Infinity);
    let playing = -1;
    let t0 = 0;
    let lockY = 0;
    let lastY = window.scrollY;
    // Bấm link neo (menu, nút CTA) cuộn mượt qua nhiều chương: không khoá giữa đường.
    let navUntil = 0;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (a) navUntil = performance.now() + 2500;
    };
    const block = (e: Event) => { if (playing >= 0 && e.cancelable) e.preventDefault(); };
    const KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
    const blockKey = (e: KeyboardEvent) => { if (playing >= 0 && KEYS.has(e.key)) e.preventDefault(); };
    const startPlay = (k: number, top: number) => {
      playing = k;
      t0 = performance.now();
      lockY = Math.round(window.scrollY + top);
      root.classList.add("is-autoplay");
      if (Math.abs(window.scrollY - lockY) > 1) window.scrollTo({ top: lockY, behavior: "instant" });
    };
    const endPlay = () => {
      if (playing >= 0) played[playing] = true;
      playing = -1;
      root.classList.remove("is-autoplay");
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const story = root.classList.contains("story");
      const y = window.scrollY;
      const down = y >= lastY;
      lastY = y;
      if (playing >= 0 && Math.abs(y - lockY) > 1) window.scrollTo({ top: lockY, behavior: "instant" });
      const rects = els.map((el) => el.getBoundingClientRect());
      const pinned = els.map((el) => story && el.hasAttribute("data-pin"));
      const st = computeTimeline(rects.map((r) => ({ top: r.top, height: r.height })), pinned, vh);
      const now = performance.now();
      const useAuto = story && touchOrCompact.matches;
      if (!useAuto && playing >= 0) endPlay();
      els.forEach((_, k) => {
        if (!useAuto || !pinned[k] || !auto[k]) return;
        const r = rects[k]!;
        const steps = STEPS[CHAPTERS[k]!];
        if (r.top > vh) played[k] = false; // chương đã ra khỏi màn hình phía dưới: lần sau tới lại sẽ chạy lại
        if (playing === k) {
          const el = now - t0;
          st.ps[k] = autoProgress(steps, el / ((steps - 1) * AUTO_STEP_MS), 0);
          if (el >= steps * AUTO_STEP_MS) endPlay();
        } else if (!played[k] && playing < 0 && r.top <= 0) {
          // Vừa cuộn xuống chạm đầu chương (không phải nhảy cóc qua link): dừng lại và tự chạy.
          if (down && now > navUntil && (lastTop[k] ?? 0) > 0 && r.top > -vh * 0.6 && r.bottom > vh) { startPlay(k, r.top); st.ps[k] = 0; }
          else { played[k] = true; st.ps[k] = autoProgress(steps, 1, st.ps[k] ?? 0); }
        } else if (played[k]) {
          st.ps[k] = autoProgress(steps, 1, st.ps[k] ?? 0);
        } else {
          st.ps[k] = 0;
        }
        lastTop[k] = r.top;
      });
      st.p = st.ps[st.i] ?? 0;
      els.forEach((el, k) => {
        const p = st.ps[k] ?? 0;
        // Chỉ ghi khi đổi: mỗi lần ghi biến CSS là tính lại style cả chương.
        const pv = p.toFixed(3);
        if (pv !== lastP[k]) { lastP[k] = pv; el.style.setProperty("--p", pv); }
        const id = el.id as ChapterId;
        const step = stepOf(p, STEPS[id]);
        const br = p > 0.86;
        if (br !== lastBridge[k]) { lastBridge[k] = br; el.classList.toggle("is-bridge", br); }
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
        const mv = store.morph.toFixed(3);
        if (contact && contact.style.getPropertyValue("--m") !== mv) contact.style.setProperty("--m", mv);
      }
      for (const el of scrubs) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const sp = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.45))).toFixed(2);
        if (el.style.getPropertyValue("--sp") !== sp) el.style.setProperty("--sp", sp);
      }
      // Đổi thuộc tính trên <html> làm tính lại style toàn trang: chỉ ghi khi sang chương khác.
      const ch = CHAPTERS[st.i];
      if (ch && root.dataset.chapter !== ch) root.dataset.chapter = ch;
      store.set(st);
      if (playing >= 0) schedule();
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", blockKey);
    document.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      endPlay();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      window.removeEventListener("keydown", blockKey);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
