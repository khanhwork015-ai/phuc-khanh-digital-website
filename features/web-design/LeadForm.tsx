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

  const field = "mt-2 block w-full rounded-xl border border-line-strong bg-canvas/70 px-4 py-3 text-base text-fg transition-colors placeholder:text-fg-3 hover:border-line-accent focus:border-accent focus:outline-none";
  const err = (name: string) =>
    fieldErrors[name] ? <p id={`${name}-error`} className="mt-1 text-sm text-ivory">{fieldErrors[name]}</p> : null;
  const describedBy = (name: string, hint?: boolean) =>
    [hint ? `${name}-hint` : null, fieldErrors[name] ? `${name}-error` : null].filter(Boolean).join(" ") || undefined;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocus={() => { if (!startedRef.current) { startedRef.current = true; track("form_start", { locale }); } }}
      className="grid gap-5 md:grid-cols-2"
    >
      <div>
        <label htmlFor="name" className="text-sm font-medium text-fg/85">{f.name} <span className="text-fg-3">({f.optional})</span></label>
        <input id="name" name="name" autoComplete="name" maxLength={100} className={field} aria-invalid={!!fieldErrors.name} aria-describedby={describedBy("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-medium text-fg/85">{f.phone}</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} aria-invalid={!!fieldErrors.phone} aria-describedby={describedBy("phone", true)} />
        <p id="phone-hint" className="mt-1 text-sm text-fg-3">{f.phoneHint}</p>
        {err("phone")}
      </div>
      <div>
        <label htmlFor="websiteUrl" className="text-sm font-medium text-fg/85">{f.website} <span className="text-fg-3">({f.optional})</span></label>
        <input id="websiteUrl" name="websiteUrl" type="url" inputMode="url" maxLength={2048} className={field} aria-invalid={!!fieldErrors.websiteUrl} aria-describedby={describedBy("websiteUrl", true)} />
        <p id="websiteUrl-hint" className="mt-1 text-sm text-fg-3">{f.websiteHint}</p>
        {err("websiteUrl")}
      </div>
      <div>
        <label htmlFor="service" className="text-sm font-medium text-fg/85">{f.service}</label>
        <select id="service" name="service" defaultValue="unsure" className={field}>
          {SERVICES.map((s) => <option key={s} value={s}>{f.serviceOptions[s]}</option>)}
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="message" className="text-sm font-medium text-fg/85">{f.message} <span className="text-fg-3">({f.optional})</span></label>
        <textarea id="message" name="message" rows={4} maxLength={2000} className={field} aria-invalid={!!fieldErrors.message} aria-describedby={describedBy("message")} />
        {err("message")}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company" className="text-sm font-medium text-fg/85">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="md:col-span-2">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 size-5 accent-accent" aria-invalid={!!fieldErrors.consent} aria-describedby={describedBy("consent")} />
          <span className="text-sm text-fg-2">{f.consent} <a href={f.privacyHref} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-fg">{f.privacyLink}</a>.</span>
        </label>
        {err("consent")}
      </div>
      <div aria-live="assertive" className="min-h-6 md:col-span-2">
        {formError ? <p role="alert" className="text-ivory">{formError}</p> : null}
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="min-h-12 rounded-xl bg-accent px-8 py-3.5 text-lg font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-60 md:col-span-2 md:justify-self-start"
      >
        {status === "submitting" ? f.submitting : f.submit}
      </button>
    </form>
  );
}
