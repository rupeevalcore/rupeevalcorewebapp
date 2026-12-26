import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// A short-lived, non-identifying receipt issued only after registration is saved.
// It deliberately contains no name, phone, email, sheet reference or quiz answers.
const TTL_MS = 2 * 60 * 60 * 1000;
const PREFIX = "rvc-assessment-session-v1.";

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(PREFIX + payload).digest("base64url");
}

export function issueAssessmentSession(stage: string, secret: string, now = Date.now()): string {
  const payload = Buffer.from(JSON.stringify([stage, now + TTL_MS, randomBytes(12).toString("base64url")])).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyAssessmentSession(ticket: string, secret: string, now = Date.now()): string | null {
  if (ticket.length > 512 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(ticket)) return null;
  const [payload, signature] = ticket.split(".");
  try {
    const actual = Buffer.from(signature, "ascii"), expected = Buffer.from(sign(payload, secret), "ascii");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!Array.isArray(parsed) || parsed.length !== 3 || typeof parsed[0] !== "string" ||
        !Number.isSafeInteger(parsed[1]) || parsed[1] <= now || parsed[1] > now + TTL_MS ||
        typeof parsed[2] !== "string" || !/^[A-Za-z0-9_-]{16}$/.test(parsed[2])) return null;
    return parsed[0];
  } catch { return null; }
}
