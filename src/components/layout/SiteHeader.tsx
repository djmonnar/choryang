"use client";

import { CalendarCheck, LogOut, Menu, Search, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { withBasePath } from "@/lib/utils/publicPath";
import type { PublicUser } from "@/types/user";

const navItems = [
  ["마을소개", "/about"],
  ["체험예약", "/reservation"],
  ["체험상품", "/experiences"],
  ["숙박·식사", "/stay-food"],
  ["영상", "/videos"],
  ["오시는 길", "/location"],
  ["공지사항", "/notices"],
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const naverLoginEnabled = process.env.NEXT_PUBLIC_NAVER_LOGIN_ENABLED !== "false";
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!naverLoginEnabled) return;

    let isMounted = true;
    fetch("/api/auth/me", { credentials: "include" })
      .then((response) => response.json() as Promise<{ user: PublicUser | null }>)
      .then((data) => {
        if (isMounted) setUser(data.user);
      })
      .catch(() => {
        if (isMounted) setUser(null);
      });

    return () => {
      isMounted = false;
    };
  }, [naverLoginEnabled]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setUser(null);
    closeMenu();
  }

  const accountLink = user ? (
    <>
      <Link
        href="/mypage"
        className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink transition hover:bg-sand"
        title="내 정보/예약"
      >
        <UserRound className="h-4 w-4" /> <span className="hidden xl:inline">내 정보</span>
      </Link>
      <button
        type="button"
        onClick={logout}
        className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted transition hover:bg-sand"
        title="로그아웃"
      >
        <LogOut className="h-4 w-4" /> <span className="hidden xl:inline">로그아웃</span>
      </button>
    </>
  ) : naverLoginEnabled ? (
    <Link
      href="/api/auth/naver/login"
      className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[#03a64b] transition hover:bg-[#03c75a]/10"
      title="네이버 로그인"
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#03c75a] text-[11px] font-black text-white">
        N
      </span>
      <span className="hidden xl:inline">로그인</span>
    </Link>
  ) : null;

  return (
    <header className="sticky top-0 z-50 px-2 pt-3 sm:px-4">
      <div className="mx-auto max-w-7xl rounded-2xl border border-line/60 bg-white shadow-[0_12px_32px_-16px_rgba(15,46,29,0.45)]">
        <div className="flex h-16 items-center justify-between gap-2 pl-2 pr-2 sm:pl-3">
          <Link
            href="/"
            className="flex h-16 shrink-0 items-center overflow-hidden"
            aria-label="다슬기초량마을 홈"
            onClick={closeMenu}
          >
            {/* 원본 로고 파일의 위아래 흰 여백은 헤더 높이 밖으로 잘려 보이지 않습니다 */}
            <img
              src={withBasePath("/images/choryang/choryang-logo-wordmark.png")}
              alt="다슬기초량마을"
              width={666}
              height={375}
              className="h-[88px] w-auto max-w-none sm:h-[96px]"
            />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="주요 메뉴">
            {navItems.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(pathname, href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-[15px] font-semibold transition xl:px-3.5",
                  isActive(pathname, href) ? "bg-leaf-soft text-leaf" : "text-ink/80 hover:bg-sand hover:text-ink",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden items-center sm:flex">{accountLink}</div>
            <Link
              href="/reservation/check"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold text-ink transition hover:border-leaf hover:text-leaf sm:inline-flex"
            >
              <Search className="h-4 w-4" /> 예약조회
            </Link>
            <Link
              href="/reservation"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-leaf px-4 text-sm font-bold text-white shadow-sm transition hover:bg-forest-soft sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" /> 예약신청
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-leaf transition hover:bg-sand lg:hidden"
              aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-site-menu"
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-site-menu"
          className={cn("border-t border-line px-3 pb-3 lg:hidden", isMenuOpen ? "block" : "hidden")}
        >
          <nav className="grid grid-cols-2 gap-1 py-3" aria-label="모바일 메뉴">
            {navItems.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={isActive(pathname, href) ? "page" : undefined}
                className={cn(
                  "rounded-xl px-3 py-3 text-[15px] font-semibold transition",
                  isActive(pathname, href) ? "bg-leaf-soft text-leaf" : "text-ink hover:bg-sand",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-2">
            {naverLoginEnabled ? (
              user ? (
                <>
                  <Link
                    href="/mypage"
                    onClick={closeMenu}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-sm font-semibold text-ink"
                  >
                    <UserRound className="h-4 w-4" /> 내 정보/예약
                  </Link>
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sand px-3 py-3 text-sm font-semibold text-leaf"
                  >
                    <LogOut className="h-4 w-4" /> 로그아웃
                  </button>
                </>
              ) : (
                <Link
                  href="/api/auth/naver/login"
                  onClick={closeMenu}
                  className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#03c75a] px-3 py-3 text-sm font-bold text-white"
                >
                  네이버 로그인
                </Link>
              )
            ) : null}
            <Link
              href="/reservation/check"
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-sm font-semibold text-ink"
            >
              <Search className="h-4 w-4" /> 예약조회
            </Link>
            <Link
              href="/reservation"
              onClick={closeMenu}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-3 py-3 text-sm font-bold text-white"
            >
              <CalendarCheck className="h-4 w-4" /> 예약신청
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
