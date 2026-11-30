import crypto from "crypto";

const SCRYPT_PREFIX = "scrypt$";

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, salt, 64).toString("hex");
  return `${SCRYPT_PREFIX}${salt}$${derived}`;
}

export function verifyPassword(plain: string, stored: string): { valid: boolean; needsRehash: boolean } {
  if (!plain || !stored) {
    return { valid: false, needsRehash: false };
  }

  if (stored.startsWith(SCRYPT_PREFIX)) {
    const parts = stored.split("$");
    if (parts.length !== 3) return { valid: false, needsRehash: false };
    const [, salt, hexHash] = parts;
    const derived = crypto.scryptSync(plain, salt, 64);
    const storedBuf = Buffer.from(hexHash, "hex");
    if (derived.length !== storedBuf.length) {
      return { valid: false, needsRehash: false };
    }
    return { valid: crypto.timingSafeEqual(derived, storedBuf), needsRehash: false };
  }

  // Legacy plaintext compatibility: constant-time compare and flag for immediate rehash
  const a = Buffer.from(plain, "utf-8");
  const b = Buffer.from(stored, "utf-8");
  if (a.length !== b.length) {
    return { valid: false, needsRehash: false };
  }
  const match = crypto.timingSafeEqual(a, b);
  return { valid: match, needsRehash: match };
}
