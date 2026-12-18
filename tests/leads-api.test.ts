import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { SlidingWindowRateLimiter } from "../src/server/leads/rate-limit.ts";
import { FileLeadRepository } from "../src/server/leads/repository.ts";
import {
  isSafeHttpUrl,
  isValidVietnamPhone,
  leadPayloadSchema,
  normalizeVietnamPhone
} from "../src/server/leads/schema.ts";

test("phone normalization and Vietnam phone validation", () => {
  assert.equal(normalizeVietnamPhone("0886 684.778"), "0886684778");
  assert.equal(normalizeVietnamPhone("84886684778"), "+84886684778");
  assert.equal(isValidVietnamPhone("0886 684 778"), true);
  assert.equal(isValidVietnamPhone("+84 912 345 678"), true);
  assert.equal(isValidVietnamPhone("12345"), false);
  assert.equal(isValidVietnamPhone("0123456789"), false);
});

test("safe URL check rejects javascript and non-http protocols", () => {
  assert.equal(isSafeHttpUrl("https://phuckhanh.digital"), true);
  assert.equal(isSafeHttpUrl("http://example.com/demo"), true);
  assert.equal(isSafeHttpUrl("javascript:alert(1)"), false);
  assert.equal(isSafeHttpUrl("ftp://example.com"), false);
});

test("leadPayloadSchema validates required fields and consent", () => {
  const valid = leadPayloadSchema.safeParse({
    name: "Minh Tuan",
    phone: "0886 684 778",
    websiteUrl: "https://example.com",
    service: "landing",
    message: "Need a bilingual landing page",
    locale: "vi",
    consent: true,
    idempotencyKey: "11111111-1111-4111-8111-111111111111"
  });
  assert.equal(valid.success, true);

  const missingConsent = leadPayloadSchema.safeParse({
    phone: "0886684778",
    service: "business",
    locale: "en",
    consent: false,
    idempotencyKey: "11111111-1111-4111-8111-111111111111"
  });
  assert.equal(missingConsent.success, false);
});

test("SlidingWindowRateLimiter enforces limit and retry window", () => {
  const limiter = new SlidingWindowRateLimiter(2, 60_000);
  assert.equal(limiter.check("127.0.0.1", 1000).allowed, true);
  assert.equal(limiter.check("127.0.0.1", 2000).allowed, true);
  const blocked = limiter.check("127.0.0.1", 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 58);
  assert.equal(limiter.check("127.0.0.1", 62_000).allowed, true);
});

test("FileLeadRepository creates lead + outbox once per idempotencyKey", async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "pkd-leads-test-"));
  try {
    const repo = new FileLeadRepository(tempDir);
    const parsed = leadPayloadSchema.parse({
      name: "Lan Anh",
      phone: "+84 912 345 678",
      websiteUrl: "",
      service: "catalog",
      message: "Catalog website",
      locale: "vi",
      consent: true,
      idempotencyKey: "22222222-2222-4222-8222-222222222222"
    });

    const first = await repo.createOrGetByIdempotency(parsed);
    assert.equal(first.duplicate, false);
    assert.equal(first.status, "received");

    const second = await repo.createOrGetByIdempotency(parsed);
    assert.equal(second.duplicate, true);
    assert.equal(second.leadId, first.leadId);

    const leadsJson = JSON.parse(await readFile(path.join(tempDir, "leads.json"), "utf8")) as unknown[];
    const outboxJson = JSON.parse(await readFile(path.join(tempDir, "outbox.json"), "utf8")) as unknown[];
    assert.equal(leadsJson.length, 1);
    assert.equal(outboxJson.length, 1);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});
