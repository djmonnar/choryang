import "server-only";

import { cookies } from "next/headers";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdminDocActive } from "@/services/admin-users.service";

const adminSessionCookieName = "choryang_admin_session";
const maxAge = 60 * 60 * 8;

interface AdminSessionPayload {
  email: string;
  role: "admin";
  exp: number;
  /** naver: Firestore admins 컬렉션에 등록된 네이버 계정 / secret: ADMIN_SECRET·ADMIN_EMAIL 로그인 */
  via?: "naver" | "secret";
  userId?: string;
  adminDocId?: string;
}

/**
 * 관리자 쿠키 서명 키. ADMIN_SECRET이 없으면 이미 운영에 있는 로그인 세션 비밀키(AUTH_SESSION_SECRET 또는
 * NAVER_CLIENT_SECRET)를 씁니다. 회원 쿠키를 관리자 쿠키로 바꿔 쓸 수 없도록 용도별로 키를 분리합니다.
 */
function getAdminSigningKey() {
  const base = process.env.ADMIN_SECRET || process.env.AUTH_SESSION_SECRET || process.env.NAVER_CLIENT_SECRET;
  if (!base) {
    if (process.env.NODE_ENV === "production") {
      console.error("[Admin Auth] Missing ADMIN_SECRET / AUTH_SESSION_SECRET / NAVER_CLIENT_SECRET");
      throw new Error("관리자 세션 서명 키가 설정되지 않았습니다.");
    }
    return createHmac("sha256", "choryang-dev-session-secret").update("admin-session").digest();
  }
  return createHmac("sha256", base).update("admin-session").digest();
}

function sign(value: string) {
  return createHmac("sha256", getAdminSigningKey()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function encodeSession(payload: AdminSessionPayload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body)}`;
}

function decodeSession(value?: string): AdminSessionPayload | null {
  if (!value) return null;
  const [body, signature] = value.split(".");
  if (!body || !signature || !safeEqual(signature, sign(body))) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as AdminSessionPayload;
    if (payload.role !== "admin" || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  };
}

export async function setAdminSession(
  email: string,
  options: { via?: AdminSessionPayload["via"]; userId?: string; adminDocId?: string } = {},
) {
  const cookieStore = await cookies();
  cookieStore.set(
    adminSessionCookieName,
    encodeSession({
      email,
      role: "admin",
      exp: Date.now() + maxAge * 1000,
      via: options.via ?? "secret",
      userId: options.userId,
      adminDocId: options.adminDocId,
    }),
    {
      ...cookieOptions(),
      maxAge,
    },
  );
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(adminSessionCookieName, "", {
    ...cookieOptions(),
    maxAge: 0,
  });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const payload = decodeSession(cookieStore.get(adminSessionCookieName)?.value);
  if (!payload) return null;
  // 네이버 관리자는 Firestore admins 문서가 지워지거나 disabled 되면 바로 권한이 빠집니다.
  if (payload.via === "naver" && !(payload.adminDocId && (await isAdminDocActive(payload.adminDocId)))) return null;
  return payload;
}

export async function requireAdminSession() {
  const session = await getAdminSession().catch((error) => {
    console.error("[Admin Auth] Failed to read admin session", error);
    return null;
  });
  if (!session) {
    return {
      ok: false as const,
      response: NextResponse.json({ error: "관리자 인증이 필요합니다." }, { status: 401 }),
    };
  }
  return { ok: true as const, session };
}

/** ADMIN_SECRET(또는 ADMIN_EMAIL + ADMIN_PASSWORD_HASH)이 Vercel에 있을 때만 쓰는 예비 로그인 */
export function verifyAdminCredentials(input: { email?: string; password?: string; secret?: string }) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (adminSecret && input.secret && safeEqual(input.secret, adminSecret)) return true;

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !adminPasswordHash) return false;

  if (!input.email || !input.password || input.email !== adminEmail) return false;
  const inputHash = createHash("sha256").update(input.password).digest("hex");
  return safeEqual(inputHash, adminPasswordHash);
}
