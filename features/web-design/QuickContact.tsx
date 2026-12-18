"use client";
import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/messages/types";

// Nút chuông nổi "Liên hệ nhanh" theo mẫu phuckhanh.digital. Ẩn khi footer hiện ra (footer đã có đủ kênh liên hệ).
// Kênh lấy y nguyên từ footer phuckhanh.digital. Fanpage chưa có link xác minh nên chưa hiện (NEEDS_APPROVAL).
const ZALO_URL = "https://zalo.me/0886684778";
const MESSENGER_URL = "https://m.me/61597044384950";

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", width: 20, height: 20, viewBox: "0 0 24 24", "aria-hidden": true } as const;
const Phone = () => <svg {...icon}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
const Chat = () => <svg {...icon}><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 21 11.5z" /></svg>;
const Chats = () => <svg {...icon}><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" /><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></svg>;
const Mail = () => <svg {...icon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
const Bell = () => <svg {...icon} width={22} height={22}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;
const Close = () => <svg {...icon} width={18} height={18}><path d="M18 6 6 18M6 6l12 12" /></svg>;

export function QuickContact({ d }: { d: Dict }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => {
      const on = !!e?.isIntersecting;
      setHidden(on);
      if (on) setOpen(false);
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open]);

  const q = d.quick;
  const items = [
    { href: `tel:${d.footer.phone.replace(/\s/g, "")}`, label: q.call, Icon: Phone },
    { href: ZALO_URL, label: q.zalo, Icon: Chat, ext: true },
    { href: MESSENGER_URL, label: q.messenger, Icon: Chats, ext: true },
    { href: `mailto:${d.footer.email}`, label: q.email, Icon: Mail },
  ];

  return (
    <div className={`quick-contact fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 md:right-8 md:bottom-8 ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden || undefined}>
      {open && (
        <div ref={panel} id="quick-contact" role="dialog" aria-label={q.title} className="quick-panel w-64 overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-[15px] font-semibold text-fg">{q.title}</p>
            <button type="button" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label={q.close} className="grid size-8 place-items-center rounded-lg text-fg-3 transition-colors hover:text-fg"><Close /></button>
          </div>
          <ul className="p-2">
            {items.map(({ href, label, Icon, ext }) => (
              <li key={label}>
                <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium text-fg-2 transition-colors hover:bg-accent-muted hover:text-fg">
                  <span className="text-accent"><Icon /></span>{label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        ref={btn}
        type="button"
        tabIndex={hidden ? -1 : 0}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="quick-contact"
        aria-label={open ? q.close : q.open}
        className="quick-bell grid size-14 place-items-center rounded-full bg-accent text-on-accent shadow-lg shadow-black/30 transition-[transform,background-color] hover:scale-105 hover:bg-accent-hover"
      >
        {open ? <Close /> : <Bell />}
      </button>
    </div>
  );
}
