import { describe, expect, it } from "vitest";
import { normalizePhoneVN, validateLead } from "@/server/validation";

const base = {
  phone: "0886 684 778",
  service: "business",
  locale: "vi",
  consent: true,
  idempotencyKey: "3b241101-e2bb-4255-8caf-4136c566a962",
};

describe("normalizePhoneVN", () => {
  it("chuẩn hoá số di động VN và +84", () => {
    expect(normalizePhoneVN("0886 684 778")).toBe("+84886684778");
    expect(normalizePhoneVN("+84 886-684-778")).toBe("+84886684778");
    expect(normalizePhoneVN("0886.684.778")).toBe("+84886684778");
  });
  it("từ chối số sai", () => {
    expect(normalizePhoneVN("12345")).toBeNull();
    expect(normalizePhoneVN("abc0886684778")).toBeNull();
    expect(normalizePhoneVN("0000000000")).toBeNull();
  });
});

describe("validateLead", () => {
  it("chấp nhận dữ liệu tối thiểu", () => {
    const r = validateLead(base);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.phoneE164).toBe("+84886684778");
  });
  it("bắt buộc consent", () => {
    const r = validateLead({ ...base, consent: false });
    expect(r).toEqual({ ok: false, fields: { consent: "invalid" } });
  });
  it("báo required khi thiếu phone", () => {
    const { phone: _p, ...rest } = base;
    const r = validateLead(rest);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fields.phone).toBe("required");
  });
  it("từ chối URL không phải http/https", () => {
    const r = validateLead({ ...base, websiteUrl: "javascript:alert(1)" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fields.websiteUrl).toBe("invalid");
  });
  it("báo required cho enum thiếu và gộp lỗi phone", () => {
    const r = validateLead({ phone: "1" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fields).toMatchObject({ service: "required", locale: "required", consent: "required", idempotencyKey: "required", phone: "invalid" });
  });
  it("báo too_long", () => {
    const r = validateLead({ ...base, message: "x".repeat(2001) });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.fields.message).toBe("too_long");
  });
  it("bỏ attribution ngoài allowlist", () => {
    const r = validateLead({ ...base, attribution: { utm_source: "fb", email: "a@b.c" } });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.attribution).toEqual({ utm_source: "fb" });
  });
});
