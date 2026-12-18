import { randomUUID } from "node:crypto";
import { CONSENT_VERSION, MAX_BODY_BYTES, validateLead } from "@/server/validation";
import { getLeadRepository } from "@/server/leads/repository";
import { leadRateLimiter, type RateLimiter } from "@/server/rate-limit";

const JSON_HEADERS = { "Content-Type": "application/json", "Cache-Control": "no-store" };

function json(status: number, body: unknown, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), { status, headers: { ...JSON_HEADERS, ...extra } });
}

function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

function log(event: string, data: Record<string, unknown>) {
  // Không ghi PII: chỉ id, mã lỗi.
  console.info(JSON.stringify({ scope: "leads", event, ...data }));
}

export async function handleLeadPost(req: Request, limiter: RateLimiter = leadRateLimiter): Promise<Response> {
  const ctype = req.headers.get("content-type") ?? "";
  if (!ctype.toLowerCase().startsWith("application/json")) {
    return json(415, { error: "unsupported_media_type" });
  }
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return json(413, { error: "too_large" });

  const rl = limiter.check(clientKey(req));
  if (!rl.ok) {
    log("rate_limited", {});
    return json(429, { error: "rate_limited" }, { "Retry-After": String(rl.retryAfterSec) });
  }

  const raw = await req.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json(413, { error: "too_large" });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "validation", fields: { _: "invalid" } });
  }

  const result = validateLead(body);
  if (!result.ok) {
    log("validation_failed", { fields: Object.keys(result.fields) });
    return json(400, { error: "validation", fields: result.fields });
  }
  const d = result.data;

  if (d.company) {
    // Honeypot: trả như thành công để bot không dò được, không lưu.
    log("honeypot", {});
    return json(201, { leadId: randomUUID(), status: "received" });
  }

  try {
    const { lead, duplicate } = await getLeadRepository().save({
      name: d.name,
      phoneE164: d.phoneE164,
      websiteUrl: d.websiteUrl,
      service: d.service,
      message: d.message,
      locale: d.locale,
      consentAt: new Date().toISOString(),
      consentVersion: CONSENT_VERSION,
      attribution: d.attribution ?? null,
      idempotencyKey: d.idempotencyKey,
    });
    log(duplicate ? "duplicate" : "saved", { leadId: lead.id });
    return json(duplicate ? 200 : 201, { leadId: lead.id, status: "received" });
  } catch (err) {
    log("store_error", { error: err instanceof Error ? err.message : "unknown" });
    return json(503, { error: "unavailable" });
  }
}
