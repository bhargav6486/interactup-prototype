#!/usr/bin/env node
/**
 * Generate the env values for the /admin console.
 *
 *   node scripts/hash-admin-password.mjs            (prompts without echoing)
 *   node scripts/hash-admin-password.mjs "my pass"  (non-interactive)
 *
 * Outputs ADMIN_PASSWORD_HASH (scrypt$salt$hash) and ADMIN_SESSION_SECRET.
 * The plaintext password is never written anywhere.
 */
import { randomBytes, scryptSync } from "node:crypto";

const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_SALT_BYTES = 16;
const SECRET_BYTES = 32;

function hashPassword(password) {
  const salt = randomBytes(SCRYPT_SALT_BYTES);
  const hash = scryptSync(password, salt, SCRYPT_KEY_LENGTH);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

function readHidden(promptText) {
  return new Promise((resolve, reject) => {
    if (!process.stdin.isTTY) {
      reject(new Error("stdin is not a TTY. Pass the password as an argument instead."));
      return;
    }
    const stdin = process.stdin;
    const stdout = process.stdout;
    let value = "";

    stdout.write(promptText);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    const cleanup = () => {
      stdin.removeListener("data", onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\n");
    };

    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === "\u0003") {
          cleanup();
          reject(new Error("Cancelled."));
          return;
        }
        if (char === "\r" || char === "\n") {
          cleanup();
          resolve(value);
          return;
        }
        if (char === "\u007f" || char === "\b") {
          value = value.slice(0, -1);
          continue;
        }
        value += char;
      }
    };

    stdin.on("data", onData);
  });
}

async function main() {
  const argPassword = process.argv.slice(2).join(" ");
  let password = argPassword;
  if (!password) {
    password = await readHidden("Admin password: ");
    const confirm = await readHidden("Confirm password: ");
    if (password !== confirm) {
      console.error("Passwords do not match.");
      process.exitCode = 1;
      return;
    }
  }
  if (password.length < 12) {
    console.error("Use a password of at least 12 characters.");
    process.exitCode = 1;
    return;
  }
  if (argPassword) {
    console.error("Note: passing the password as an argument may leave it in shell history.\n");
  }

  const hash = hashPassword(password);
  // Next.js expands `$name` in .env files, so escape the `$` separators for
  // .env.local. Hosting dashboards usually accept the unescaped hash.
  const envHash = hash.replace(/\$/g, "\\$");

  console.log("Add these lines to .env.local (never commit them):\n");
  console.log(`ADMIN_ID=your-admin-id`);
  console.log(`ADMIN_PASSWORD_HASH=${envHash}`);
  console.log(`ADMIN_SESSION_SECRET=${randomBytes(SECRET_BYTES).toString("hex")}`);
  console.log(
    "\nThe backslashes escape `$` for Next.js .env files. In a hosting dashboard, paste the hash without the backslashes."
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
