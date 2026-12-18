"use client";

// Đổi ngôn ngữ giữ nguyên phần đang xem (id section giống nhau ở VI và EN). Không JS: vẫn là link thường.
export function LangSwitch({ href, hrefLang, label, text }: { href: string; hrefLang: string; label: string; text: string }) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      lang={hrefLang}
      aria-label={label}
      className="rounded-md px-3 py-2 font-mono text-sm text-fg-2 hover:text-fg"
      onClick={(e) => {
        let current = "";
        document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
          if (el.getBoundingClientRect().top <= window.innerHeight * 0.5 && el.id) current = el.id;
        });
        if (current && current !== "hero") {
          e.preventDefault();
          window.location.href = `${href}#${current}`;
        }
      }}
    >
      {text}
    </a>
  );
}
