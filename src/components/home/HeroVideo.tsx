"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { withBasePath } from "@/lib/utils/publicPath";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/** 히어로 배경 영상: 움직임 줄이기·데이터 절약 설정이면 내려받지 않고, 재생이 시작된 뒤에만 사진 슬라이드 위로 서서히 보입니다. */
export function HeroVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;
    if (reduceMotion || saveData) return;

    video.muted = true;
    video.src = withBasePath(src);
    video.play().catch(() => {
      // 자동재생이 막힌 브라우저에서는 사진 슬라이드를 그대로 보여 줍니다.
    });
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-1000", playing ? "opacity-100" : "opacity-0")}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
    />
  );
}
