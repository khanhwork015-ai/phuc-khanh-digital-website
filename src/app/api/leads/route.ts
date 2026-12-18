import { NextResponse, type NextRequest } from "next/server";
import { leadsRateLimiter } from "@/server/leads/rate-limit";
import { defaultLeadRepository } from "@/server/leads/repository";
import { leadPayloadSchema } from "@/server/leads/schema";

const MAX_BODY_BYTES = 16 * 1024;
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0"
};

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "local";
}

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "PAYLOAD_TOO_LARGE" },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = leadsRateLimiter.check(clientIp);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED" },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds)
        }
      }
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "INVALID_BODY" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "PAYLOAD_TOO_LARGE" },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "INVALID_JSON" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const parsed = leadPayloadSchema.safeParse(jsonBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "VALIDATION_ERROR", fields: fieldErrors },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (parsed.data.companyFax.trim().length > 0) {
    return NextResponse.json(
      { leadId: "lead_accepted", status: "received" },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const result = await defaultLeadRepository.createOrGetByIdempotency(parsed.data);
    return NextResponse.json(
      { leadId: result.leadId, status: result.status },
      {
        status: result.duplicate ? 200 : 201,
        headers: NO_STORE_HEADERS
      }
    );
  } catch {
    return NextResponse.json(
      { error: "STORAGE_UNAVAILABLE" },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }
}
