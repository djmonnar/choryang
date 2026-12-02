"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { withBasePath } from "@/lib/utils/publicPath";

export interface GalleryPhoto {
  src: string;
  /** 목록에서 쓰는 작은 이미지 (없으면 src) */
  thumb?: string;
  alt: string;
  caption?: string;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  className?: string;
  /** 썸네일 이미지에 적용할 클래스 (높이·비율) */
  thumbClassName?: string;
  showCaptions?: boolean;
  /** bento: 첫 사진을 2×2 크기로 크게, 나머지는 정사각형 (md 이상) */
  variant?: "grid" | "bento";
}

export function PhotoGallery({
  photos,
  className,
  thumbClassName = "aspect-[4/3]",
  showCaptions = false,
  variant = "grid",
}: PhotoGalleryProps) {
  const bento = variant === "bento";
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = openIndex !== null;
  const count = photos.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (step: number) => setOpenIndex((current) => (current === null ? current : (current + step + count) % count)),
    [count],
  );

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close, move]);

  const current = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <div className={cn("grid gap-3 sm:gap-4", className)}>
        {photos.map((photo, index) => {
          const featured = bento && index === 0;
          return (
            <figure key={photo.src} className={cn("min-w-0", featured && "col-span-2 md:row-span-2")}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className={cn(
                  "focus-ring group relative block w-full overflow-hidden rounded-2xl bg-sand shadow-[0_14px_30px_-24px_rgba(15,46,29,0.6)]",
                  featured && "md:h-full",
                )}
                aria-label={`${photo.alt} 크게 보기`}
              >
                <img
                  src={withBasePath(featured ? photo.src : (photo.thumb ?? photo.src))}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "w-full object-cover transition duration-500 group-hover:scale-[1.04]",
                    bento ? (featured ? "aspect-[4/3] md:aspect-auto md:h-full" : "aspect-square") : thumbClassName,
                  )}
                />
                {bento && photo.caption ? (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-8 text-left text-xs font-semibold text-white opacity-100 transition sm:text-sm md:opacity-0 md:group-hover:opacity-100">
                    {photo.caption}
                  </span>
                ) : null}
              </button>
              {showCaptions && photo.caption ? (
                <figcaption className="mt-2 text-sm font-semibold text-muted">{photo.caption}</figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>

      {current ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 sm:p-8" onClick={close}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="사진 크게 보기"
            tabIndex={-1}
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center outline-none"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={withBasePath(current.src)}
              alt={current.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-md object-contain shadow-2xl"
            />
            <div className="mt-3 flex w-full items-center justify-between gap-3 text-sm text-white/90">
              <p className="min-w-0 truncate">{current.caption ?? current.alt}</p>
              <p className="shrink-0 tabular-nums text-white/60">
                {openIndex! + 1} / {count}
              </p>
            </div>
            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="absolute left-1 top-[39vh] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70 sm:-left-14"
                  aria-label="이전 사진"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="absolute right-1 top-[39vh] inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70 sm:-right-14"
                  aria-label="다음 사진"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            ) : null}
          </div>
          <button
            type="button"
            onClick={close}
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30"
            aria-label="닫기"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      ) : null}
    </>
  );
}
