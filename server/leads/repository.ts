import { randomUUID } from "node:crypto";

export type LeadRecord = {
  id: string;
  createdAt: string;
  name: string;
  phoneE164: string;
  websiteUrl: string;
  service: string;
  message: string;
  locale: string;
  consentAt: string;
  consentVersion: string;
  attribution: Record<string, string | undefined> | null;
  status: "new";
  idempotencyKey: string;
};

export type NewLead = Omit<LeadRecord, "id" | "createdAt" | "status">;

export type OutboxRecord = {
  id: string;
  leadId: string;
  state: "pending";
  attempts: number;
  nextRetryAt: string;
};

export type SaveResult = { lead: LeadRecord; duplicate: boolean };

/**
 * Hợp đồng lưu trữ. Ghi lead + outbox phải nguyên tử.
 * Bản production (PostgreSQL) sẽ triển khai interface này trong một transaction (ADR-001).
 */
export interface LeadRepository {
  save(lead: NewLead): Promise<SaveResult>;
}

/** Chỉ dùng cho dev/test — mất dữ liệu khi khởi động lại, KHÔNG dùng production. */
export class InMemoryLeadRepository implements LeadRepository {
  readonly leads = new Map<string, LeadRecord>();
  readonly outbox: OutboxRecord[] = [];
  private byKey = new Map<string, string>();

  async save(input: NewLead): Promise<SaveResult> {
    const existingId = this.byKey.get(input.idempotencyKey);
    if (existingId) return { lead: this.leads.get(existingId)!, duplicate: true };
    const now = new Date().toISOString();
    const lead: LeadRecord = { ...input, id: randomUUID(), createdAt: now, status: "new" };
    this.leads.set(lead.id, lead);
    this.byKey.set(input.idempotencyKey, lead.id);
    this.outbox.push({ id: randomUUID(), leadId: lead.id, state: "pending", attempts: 0, nextRetryAt: now });
    return { lead, duplicate: false };
  }
}

let current: LeadRepository | null = null;

export function getLeadRepository(): LeadRepository {
  if (!current) {
    if (process.env.NODE_ENV === "production" && process.env.PKD_ALLOW_MEMORY_STORE !== "true") {
      throw new Error("lead_store_not_configured");
    }
    current = new InMemoryLeadRepository();
  }
  return current;
}

export function setLeadRepository(repo: LeadRepository | null) {
  current = repo;
}
