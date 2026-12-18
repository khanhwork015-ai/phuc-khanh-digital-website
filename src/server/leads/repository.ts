import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ValidatedLeadPayload } from "./schema";

export interface LeadRecord {
  id: string;
  createdAt: string;
  name: string;
  phoneNormalized: string;
  websiteUrl: string;
  service: ValidatedLeadPayload["service"];
  message: string;
  locale: ValidatedLeadPayload["locale"];
  consentAt: string;
  consentVersion: string;
  status: "new";
  idempotencyKey: string;
}

export interface OutboxRecord {
  id: string;
  leadId: string;
  state: "pending";
  attempts: number;
  createdAt: string;
}

export interface CreateLeadResult {
  leadId: string;
  status: "received";
  duplicate: boolean;
}

export interface LeadRepository {
  createOrGetByIdempotency(payload: ValidatedLeadPayload): Promise<CreateLeadResult>;
}

const CONSENT_VERSION = "2026-12-18";

export class FileLeadRepository implements LeadRepository {
  private readonly leadsFile: string;
  private readonly outboxFile: string;
  private readonly dataDir: string;
  private writeQueue: Promise<unknown> = Promise.resolve();

  constructor(dataDir = path.join(process.cwd(), "data")) {
    this.dataDir = dataDir;
    this.leadsFile = path.join(dataDir, "leads.json");
    this.outboxFile = path.join(dataDir, "outbox.json");
  }

  async createOrGetByIdempotency(payload: ValidatedLeadPayload): Promise<CreateLeadResult> {
    const task = this.writeQueue.then(() => this.persist(payload));
    this.writeQueue = task.catch(() => undefined);
    return task;
  }

  private async persist(payload: ValidatedLeadPayload): Promise<CreateLeadResult> {
    await mkdir(this.dataDir, { recursive: true });
    const leads = await this.readJsonArray<LeadRecord>(this.leadsFile);
    const existing = leads.find((item) => item.idempotencyKey === payload.idempotencyKey);
    if (existing) {
      return {
        leadId: existing.id,
        status: "received",
        duplicate: true
      };
    }

    const now = new Date().toISOString();
    const leadId = `lead_${randomUUID()}`;
    const leadRecord: LeadRecord = {
      id: leadId,
      createdAt: now,
      name: payload.name,
      phoneNormalized: payload.phone,
      websiteUrl: payload.websiteUrl,
      service: payload.service,
      message: payload.message,
      locale: payload.locale,
      consentAt: now,
      consentVersion: CONSENT_VERSION,
      status: "new",
      idempotencyKey: payload.idempotencyKey
    };

    const outbox = await this.readJsonArray<OutboxRecord>(this.outboxFile);
    const outboxRecord: OutboxRecord = {
      id: `out_${randomUUID()}`,
      leadId,
      state: "pending",
      attempts: 0,
      createdAt: now
    };

    await this.writeAtomic(this.leadsFile, [...leads, leadRecord]);
    await this.writeAtomic(this.outboxFile, [...outbox, outboxRecord]);

    return {
      leadId,
      status: "received",
      duplicate: false
    };
  }

  private async readJsonArray<T>(filePath: string): Promise<T[]> {
    try {
      const content = await readFile(filePath, "utf8");
      const parsed = JSON.parse(content) as unknown;
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code === "ENOENT") {
        return [];
      }
      throw error;
    }
  }

  private async writeAtomic(filePath: string, data: unknown): Promise<void> {
    const tempPath = `${filePath}.${randomUUID()}.tmp`;
    await writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
    await rename(tempPath, filePath);
  }
}

export const defaultLeadRepository = new FileLeadRepository();
