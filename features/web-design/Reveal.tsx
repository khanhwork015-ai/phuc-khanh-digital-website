"use client";

import { useEffect } from "react";

// Chuyển cảnh nội dung: phần tử [data-reveal] hiện dần khi vào khung nhìn.
// Class "js" được gắn từ script đầu trang, nên không JS thì nội dung luôn hiện.
export function RevealObserver() {
  useEffect(() => {
    (window as Window & { __pkdReveal?: boolean }).__pkdReveal = true;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
