import Link from "next/link";
import { cn } from "@/lib/utils/cn";

/** 네이버 N 로고 (브랜드 가이드: 초록 #03C75A 바탕 위 흰색 로고, 색·모양 변경 금지) */
export function NaverMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={className}>
      <path fill="currentColor" d="M13.56 10.7 6.17 0H0v20h6.44V9.3L13.83 20H20V0h-6.44z" />
    </svg>
  );
}

interface NaverLoginButtonProps {
  className?: string;
  /** xl 미만에서는 N 로고만 보이는 아이콘형 버튼 */
  compact?: boolean;
  onClick?: () => void;
}

export function NaverLoginButton({ className, compact = false, onClick }: NaverLoginButtonProps) {
  return (
    <Link
      href="/api/auth/naver/login"
      onClick={onClick}
      aria-label="네이버 로그인"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md bg-[#03C75A] font-bold text-white",
        compact ? "h-10 min-w-10 px-3 text-sm xl:px-4" : "px-5 py-3",
        className,
      )}
    >
      <NaverMark className="h-3.5 w-3.5 shrink-0" />
      <span className={compact ? "hidden xl:inline" : undefined}>네이버 로그인</span>
    </Link>
  );
}
