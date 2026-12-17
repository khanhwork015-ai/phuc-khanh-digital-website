"use client";

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded-md border border-line-strong px-3 py-2 text-sm text-fg-2 hover:text-fg"
      onClick={() => {
        const el = document.documentElement;
        const next = el.dataset.theme === "light" ? "dark" : "light";
        el.dataset.theme = next;
        try { localStorage.setItem("pkd-theme", next); } catch {}
      }}
    >
      <span aria-hidden="true">◐</span>
    </button>
  );
}
