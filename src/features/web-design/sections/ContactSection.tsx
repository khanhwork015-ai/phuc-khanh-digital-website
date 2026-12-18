"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageSquare, Phone } from "lucide-react";
import type { ServiceType, WebDesignDictionary } from "@/messages/types";
import { isSafeHttpUrl, isValidVietnamPhone } from "@/server/leads/schema";
import { ConfirmSubmitDialog } from "../components/ConfirmSubmitDialog";
import { useFormDraft } from "../context/FormDraftContext";

interface ContactSectionProps {
  dict: WebDesignDictionary;
}

type FieldErrors = Partial<Record<"phone" | "websiteUrl" | "consent", string>>;

function createClientUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "00000000-0000-4000-8000-000000000000";
}

export function ContactSection({ dict }: ContactSectionProps) {
  const { contact } = dict;
  const { form } = contact;
  const { draft, updateField, resetDraft } = useFormDraft();

  const [companyFax, setCompanyFax] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const idempotencyKeyRef = useRef<string>(createClientUuid());
  const submitButtonRef = useRef<HTMLButtonElement | null>(null);

  const validateClient = useCallback((): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const phoneTrimmed = draft.phone.trim();
    if (!phoneTrimmed) {
      nextErrors.phone = form.errors.phoneRequired;
    } else if (!isValidVietnamPhone(phoneTrimmed)) {
      nextErrors.phone = form.errors.phoneInvalid;
    }

    const urlTrimmed = draft.websiteUrl.trim();
    if (urlTrimmed && !isSafeHttpUrl(urlTrimmed)) {
      nextErrors.websiteUrl = form.errors.websiteInvalid;
    }

    if (!draft.consent) {
      nextErrors.consent = form.errors.consentRequired;
    }

    return nextErrors;
  }, [draft, form.errors]);

  const handleOpenConfirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    setDialogOpen(true);
  };

  const handleCancelDialog = useCallback(() => {
    setDialogOpen(false);
    window.requestAnimationFrame(() => {
      submitButtonRef.current?.focus();
    });
  }, []);

  const handleConfirmSubmit = useCallback(async () => {
    if (isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: draft.name,
          phone: draft.phone,
          websiteUrl: draft.websiteUrl,
          service: draft.service,
          message: draft.message,
          locale: dict.locale,
          consent: true,
          idempotencyKey: idempotencyKeyRef.current,
          companyFax
        })
      });

      const body = (await response.json().catch(() => null)) as
        | { leadId?: string; error?: string; fields?: Record<string, string> }
        | null;

      if (response.ok && body?.leadId) {
        setSubmittedLeadId(body.leadId);
        setDialogOpen(false);
        return;
      }

      setDialogOpen(false);

      if (response.status === 429) {
        setSubmitError(form.errors.rateLimited);
      } else if (response.status === 400 && body?.fields) {
        const mapped: FieldErrors = {};
        if (body.fields.phone) {
          mapped.phone = form.errors.phoneInvalid;
        }
        if (body.fields.websiteUrl) {
          mapped.websiteUrl = form.errors.websiteInvalid;
        }
        if (body.fields.consent) {
          mapped.consent = form.errors.consentRequired;
        }
        setFieldErrors(mapped);
      } else {
        setSubmitError(form.errors.serverError);
      }
    } catch {
      setDialogOpen(false);
      setSubmitError(form.errors.networkError);
    } finally {
      setIsSubmitting(false);
    }
  }, [companyFax, dict.locale, draft, form.errors, isSubmitting]);

  const handleStartNewRequest = () => {
    resetDraft();
    setCompanyFax("");
    setFieldErrors({});
    setSubmitError(null);
    setSubmittedLeadId(null);
    idempotencyKeyRef.current = createClientUuid();
  };

  return (
    <section id="lien-he" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-section-heading font-bold text-fg">{contact.heading}</h2>
          <p className="mt-4 max-w-[46ch] text-body-scale text-fg-2">{contact.intro}</p>

          <div className="mt-8 border-t border-line pt-8">
            <h3 className="text-sm-scale font-semibold text-fg">{contact.directHeading}</h3>

            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://zalo.me/0886684778"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-accent px-5 text-sm-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover sm:w-fit"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{contact.zaloCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="mt-2 flex flex-col gap-2.5">
                <a
                  href="tel:0886684778"
                  className="inline-flex min-h-[44px] w-fit items-center gap-2.5 text-body-scale font-medium text-fg-2 transition-colors duration-150 hover:text-fg tabular-nums"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  <span>{contact.phoneLabel}: 0886 684 778</span>
                </a>

                <a
                  href="mailto:phuckhanhdigital@gmail.com"
                  className="inline-flex min-h-[44px] w-fit items-center gap-2.5 text-body-scale font-medium text-fg-2 transition-colors duration-150 hover:text-fg"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  <span>{contact.emailLabel}: phuckhanhdigital@gmail.com</span>
                </a>
              </div>
            </div>

            <p className="mt-6 text-sm-scale text-fg-3">{contact.responseNote}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-line-strong bg-surface p-6 md:p-9 lg:col-span-7">
          {submittedLeadId ? (
            <div role="status" aria-live="polite" className="py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-muted text-success">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-fg">{form.success.title}</h3>
              <p className="mt-2 max-w-[52ch] text-body-scale text-fg-2">
                {form.success.description}
              </p>
              <p className="mt-5 rounded-xl border border-line bg-canvas px-4 py-3 font-mono text-sm-scale text-fg">
                {form.success.leadIdLabel}: <span className="text-accent">{submittedLeadId}</span>
              </p>
              <button
                type="button"
                onClick={handleStartNewRequest}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-line-strong bg-elevated px-5 text-sm-scale font-medium text-fg transition-colors duration-150 hover:bg-canvas"
              >
                {form.success.newRequestButton}
              </button>
            </div>
          ) : (
            <form onSubmit={handleOpenConfirm} noValidate className="space-y-5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="lead-company-fax">Company Fax</label>
                <input
                  id="lead-company-fax"
                  name="companyFax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyFax}
                  onChange={(event) => setCompanyFax(event.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-name" className="block text-sm-scale font-medium text-fg">
                    {form.nameLabel}
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    maxLength={100}
                    placeholder={form.namePlaceholder}
                    value={draft.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-line-strong bg-canvas px-4 text-sm-scale text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="lead-phone" className="block text-sm-scale font-medium text-fg">
                    {form.phoneLabel} <span className="text-accent">*</span>
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? "lead-phone-error" : undefined}
                    placeholder={form.phonePlaceholder}
                    value={draft.phone}
                    onChange={(event) => {
                      updateField("phone", event.target.value);
                      if (fieldErrors.phone) {
                        setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-line-strong bg-canvas px-4 text-sm-scale text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p id="lead-phone-error" className="mt-1.5 text-sm-scale text-error">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-website" className="block text-sm-scale font-medium text-fg">
                    {form.websiteLabel}
                  </label>
                  <input
                    id="lead-website"
                    name="websiteUrl"
                    type="url"
                    aria-invalid={Boolean(fieldErrors.websiteUrl)}
                    aria-describedby={fieldErrors.websiteUrl ? "lead-website-error" : undefined}
                    placeholder={form.websitePlaceholder}
                    value={draft.websiteUrl}
                    onChange={(event) => {
                      updateField("websiteUrl", event.target.value);
                      if (fieldErrors.websiteUrl) {
                        setFieldErrors((prev) => ({ ...prev, websiteUrl: undefined }));
                      }
                    }}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-line-strong bg-canvas px-4 text-sm-scale text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.websiteUrl && (
                    <p id="lead-website-error" className="mt-1.5 text-sm-scale text-error">
                      {fieldErrors.websiteUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="lead-service" className="block text-sm-scale font-medium text-fg">
                    {form.serviceLabel}
                  </label>
                  <select
                    id="lead-service"
                    name="service"
                    value={draft.service}
                    onChange={(event) => updateField("service", event.target.value as ServiceType)}
                    className="mt-2 block min-h-[46px] w-full rounded-xl border border-line-strong bg-canvas px-4 text-sm-scale text-fg focus:border-accent focus:outline-none"
                  >
                    {(Object.keys(form.serviceOptions) as ServiceType[]).map((key) => (
                      <option key={key} value={key}>
                        {form.serviceOptions[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-sm-scale font-medium text-fg">
                  {form.messageLabel}
                </label>
                <textarea
                  id="lead-message"
                  name="message"
                  rows={3}
                  maxLength={2000}
                  placeholder={form.messagePlaceholder}
                  value={draft.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  className="mt-2 block w-full rounded-xl border border-line-strong bg-canvas px-4 py-3 text-sm-scale text-fg placeholder:text-fg-3 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm-scale text-fg-2">
                  <input
                    id="lead-consent"
                    type="checkbox"
                    checked={draft.consent}
                    aria-invalid={Boolean(fieldErrors.consent)}
                    aria-describedby={fieldErrors.consent ? "lead-consent-error" : undefined}
                    onChange={(event) => {
                      updateField("consent", event.target.checked);
                      if (fieldErrors.consent) {
                        setFieldErrors((prev) => ({ ...prev, consent: undefined }));
                      }
                    }}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-line-strong accent-accent"
                  />
                  <span>
                    {form.consentPrefix}
                    <Link
                      href="/chinh-sach-bao-mat"
                      className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      {form.consentLinkText}
                    </Link>
                    {form.consentSuffix}
                  </span>
                </label>
                {fieldErrors.consent && (
                  <p id="lead-consent-error" className="mt-1.5 text-sm-scale text-error">
                    {fieldErrors.consent}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-error/50 bg-canvas px-4 py-3 text-sm-scale text-error"
                >
                  {submitError}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm-scale text-fg-3">{form.requiredHint}</span>
                <button
                  ref={submitButtonRef}
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm-scale font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover disabled:opacity-60"
                >
                  <span>{isSubmitting ? form.submittingButton : form.submitButton}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <ConfirmSubmitDialog
        open={dialogOpen}
        isSubmitting={isSubmitting}
        draft={draft}
        dict={dict}
        onCancel={handleCancelDialog}
        onConfirm={handleConfirmSubmit}
      />
    </section>
  );
}
