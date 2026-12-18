import { z } from "zod";

const VN_PHONE_REGEX = /^(?:0|\+84)(?:3|5|7|8|9)\d{8}$/;

export function normalizeVietnamPhone(raw: string): string {
  const cleaned = raw.trim().replace(/[\s.\-()]/g, "");
  if (cleaned.startsWith("84") && cleaned.length === 11) {
    return `+${cleaned}`;
  }
  return cleaned;
}

export function isValidVietnamPhone(raw: string): boolean {
  const normalized = normalizeVietnamPhone(raw);
  return VN_PHONE_REGEX.test(normalized);
}

export function isSafeHttpUrl(raw: string): boolean {
  if (raw.length > 2048) {
    return false;
  }
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export const leadPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .max(100, "NAME_TOO_LONG")
    .optional()
    .default(""),
  phone: z
    .string()
    .trim()
    .min(1, "PHONE_REQUIRED")
    .transform((val) => normalizeVietnamPhone(val))
    .refine((val) => VN_PHONE_REGEX.test(val), {
      message: "PHONE_INVALID"
    }),
  websiteUrl: z
    .string()
    .trim()
    .max(2048, "WEBSITE_TOO_LONG")
    .optional()
    .default("")
    .refine((val) => val === "" || isSafeHttpUrl(val), {
      message: "WEBSITE_INVALID"
    }),
  service: z.enum(["business", "landing", "catalog", "unsure"]),
  message: z
    .string()
    .trim()
    .max(2000, "MESSAGE_TOO_LONG")
    .optional()
    .default(""),
  locale: z.enum(["vi", "en"]),
  consent: z.literal(true, {
    errorMap: () => ({ message: "CONSENT_REQUIRED" })
  }),
  idempotencyKey: z.string().uuid("IDEMPOTENCY_INVALID"),
  companyFax: z.string().max(200).optional().default("")
});

export type LeadPayloadInput = z.input<typeof leadPayloadSchema>;
export type ValidatedLeadPayload = z.output<typeof leadPayloadSchema>;
