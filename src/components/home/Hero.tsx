import { BedDouble, CalendarCheck, ChevronDown, Fish, Phone, PlayCircle } from "lucide-react";
import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { managerPhone } from "@/data/siteSettings";
import { heroVideo } from "@/data/videos";
import { withBasePath } from "@/lib/utils/publicPath";

const heroSlides = [
  { image: "/images/choryang/hero-stream.jpg", position: "center center" },
  { image: "/images/choryang/village-view-01.jpg", position: "center center" },
  { image: "/images/choryang/education-center-01.jpg", position: "center center" },
];

const quickFacts = [
  { icon: Fish, label: "대표 체험", value: "다슬기·물고기잡이 (6~9월)" },
  { icon: BedDouble, label: "숙박", value: "객실 4곳 온라인 예약" },
  { icon: Phone, label: "예약 문의", value: managerPhone, href: `tel:${managerPhone.replace(/-/g, "")}` },
];

export function Hero() {
  return (
    <section className="under-header relative isolate min-h-[100svh] overflow-hidden bg-forest text-white">
      <div className="absolute inset-0 -z-10" aria-hidden>
        {heroSlides.map((slide, index) => (
          <div
            className="hero-slide absolute inset-0 bg-cover"
            key={slide.image}
            style={{
              animationDelay: `${index * 6}s`,
              backgroundImage: `url('${withBasePath(slide.image)}')`,
              backgroundPosition: slide.position,
            }}
          />
        ))}
        <HeroVideo src={heroVideo.src} />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/85 via-forest/45 to-forest/5" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent"
        aria-hidden
      />

      <div className="section-shell flex min-h-[100svh] flex-col justify-end pb-28 pt-[calc(var(--header-offset)+32px)] sm:justify-center sm:pb-24 sm:pt-[calc(var(--header-offset)+56px)]">
        <div className="hero-rise max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-white/90 backdrop-blur sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sun" aria-hidden /> 경남 사천 · 농촌체험휴양마을
          </p>
          <h1 className="mt-6 font-serif text-[clamp(2rem,10vw,2.65rem)] font-bold leading-[1.18] sm:text-6xl md:text-7xl">
            맑은 초량강에서
            <br />
            <span className="text-[#bfe6d6]">다슬기 잡는 하루</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
            다슬기·물고기잡이부터 전통 한과 만들기, 시골밥상과 하룻밤 쉼까지. 가족과 단체가 함께 머무는
            다슬기초량마을입니다.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/reservation"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-3.5 font-bold text-forest sm:px-7 sm:py-4 shadow-lg transition hover:bg-sand sm:flex-none"
            >
              <CalendarCheck className="h-5 w-5" /> 체험 예약하기
            </Link>
            <Link
              href="/videos"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/45 bg-white/10 px-4 py-3.5 font-bold text-white sm:px-7 sm:py-4 backdrop-blur transition hover:bg-white/20 sm:flex-none"
            >
              <PlayCircle className="h-5 w-5" /> 마을 영상 보기
            </Link>
          </div>
        </div>

        <dl className="hero-rise mt-12 hidden max-w-4xl grid-cols-3 overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md sm:grid [animation-delay:200ms]">
          {quickFacts.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-center gap-3 border-white/15 px-5 py-4 [&:not(:first-child)]:border-l"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Icon className="h-5 w-5 text-[#bfe6d6]" aria-hidden />
              </span>
              <div className="min-w-0">
                <dt className="text-xs font-semibold text-white/65">{label}</dt>
                <dd className="mt-0.5 truncate font-bold">
                  {href ? (
                    <a href={href} className="hover:underline">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#intro"
        className="scroll-cue absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold text-white/80 md:flex"
        aria-label="아래로 스크롤"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
