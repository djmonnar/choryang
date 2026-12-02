"use client";

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { mainPopup } from "@/data/mainPopup";
import { managerPhone, siteSettings } from "@/data/siteSettings";
import { withBasePath } from "@/lib/utils/publicPath";

const hideUntilKey = `choryang:popup:${mainPopup.id}:hide-until`;

// '닫기'는 새로고침 전까지만 유지됩니다. 홈으로 다시 이동해도 같은 탭에서는 다시 뜨지 않습니다.
let closedForThisVisit = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function isPopupHidden() {
  if (closedForThisVisit) return true;
  try {
    const hideUntil = Number(window.localStorage.getItem(hideUntilKey));
    return hideUntil > Date.now();
  } catch {
    return false;
  }
}

function nextLocalMidnight() {
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime();
}

function hidePopup({ forToday }: { forToday: boolean }) {
  closedForThisVisit = true;
  if (forToday) {
    try {
      window.localStorage.setItem(hideUntilKey, String(nextLocalMidnight()));
    } catch {
      // 저장소를 쓸 수 없는 브라우저에서는 이번 방문 동안만 닫습니다.
    }
  }
  listeners.forEach((listener) => listener());
}

const closePopup = () => hidePopup({ forToday: false });
const hidePopupForToday = () => hidePopup({ forToday: true });

export function MainPopup() {
  const hidden = useSyncExternalStore(subscribe, isPopupHidden, () => true);
  const open = mainPopup.enabled && !hidden;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePopup();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  const popupStyle = { "--popup-ratio": mainPopup.imageWidth / mainPopup.imageHeight } as CSSProperties;

  return (
    <div className="fixed inset-0 z-[60] flex overflow-y-auto overscroll-contain p-4">
      <div className="popup-backdrop fixed inset-0 bg-black/60" aria-hidden onClick={closePopup} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="다슬기초량마을 안내 팝업"
        tabIndex={-1}
        className="main-popup popup-enter relative m-auto flex flex-col overflow-hidden rounded-xl bg-white shadow-2xl outline-none"
        style={popupStyle}
      >
        <Link href={mainPopup.href} onClick={closePopup} className="focus-ring block bg-[#cfe6ef]">
          <img
            src={withBasePath(mainPopup.image)}
            alt={mainPopup.alt}
            width={mainPopup.imageWidth}
            height={mainPopup.imageHeight}
            className="block h-auto w-full"
          />
          <span className="sr-only">{mainPopup.linkLabel}</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[#2d5429] px-3 py-2 text-[12px] font-semibold text-white sm:text-[13px]">
          <Link href="/location" onClick={closePopup} className="inline-flex items-center gap-1 hover:underline">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f5c445]" aria-hidden />
            {siteSettings.address.replace("경상남도", "경남")}
          </Link>
          <a href={`tel:${managerPhone.replace(/-/g, "")}`} className="inline-flex items-center gap-1 hover:underline">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#f5c445]" aria-hidden />
            문의 {managerPhone}
          </a>
        </div>

        <div className="grid grid-cols-[1fr_auto] divide-x divide-[#e7decb] border-t border-[#e7decb] text-sm text-[#4c584f]">
          <button type="button" onClick={hidePopupForToday} className="h-12 px-4 text-left font-medium hover:bg-[#f6f1e7] hover:text-[#24573a]">
            오늘 하루 그만보기
          </button>
          <button type="button" onClick={closePopup} className="h-12 px-6 font-semibold text-[#24573a] hover:bg-[#f6f1e7]">
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
