import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "interactup_admin_session";
export const SESSION_TTL_SECONDS = 8 * 60 * 60;
const MIN_SECRET_LENGTH = 32;

interface AdminConfig {
  id: string;
  password?: string;
  passwordHash?: string;
  sessionSecret: string;
}

export interface AdminSession {
  adminId: string;
  issuedAt: number;
  expiresAt: number;
}

interface SessionPayload {
  sub: string;
  iat: number;
  exp: number;
  v: 1;
}

/** Read server-only admin configuration. Returns null when not configured. */
export function getAdminConfig(): AdminConfig | null {
  const id = process.env.ADMIN_ID?.trim();
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();

  if (!id || !sessionSecret || sessionSecret.length < MIN_SECRET_LENGTH) return null;
  if ((!password || password.length === 0) && !passwordHash) return null;

  return {
    id,
    password: password && password.length > 0 ? password : undefined,
    passwordHash: passwordHash || undefined,
    sessionSecret,
  };
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Constant-time string comparison that does not leak length. */
function timingSafeStringEqual(a: string, b: string): boolean {
  return timingSafeEqual(sha256(a), sha256(b));
}

function verifyPassword(password: string, config: AdminConfig): boolean {
  if (config.passwordHash) {
    const separator = config.passwordHash.includes("$") ? "$" : ":";
    const parts = config.passwordHash.split(separator);
    if (parts.length !== 3 || parts[0].toLowerCase() !== "scrypt") return false;
    const salt = Buffer.from(parts[1], "hex");
    const expected = Buffer.from(parts[2], "hex");
    if (salt.length < 16 || expected.length < 32) return false;
    const actual = scryptSync(password, salt, expected.length);
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  }
  if (!config.password) return false;
  warnPlaintextPassword();
  return timingSafeStringEqual(password, config.password);
}

let warnedPlaintext = false;

/** Plaintext ADMIN_PASSWORD is supported for secret managers, but it is weaker. */
function warnPlaintextPassword(): void {
  if (warnedPlaintext) return;
  warnedPlaintext = true;
  console.warn(
    "[admin] ADMIN_PASSWORD is plaintext. Prefer ADMIN_PASSWORD_HASH (run `npm run hash:admin`)."
  );
}

/** Constant-time credential check. Returns false when admin auth is unconfigured. */
export function verifyAdminCredentials(id: string, password: string): boolean {
  const config = getAdminConfig();
  if (!config) return false;
  const idMatches = timingSafeStringEqual(id, config.id);
  const passwordMatches = verifyPassword(password, config);
  return idMatches && passwordMatches;
}

function sign(value: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(value, "utf8").digest();
}

export function createSessionToken(adminId: string, secret: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: adminId,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
    v: 1,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = sign(encoded, secret).toString("base64url");
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string): AdminSession | null {
  const config = getAdminConfig();
  if (!config) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  let provided: Buffer;
  try {
    provided = Buffer.from(parts[1], "base64url");
  } catch {
    return null;
  }
  const expected = sign(parts[0], config.sessionSecret);
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return null;
  }

  let payload: SessionPayload;
  try {
    payload = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8")) as SessionPayload;
  } catch {
    return null;
  }

  const now = Math.floor(Date.now() / 1000);
  if (
    payload.v !== 1 ||
    typeof payload.sub !== "string" ||
    typeof payload.iat !== "number" ||
    typeof payload.exp !== "number" ||
    payload.exp <= now ||
    !timingSafeStringEqual(payload.sub, config.id)
  ) {
    return null;
  }

  return { adminId: payload.sub, issuedAt: payload.iat, expiresAt: payload.exp };
}

/** Read and verify the session cookie server-side. */
export async function getAdminSession(): Promise<AdminSession | null> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function adminCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    // The console never needs to be reached from a cross-site navigation.
    sameSite: "strict" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
