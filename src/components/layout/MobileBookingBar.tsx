"use client";

import { CalendarCheck, Phone, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { managerPhone } from "@/data/siteSettings";

export function MobileBookingBar() {
  const pathname = usePathname() ?? "/";
  // 관리자 화면에서는 손님용 예약 바가 입력 칸과 버튼을 가리므로 숨깁니다.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-[auto_1fr_1fr] gap-2 rounded-2xl border border-white/70 bg-white/90 p-2 shadow-[0_16px_40px_-14px_rgba(15,46,29,0.55)] backdrop-blur-md sm:hidden">
      <a
        href={`tel:${managerPhone.replace(/-/g, "")}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-leaf-soft text-leaf"
        aria-label={`전화 문의 ${managerPhone}`}
      >
        <Phone className="h-5 w-5" />
      </a>
      <Link
        href="/reservation/check"
        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line text-sm font-bold text-ink"
      >
        <Search className="h-4 w-4" /> 예약조회
      </Link>
      <Link
        href="/reservation"
        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-leaf text-sm font-bold text-white"
      >
        <CalendarCheck className="h-4 w-4" /> 예약신청
      </Link>
    </div>
  );
}
