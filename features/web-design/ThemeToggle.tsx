"use client";

import { useEffect, useState } from "react";

type Mode = "system" | "light" | "dark";
const ICON: Record<Mode, React.ReactNode> = {
  system: <path d="M4 5h16v11H4zM9 20h6M12 16v4" />,
  light: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  dark: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
};

function apply(mode: Mode) {
  const dark = mode === "dark" || (mode === "system" && !window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

// Chọn giao diện 3 chế độ như phuckhanh.digital: Theo máy / Sáng / Tối. Chỉ lưu lựa chọn, không dữ liệu cá nhân.
export function ThemeToggle({ label, names }: { label: string; names: Record<Mode, string> }) {
  const [mode, setMode] = useState<Mode>("system");
  useEffect(() => {
    let m: Mode = "system";
    try { const t = localStorage.getItem("pkd-theme"); if (t === "light" || t === "dark") m = t; } catch {}
    setMode(m);
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const on = () => { let cur: string | null = null; try { cur = localStorage.getItem("pkd-theme"); } catch {} if (cur !== "light" && cur !== "dark") apply("system"); };
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const pick = (m: Mode) => {
    setMode(m);
    try { if (m === "system") localStorage.removeItem("pkd-theme"); else localStorage.setItem("pkd-theme", m); } catch {}
    apply(m);
  };
  return (
    <div role="group" aria-label={label} className="hidden items-center rounded-xl border border-line bg-surface/90 p-0.5 sm:inline-flex">
      {(["system", "light", "dark"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-label={names[m]}
          aria-pressed={mode === m}
          title={names[m]}
          onClick={() => pick(m)}
          className={`inline-flex size-8 items-center justify-center rounded-[10px] transition-colors ${mode === m ? "bg-accent font-semibold text-on-accent" : "text-fg-2 hover:text-fg"}`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICON[m]}</svg>
        </button>
      ))}
    </div>
  );
}
