"use client";

import { useRef, useState } from "react";
import type { Dict } from "@/messages/types";
import { track } from "./track";

type Status = "idle" | "submitting" | "success" | "error";
const SERVICES = ["business", "landing", "catalog", "unsure"] as const;

export function LeadForm({ f, locale }: { f: Dict["contact"]["form"]; locale: "vi" | "en" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  // Giữ nguyên key qua các lần thử lại của cùng một yêu cầu; tạo key mới sau khi thành công.
  const keyRef = useRef<string | null>(null);
  const startedRef = useRef(false);
  const inFlight = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    const fd = new FormData(e.currentTarget);
    const consent = fd.get("consent") === "on";
    if (!consent) {
      setFieldErrors({ consent: f.errors.consent! });
      return;
    }
    keyRef.current ??= crypto.randomUUID();
    const payload = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      websiteUrl: String(fd.get("websiteUrl") ?? ""),
      service: String(fd.get("service") ?? "unsure"),
      message: String(fd.get("message") ?? ""),
      company: String(fd.get("company") ?? ""),
      locale,
      consent: true,
      idempotencyKey: keyRef.current,
    };
    inFlight.current = true;
    setStatus("submitting");
    setFormError(null);
    setFieldErrors({});
    track("form_submit_attempt", { locale, service: payload.service });
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 201 || res.status === 200) {
        track("lead_saved", { locale, service: payload.service, is_duplicate: res.status === 200 });
        keyRef.current = null;
        setStatus("success");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      track("form_error", { error_code: body.error ?? String(res.status) });
      if (res.status === 400 && body.fields) {
        setFieldErrors(Object.fromEntries(Object.entries(body.fields).map(([k, v]) => [k, f.errors[v] ?? f.errors.invalid!])));
      } else {
        setFormError(f.errors[body.error ?? "unavailable"] ?? f.errors.unavailable!);
      }
      setStatus("error");
    } catch {
      track("form_error", { error_code: "network" });
      setFormError(f.errors.network!);
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-xl border border-line-accent bg-accent-muted p-6">
        {f.success}
      </div>
    );
  }

  // Lưới đều kiểu trang chủ phuckhanh.digital: ô cao 48px, nhãn ngắn, gợi ý nằm trong ô; chỗ báo lỗi
  // luôn chừa sẵn dưới cặp ô cùng hàng nên khi có lỗi các ô không bị lệch nhau.
  const field = "mt-2 block h-12 w-full rounded-xl border border-line bg-canvas px-4 text-[15px] text-fg transition-colors placeholder:text-fg-3 hover:border-line-strong focus:border-line-accent focus:outline-none aria-[invalid=true]:border-ivory";
  const label = "block text-[13.5px] font-medium text-fg";
  const req = <span aria-hidden="true" className="text-accent"> *</span>;
  const err = (name: string) => (
    <p id={`${name}-error`} className="min-h-5 pt-1 text-[13px] text-ivory">{fieldErrors[name] ?? ""}</p>
  );
  const describedBy = (name: string) => (fieldErrors[name] ? `${name}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => { if (!startedRef.current) { startedRef.current = true; track("form_start", { locale }); } }}
      className="grid gap-x-4 gap-y-1 sm:grid-cols-2"
    >
      <div>
        <label htmlFor="name" className={label}>{f.name}</label>
        <input id="name" name="name" autoComplete="name" maxLength={100} placeholder={f.namePlaceholder} className={field} aria-invalid={!!fieldErrors.name} aria-describedby={describedBy("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>{f.phone}{req}</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder={f.phoneHint} className={field} aria-invalid={!!fieldErrors.phone} aria-describedby={describedBy("phone")} />
        {err("phone")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="websiteUrl" className={label}>{f.website}</label>
        <input id="websiteUrl" name="websiteUrl" type="url" inputMode="url" maxLength={2048} placeholder={f.websiteHint} className={field} aria-invalid={!!fieldErrors.websiteUrl} aria-describedby={describedBy("websiteUrl")} />
        {err("websiteUrl")}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>{f.service}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {SERVICES.map((s) => (
            <label key={s} className="flex h-12 cursor-pointer items-center justify-center rounded-xl border border-line bg-canvas px-3 text-center text-[13.5px] leading-tight text-fg-2 transition-colors hover:border-line-strong has-checked:border-accent has-checked:bg-accent-muted has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-accent">
              <input type="radio" name="service" value={s} defaultChecked={s === "unsure"} className="sr-only" />
              {f.serviceOptions[s]}
            </label>
          ))}
        </div>
        <p className="min-h-5" />
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>{f.message}</label>
        <textarea id="message" name="message" rows={3} maxLength={2000} placeholder={f.messagePlaceholder} className={`${field} h-auto py-3`} aria-invalid={!!fieldErrors.message} aria-describedby={describedBy("message")} />
        {err("message")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-0.5 size-5 flex-none accent-accent" aria-invalid={!!fieldErrors.consent} aria-describedby={describedBy("consent")} />
          <span className="text-[13.5px] leading-relaxed text-fg-2">{f.consent} <a href={f.privacyHref} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-fg">{f.privacyLink}</a>.</span>
        </label>
        {err("consent")}
      </div>
      <div aria-live="assertive" className="sm:col-span-2">
        {formError ? <p role="alert" className="pb-3 text-ivory">{formError}</p> : null}
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 font-semibold text-on-accent transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-accent-hover disabled:opacity-60 sm:col-span-2"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4 20-7z" /></svg>
        {status === "submitting" ? f.submitting : f.submit}
      </button>
      <p className="pt-3 text-center text-[13px] text-fg-3 sm:col-span-2">{f.privacyNote}</p>
    </form>
  );
}
