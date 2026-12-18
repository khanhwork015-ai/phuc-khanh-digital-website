import { z } from "zod";
import { parsePhoneNumberFromString } from "libphonenumber-js";

export const SERVICES = ["business", "landing", "catalog", "unsure"] as const;
export const LOCALES = ["vi", "en"] as const;
export const MAX_BODY_BYTES = 16 * 1024;
export const CONSENT_VERSION = "privacy-draft-2026-12-17"; // Đổi khi PO duyệt bản chính thức (messages/privacy.ts)

const utm = z.string().trim().max(100).optional();

export const leadInputSchema = z.object({
  name: z.string().trim().max(100).optional().default(""),
  phone: z.string().trim().min(1).max(32),
  websiteUrl: z
    .string()
    .trim()
    .max(2048)
    .optional()
    .default("")
    .refine((v) => v === "" || /^https?:\/\/[^\s]+$/i.test(v), "invalid"),
  service: z.enum(SERVICES),
  message: z.string().trim().max(2000).optional().default(""),
  locale: z.enum(LOCALES),
  consent: z.literal(true),
  idempotencyKey: z.uuid({ version: "v4" }),
  company: z.string().optional().default(""), // honeypot
  attribution: z
    .object({
      utm_source: utm,
      utm_medium: utm,
      utm_campaign: utm,
      utm_content: utm,
      utm_term: utm,
    })
    .strip()
    .optional(),
});

export type LeadInput = z.infer<typeof leadInputSchema>;
export type FieldErrorCode = "required" | "invalid" | "too_long";

/** Chuẩn hoá số điện thoại VN về E.164; trả null nếu không hợp lệ. */
export function normalizePhoneVN(raw: string): string | null {
  const cleaned = raw.replace(/[\s.\-()]/g, "");
  if (!/^\+?\d{8,15}$/.test(cleaned)) return null;
  const parsed = parsePhoneNumberFromString(cleaned, "VN");
  if (!parsed || !parsed.isValid()) return null;
  return parsed.number;
}

function codeFor(issue: z.core.$ZodIssue, raw: Record<string, unknown>): FieldErrorCode {
  if (issue.code === "too_big") return "too_long";
  const key = issue.path[0];
  const value = typeof key === "string" ? raw[key] : undefined;
  if (value === undefined || value === null || value === "") return "required";
  if (issue.code === "too_small") return "required";
  return "invalid";
}

export type ValidationResult =
  | { ok: true; data: LeadInput & { phoneE164: string } }
  | { ok: false; fields: Record<string, FieldErrorCode> };

export function validateLead(input: unknown): ValidationResult {
  const parsed = leadInputSchema.safeParse(input);
  const fields: Record<string, FieldErrorCode> = {};
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "_");
      if (!fields[key]) fields[key] = codeFor(issue, raw);
    }
    // Báo luôn lỗi số điện thoại để người dùng sửa một lần.
    const rawPhone = raw.phone;
    if (!fields.phone && typeof rawPhone === "string" && rawPhone.trim() && !normalizePhoneVN(rawPhone)) {
      fields.phone = "invalid";
    }
    return { ok: false, fields };
  }
  const phoneE164 = normalizePhoneVN(parsed.data.phone);
  if (!phoneE164) return { ok: false, fields: { phone: "invalid" } };
  return { ok: true, data: { ...parsed.data, phoneE164 } };
}
