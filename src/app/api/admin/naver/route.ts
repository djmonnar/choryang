import { NextResponse } from "next/server";
import { setAdminSession } from "@/lib/auth/admin-session";
import { getSessionPayload } from "@/lib/auth/session";
import { findAdminDocIdForUser } from "@/services/admin-users.service";
import { getUserById } from "@/services/users.service";

/**
 * 네이버 계정으로 관리자 로그인.
 * 네이버 로그인이 안 되어 있으면 네이버 로그인 뒤 이 주소로 돌아오고,
 * 로그인한 계정이 Firestore admins 명단에 있으면 관리자 세션을 만들어 /admin으로 보냅니다.
 */
export async function GET(request: Request) {
  const payload = await getSessionPayload();
  if (!payload) {
    const login = new URL("/api/auth/naver/login", request.url);
    login.searchParams.set("returnTo", "/api/admin/naver");
    return NextResponse.redirect(login);
  }

  try {
    const user = await getUserById(payload.userId);
    if (!user) {
      const login = new URL("/api/auth/naver/login", request.url);
      login.searchParams.set("returnTo", "/api/admin/naver");
      return NextResponse.redirect(login);
    }

    const adminDocId = await findAdminDocIdForUser(user);
    if (!adminDocId) return NextResponse.redirect(new URL("/admin/login?naver=not-admin", request.url));

    await setAdminSession(user.email || user.name || user.id, { via: "naver", userId: user.id, adminDocId });
    return NextResponse.redirect(new URL("/admin", request.url));
  } catch (error) {
    console.error("Naver admin login failed", error);
    return NextResponse.redirect(new URL("/admin/login?naver=error", request.url));
  }
}
