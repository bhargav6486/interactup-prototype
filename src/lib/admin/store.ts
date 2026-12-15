import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { COLLECTIONS } from "./registry";
import { getRecordKey } from "./types";
import type {
  AdminRecord,
  AuditAction,
  AuditEntry,
  CollectionMeta,
  CollectionName,
  CollectionSnapshotPayload,
} from "./types";
import { asAdminRecord } from "./types";

const STORE_VERSION = 1;
const MAX_IMPORT_RECORDS = 500;

export class StoreError extends Error {
  constructor(
    message: string,
    readonly code: "INVALID" | "CONFLICT" | "NOT_FOUND"
  ) {
    super(message);
    this.name = "StoreError";
  }
}

interface StoredFile {
  version: number;
  collection: CollectionName;
  updatedAt: string;
  updatedBy: string;
  items: unknown[];
  audit: Record<string, AuditEntry>;
}

export interface CollectionSnapshot {
  collection: CollectionName;
  items: unknown[];
  meta: CollectionMeta;
  audit: Record<string, AuditEntry>;
}

const VALID_AUDIT_ACTIONS: readonly AuditAction[] = [
  "create",
  "update",
  "delete",
  "import",
  "reset",
];

/**
 * Local fallback backend: admin data lives outside public/ in a JSON file per
 * collection. Configure with ADMIN_DATA_DIR (resolved relative to the process
 * cwd). Only used when the KV backend is not configured.
 */
function getDataDir(): string {
  const configured = process.env.ADMIN_DATA_DIR?.trim();
  const dir = configured
    ? path.resolve(/* turbopackIgnore: true */ process.cwd(), configured)
    : path.join(process.cwd(), ".data", "admin");

  const publicDir = path.resolve(process.cwd(), "public");
  const relativeToPublic = path.relative(publicDir, dir);
  if (
    relativeToPublic === "" ||
    (!relativeToPublic.startsWith("..") && !path.isAbsolute(relativeToPublic))
  ) {
    throw new Error("ADMIN_DATA_DIR must not be inside public/.");
  }
  return dir;
}

function collectionFilePath(collection: CollectionName): string {
  return path.join(getDataDir(), `${collection}.json`);
}

// ---------------------------------------------------------------------------
// Storage backend
//
// Production stores content in Upstash Redis over its REST API: no client
// dependency, no connection pool, and it works from serverless where the
// filesystem is read-only and ephemeral. Without KV_REST_API_* (or Upstash's
// own UPSTASH_REDIS_REST_*) the original JSON file store under .data/admin is
// used, which local dev and the seed-fallback path rely on.
// ---------------------------------------------------------------------------

const KV_PREFIX = "interactup:content:v1";

/**
 * Short memo for repeated reads. src/proxy.ts reads "initiatives" on every
 * /initiatives/:slug request, which used to be a local file read and becomes a
 * network hop once KV is configured. Every write below clears the entry.
 */
const memo = new Map<string, { at: number; value: unknown }>();

function kvConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

function kvKey(collection: CollectionName): string {
  return `${KV_PREFIX}:${collection}`;
}

async function kvCommand(command: (string | number)[]): Promise<unknown> {
  const config = kvConfig();
  if (!config) throw new Error("KV is not configured.");
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV request failed with ${res.status}.`);
  const payload = (await res.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}

/** Raw document text, or null when the collection has never been written. */
async function readRaw(collection: CollectionName): Promise<string | null> {
  if (kvConfig()) {
    const value = await kvCommand(["GET", kvKey(collection)]);
    return typeof value === "string" ? value : null;
  }
  try {
    return await fs.readFile(collectionFilePath(collection), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function writeRaw(collection: CollectionName, text: string): Promise<void> {
  memo.delete(collection);
  if (kvConfig()) {
    await kvCommand(["SET", kvKey(collection), text]);
    return;
  }
  const dir = getDataDir();
  await fs.mkdir(dir, { recursive: true, mode: 0o700 });
  const target = collectionFilePath(collection);
  const temp = `${target}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temp, text, { encoding: "utf8", mode: 0o600 });
    await fs.rename(temp, target);
  } catch (error) {
    await fs.rm(temp, { force: true }).catch(() => undefined);
    throw error;
  }
}

async function removeRaw(collection: CollectionName): Promise<void> {
  memo.delete(collection);
  if (kvConfig()) {
    await kvCommand(["DEL", kvKey(collection)]);
    return;
  }
  await fs.rm(collectionFilePath(collection), { force: true });
}

function cloneSeed(collection: CollectionName): unknown[] {
  return structuredClone(Array.from(COLLECTIONS[collection].seed));
}

function seedEnvelope(collection: CollectionName): StoredFile {
  return {
    version: STORE_VERSION,
    collection,
    updatedAt: "",
    updatedBy: "",
    items: cloneSeed(collection),
    audit: {},
  };
}

function sanitizeAudit(raw: unknown): Record<string, AuditEntry> {
  const audit: Record<string, AuditEntry> = {};
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return audit;
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) continue;
    const entry = value as Record<string, unknown>;
    if (
      typeof entry.action === "string" &&
      (VALID_AUDIT_ACTIONS as readonly string[]).includes(entry.action) &&
      typeof entry.at === "string" &&
      typeof entry.by === "string"
    ) {
      audit[key] = { action: entry.action as AuditAction, at: entry.at, by: entry.by };
    }
  }
  return audit;
}

/** Validate every stored record with the same rules used for admin writes. */
function validateStoredItems(collection: CollectionName, items: unknown[]): unknown[] {
  const definition = COLLECTIONS[collection];
  const accepted: unknown[] = [];
  for (let index = 0; index < items.length; index += 1) {
    const result = definition.validate(items[index], { items: accepted });
    if (!result.ok) {
      throw new StoreError(
        `Stored data for "${collection}" is invalid at record ${index + 1}.`,
        "INVALID"
      );
    }
    accepted.push(result.value);
  }
  return accepted;
}

async function readStoredFile(collection: CollectionName): Promise<StoredFile | null> {
  const raw = await readRaw(collection);
  if (raw === null) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new StoreError(`Stored data for "${collection}" is not valid JSON.`, "INVALID");
  }
  const file = asAdminRecord(parsed);
  if (
    file.version !== STORE_VERSION ||
    file.collection !== collection ||
    !Array.isArray(file.items)
  ) {
    throw new StoreError(`Stored data for "${collection}" has an unexpected format.`, "INVALID");
  }

  const items = validateStoredItems(collection, file.items);
  return {
    version: STORE_VERSION,
    collection,
    updatedAt: typeof file.updatedAt === "string" ? file.updatedAt : "",
    updatedBy: typeof file.updatedBy === "string" ? file.updatedBy : "",
    items,
    audit: sanitizeAudit(file.audit),
  };
}

async function writeStoredFile(collection: CollectionName, data: StoredFile): Promise<void> {
  await writeRaw(collection, `${JSON.stringify(data, null, 2)}\n`);
}

function toSnapshot(collection: CollectionName, file: StoredFile): CollectionSnapshot {
  return {
    collection,
    items: file.items,
    meta: {
      source: "store",
      itemCount: file.items.length,
      updatedAt: file.updatedAt || null,
      updatedBy: file.updatedBy || null,
    },
    audit: file.audit,
  };
}

function seedSnapshot(collection: CollectionName): CollectionSnapshot {
  const items = cloneSeed(collection);
  return {
    collection,
    items,
    meta: {
      source: "seed",
      itemCount: items.length,
      updatedAt: null,
      updatedBy: null,
    },
    audit: {},
  };
}

// Serialize writes per collection in this process. Cross-instance races are not
// prevented: there is a single admin user, so read-modify-write is acceptable
// and optimistic locking is deliberately not built.
const locks = new Map<CollectionName, Promise<unknown>>();

function withCollectionLock<T>(collection: CollectionName, task: () => Promise<T>): Promise<T> {
  const previous = locks.get(collection) ?? Promise.resolve();
  const run = previous.then(task, task);
  locks.set(
    collection,
    run.then(
      () => undefined,
      () => undefined
    )
  );
  return run;
}

/**
 * Read a collection. Public readers use strict=false so a damaged override file
 * never takes the public site down; admin readers use strict=true.
 */
export async function getSnapshot(
  collection: CollectionName,
  options: { strict?: boolean } = {}
): Promise<CollectionSnapshot> {
  try {
    const file = await readStoredFile(collection);
    if (!file) return seedSnapshot(collection);
    return toSnapshot(collection, file);
  } catch (error) {
    if (options.strict) throw error;
    console.error(`[content] Falling back to seed data for "${collection}":`, error);
    return seedSnapshot(collection);
  }
}

export async function getItems<T>(collection: CollectionName): Promise<T[]> {
  const snapshot = await getSnapshot(collection);
  return snapshot.items as T[];
}

/**
 * Memoised read for repeated, latency-sensitive callers. Currently only
 * src/proxy.ts, which resolves /initiatives/:slug before streaming starts.
 * Admin and public page reads deliberately keep using the uncached path.
 */
export async function getItemsCached<T>(
  collection: CollectionName,
  ttlMs = 30_000
): Promise<T[]> {
  const hit = memo.get(collection);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T[];
  const items = await getItems<T>(collection);
  memo.set(collection, { at: Date.now(), value: items });
  return items;
}

export function toAdminPayload(snapshot: CollectionSnapshot): CollectionSnapshotPayload {
  return {
    ok: true,
    collection: snapshot.collection,
    items: snapshot.items.map((item) => ({ ...asAdminRecord(item) }) as AdminRecord),
    meta: snapshot.meta,
    audit: snapshot.audit,
  };
}

export async function getAdminSnapshot(collection: CollectionName): Promise<CollectionSnapshot> {
  return getSnapshot(collection, { strict: true });
}

export function validateCollectionItems(
  collection: CollectionName,
  rawItems: unknown[]
):
  | { ok: true; items: unknown[] }
  | { ok: false; errors: Record<string, string> } {
  if (rawItems.length > MAX_IMPORT_RECORDS) {
    return {
      ok: false,
      errors: { _form: `A collection can hold at most ${MAX_IMPORT_RECORDS} records.` },
    };
  }
  const definition = COLLECTIONS[collection];
  const accepted: unknown[] = [];
  const errors: Record<string, string> = {};
  for (let index = 0; index < rawItems.length; index += 1) {
    const result = definition.validate(rawItems[index], { items: accepted });
    if (!result.ok) {
      for (const [field, message] of Object.entries(result.errors)) {
        errors[`[${index}].${field}`] = message;
      }
      continue;
    }
    accepted.push(result.value);
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, items: accepted };
}

export async function createRecord(
  collection: CollectionName,
  value: unknown,
  adminId: string
): Promise<CollectionSnapshot> {
  return withCollectionLock(collection, async () => {
    const file = (await readStoredFile(collection)) ?? seedEnvelope(collection);
    const key = getRecordKey(collection, value);
    if (!key) throw new StoreError("Record key is missing.", "INVALID");
    if (file.items.some((item) => getRecordKey(collection, item) === key)) {
      throw new StoreError(`"${key}" already exists.`, "CONFLICT");
    }
    const at = new Date().toISOString();
    file.items.push(value);
    file.updatedAt = at;
    file.updatedBy = adminId;
    file.audit[key] = { action: "create", at, by: adminId };
    await writeStoredFile(collection, file);
    return toSnapshot(collection, file);
  });
}

export async function updateRecord(
  collection: CollectionName,
  currentKey: string,
  value: unknown,
  adminId: string
): Promise<CollectionSnapshot> {
  return withCollectionLock(collection, async () => {
    // Seed data has no file on disk yet; start from the seed so the first edit
    // or delete creates the stored override instead of failing.
    const file = (await readStoredFile(collection)) ?? seedEnvelope(collection);
    const index = file.items.findIndex((item) => getRecordKey(collection, item) === currentKey);
    if (index === -1) throw new StoreError("Record not found.", "NOT_FOUND");
    const nextKey = getRecordKey(collection, value);
    if (!nextKey) throw new StoreError("Record key is missing.", "INVALID");
    if (
      nextKey !== currentKey &&
      file.items.some((item) => getRecordKey(collection, item) === nextKey)
    ) {
      throw new StoreError(`"${nextKey}" already exists.`, "CONFLICT");
    }
    const at = new Date().toISOString();
    file.items[index] = value;
    if (nextKey !== currentKey) delete file.audit[currentKey];
    file.audit[nextKey] = { action: "update", at, by: adminId };
    file.updatedAt = at;
    file.updatedBy = adminId;
    await writeStoredFile(collection, file);
    return toSnapshot(collection, file);
  });
}

export async function deleteRecord(
  collection: CollectionName,
  key: string,
  adminId: string
): Promise<CollectionSnapshot> {
  return withCollectionLock(collection, async () => {
    const file = (await readStoredFile(collection)) ?? seedEnvelope(collection);
    const index = file.items.findIndex((item) => getRecordKey(collection, item) === key);
    if (index === -1) throw new StoreError("Record not found.", "NOT_FOUND");
    const at = new Date().toISOString();
    file.items.splice(index, 1);
    file.audit[key] = { action: "delete", at, by: adminId };
    file.updatedAt = at;
    file.updatedBy = adminId;
    await writeStoredFile(collection, file);
    return toSnapshot(collection, file);
  });
}

export async function replaceRecords(
  collection: CollectionName,
  items: unknown[],
  adminId: string,
  action: "import" | "reset" = "import"
): Promise<CollectionSnapshot> {
  return withCollectionLock(collection, async () => {
    const at = new Date().toISOString();
    const audit: Record<string, AuditEntry> = {};
    for (const item of items) {
      const key = getRecordKey(collection, item);
      if (key) audit[key] = { action, at, by: adminId };
    }
    const file: StoredFile = {
      version: STORE_VERSION,
      collection,
      updatedAt: at,
      updatedBy: adminId,
      items,
      audit,
    };
    await writeStoredFile(collection, file);
    return toSnapshot(collection, file);
  });
}

export async function resetCollection(collection: CollectionName): Promise<CollectionSnapshot> {
  return withCollectionLock(collection, async () => {
    await removeRaw(collection);
    return seedSnapshot(collection);
  });
}

export function isStoreError(error: unknown): error is StoreError {
  return error instanceof StoreError;
}

export const MAX_BODY_BYTES = 100_000;
export const MAX_IMPORT_BODY_BYTES = 1_000_000;
