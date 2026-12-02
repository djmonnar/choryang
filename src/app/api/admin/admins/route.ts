import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/admin-session";
import { addAdmin, changeAdmin, listAdmins } from "@/services/admin-users.service";

function errorResponse(error: unknown, fallback: string) {
  console.error(fallback, error);
  return NextResponse.json({ error: error instanceof Error ? error.message : fallback }, { status: 400 });
}

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin.ok) return admin.response;

  try {
    return NextResponse.json({ admins: await listAdmins(), selfId: admin.session.adminDocId ?? null });
  } catch (error) {
    return errorResponse(error, "관리자 명단을 불러오지 못했습니다.");
  }
}

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin.ok) return admin.response;

  try {
    const body = (await request.json()) as { id?: unknown; memo?: unknown };
    return NextResponse.json({ result: await addAdmin({ id: body.id, memo: body.memo }, admin.session.email) });
  } catch (error) {
    return errorResponse(error, "관리자를 추가하지 못했습니다.");
  }
}

export async function PATCH(request: Request) {
  const admin = await requireAdminSession();
  if (!admin.ok) return admin.response;

  try {
    const body = (await request.json()) as { id?: unknown; action?: unknown };
    if (body.action !== "disable" && body.action !== "enable" && body.action !== "delete") {
      throw new Error("알 수 없는 요청입니다.");
    }
    const result = await changeAdmin(
      { id: body.id, action: body.action },
      { email: admin.session.email, adminDocId: admin.session.adminDocId },
    );
    return NextResponse.json({ result });
  } catch (error) {
    return errorResponse(error, "관리자 정보를 바꾸지 못했습니다.");
  }
}
