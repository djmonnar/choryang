import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/admin-session";
import { openRoomsAdmin } from "@/services/admin-catalog.service";

export async function POST(request: Request) {
  const admin = await requireAdminSession();
  if (!admin.ok) return admin.response;

  try {
    const input = (await request.json()) as { roomIds?: string[]; startDate: string; endDate: string };
    return NextResponse.json({ result: await openRoomsAdmin(input) });
  } catch (error) {
    console.error("Failed to open rooms", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "객실 예약을 열지 못했습니다." },
      { status: 400 },
    );
  }
}
