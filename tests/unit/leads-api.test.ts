import { beforeEach, describe, expect, it } from "vitest";
import { handleLeadPost } from "@/server/leads/handle";
import { InMemoryLeadRepository, setLeadRepository, type LeadRepository } from "@/server/leads/repository";
import { RateLimiter } from "@/server/rate-limit";

const body = (over: Record<string, unknown> = {}) => ({
  phone: "0886684778",
  service: "landing",
  locale: "vi",
  consent: true,
  idempotencyKey: crypto.randomUUID(),
  ...over,
});

const req = (payload: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "10.0.0.1", ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });

let repo: InMemoryLeadRepository;
const limiter = () => new RateLimiter(100, 60_000);

beforeEach(() => {
  repo = new InMemoryLeadRepository();
  setLeadRepository(repo);
});

describe("POST /api/leads", () => {
  it("201 + lưu lead và outbox", async () => {
    const res = await handleLeadPost(req(body()), limiter());
    expect(res.status).toBe(201);
    expect(res.headers.get("cache-control")).toBe("no-store");
    const json = await res.json();
    expect(json.status).toBe("received");
    expect(repo.leads.size).toBe(1);
    expect(repo.outbox).toHaveLength(1);
    expect([...repo.leads.values()][0]!.phoneE164).toBe("+84886684778");
  });

  it("idempotency: cùng key trả 200 và không tạo bản ghi mới", async () => {
    const b = body();
    const l = limiter();
    const r1 = await handleLeadPost(req(b), l);
    const r2 = await handleLeadPost(req(b), l);
    expect(r1.status).toBe(201);
    expect(r2.status).toBe(200);
    expect((await r1.json()).leadId).toBe((await r2.json()).leadId);
    expect(repo.leads.size).toBe(1);
  });

  it("400 với lỗi theo trường, không lộ stack", async () => {
    const res = await handleLeadPost(req(body({ phone: "123" })), limiter());
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "validation", fields: { phone: "invalid" } });
  });

  it("400 với JSON hỏng", async () => {
    const res = await handleLeadPost(req("{oops"), limiter());
    expect(res.status).toBe(400);
  });

  it("415 khi không phải JSON", async () => {
    const res = await handleLeadPost(req(body(), { "content-type": "text/plain" }), limiter());
    expect(res.status).toBe(415);
  });

  it("413 khi body quá lớn", async () => {
    const res = await handleLeadPost(req(body({ message: "x".repeat(20_000) })), limiter());
    expect(res.status).toBe(413);
  });

  it("honeypot: trả 201 nhưng không lưu", async () => {
    const res = await handleLeadPost(req(body({ company: "bot inc" })), limiter());
    expect(res.status).toBe(201);
    expect(repo.leads.size).toBe(0);
  });

  it("429 khi vượt rate limit", async () => {
    const l = new RateLimiter(2, 60_000);
    await handleLeadPost(req(body()), l);
    await handleLeadPost(req(body()), l);
    const res = await handleLeadPost(req(body()), l);
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBeTruthy();
  });

  it("503 khi kho lưu lỗi, không báo thành công", async () => {
    const failing: LeadRepository = { save: async () => { throw new Error("db down"); } };
    setLeadRepository(failing);
    const res = await handleLeadPost(req(body()), limiter());
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "unavailable" });
  });
});
