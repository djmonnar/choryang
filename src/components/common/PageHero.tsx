import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { WaveDivider } from "@/components/common/WaveDivider";
import { withBasePath } from "@/lib/utils/publicPath";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imagePosition?: string;
  children?: ReactNode;
}

/** 서브 페이지 상단 사진 배너 (떠 있는 헤더 아래까지 깔립니다) */
export function PageHero({ eyebrow, title, description, image, imagePosition = "center", children }: PageHeroProps) {
  return (
    <section className="under-header relative isolate overflow-hidden bg-forest text-white">
      <img
        src={withBasePath(image)}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/55 to-forest/25" aria-hidden />
      <div className="section-shell pb-16 pt-[calc(var(--header-offset)+56px)] sm:pb-24 sm:pt-[calc(var(--header-offset)+88px)]">
        <nav className="flex items-center gap-1 text-xs font-semibold text-white/70" aria-label="현재 위치">
          <Link href="/" className="hover:text-white">
            홈
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-white/90">{title}</span>
        </nav>
        <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9fd3c0] sm:text-[13px]">
          <span className="h-px w-6 bg-[#9fd3c0]/70" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="text-balance mt-3 font-serif text-[2.1rem] font-bold leading-[1.25] sm:text-5xl md:text-[3.4rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85 sm:text-lg sm:leading-8">{description}</p>
        ) : null}
        {children}
      </div>
      <WaveDivider className="absolute inset-x-0 -bottom-px text-cream" />
    </section>
  );
}
