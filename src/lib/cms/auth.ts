import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

const COOKIE = "smm_admin";
const MAX_AGE = 60 * 60 * 24 * 14;
export const MIN_PASSWORD = 12;

const password = () => {
  const p = process.env.ADMIN_PASSWORD ?? "";
  return p.length >= MIN_PASSWORD ? p : null;
};

export const isPasswordReady = () => password() !== null;

/** The signing key comes from the password, so changing the password signs everyone out. */
let key: { from: string; value: Buffer } | null = null;
function signingKey(from: string) {
  if (key?.from !== from) key = { from, value: scryptSync(from, "smm-admin-session-v1", 32) };
  return key.value;
}

const sign = (payload: string, from: string) => createHmac("sha256", signingKey(from)).update(payload).digest("base64url");

function safeEqual(a: string, b: string) {
  const x = createHmac("sha256", "compare").update(a).digest();
  const y = createHmac("sha256", "compare").update(b).digest();
  return timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  const p = password();
  return p !== null && safeEqual(input, p);
}

export async function startSession() {
  const p = password();
  if (!p) throw new Error("ADMIN_PASSWORD is not set.");
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, p)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isSignedIn() {
  await connection();
  const token = (await cookies()).get(COOKIE)?.value;
  const p = password();
  if (!token || !p) return false;
  const [expires, signature] = token.split(".");
  return Boolean(signature) && safeEqual(signature, sign(expires, p)) && Number(expires) > Date.now();
}

/** Every admin page and action calls this first. */
export async function requireAdmin() {
  if (!(await isSignedIn())) redirect("/admin/login");
}
