import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Droplets,
  Film,
  MapPin,
  Phone,
  PlayCircle,
  ShieldCheck,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import { NaverMap } from "@/components/common/NaverMap";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/common/VideoCard";
import { WaveDivider } from "@/components/common/WaveDivider";
import { FeaturedExperiences } from "@/components/home/FeaturedExperiences";
import { Hero } from "@/components/home/Hero";
import { MainPopup } from "@/components/home/MainPopup";
import { nearbyPlaces, villageGallery } from "@/data/media";
import { managerPhone, siteSettings } from "@/data/siteSettings";
import { getVideo } from "@/data/videos";
import { withBasePath } from "@/lib/utils/publicPath";

const villageLocation = { lat: 35.1060526, lng: 127.9235548 };
const tel = `tel:${managerPhone.replace(/-/g, "")}`;

const highlights = [
  { icon: Droplets, title: "청정 1급수 초량강", text: "맑은 물가에서 다슬기와 민물고기를 직접 만납니다." },
  { icon: Users, title: "가족·단체 체험", text: "어린이집, 학교, 모임 단체까지 함께하기 좋습니다." },
  { icon: BedDouble, title: "숙박·식사", text: "숙박은 온라인 예약, 시골밥상은 전화로 안내드립니다." },
  { icon: ShieldCheck, title: "확인 후 확정", text: "운영 가능 여부와 결제 확인 후 예약이 확정됩니다." },
];

const seasons: Array<{
  name: string;
  label: string;
  programs: string;
  image: string;
  video?: { href: string; label: string };
}> = [
  {
    name: "봄",
    label: "Spring",
    programs: "쑥떡 만들기 · 모내기 · 딸기따기",
    image: "/images/choryang/experience-mugwort-rice-cake.jpg",
  },
  {
    name: "여름",
    label: "Summer",
    programs: "다슬기·물고기잡이 · 블루베리잼",
    image: "/images/choryang/gallery/p025.webp",
  },
  {
    name: "가을",
    label: "Autumn",
    programs: "알밤체험 · 도토리묵 · 벼 탈곡",
    image: "/images/choryang/experience-chestnut.jpg",
    video: { href: "/videos#experience", label: "알밤 체험 영상" },
  },
  {
    name: "연중",
    label: "All year",
    programs: "한과 · 찐빵 · 고추장 · 힐링 체험",
    image: "/images/choryang/gallery/p149.webp",
  },
];

const steps = [
  { title: "예약 신청", text: "원하는 체험·숙박과 날짜, 인원을 선택해 신청합니다." },
  { title: "사무장 확인", text: "사무장님이 마을 운영 가능 여부를 확인합니다." },
  { title: "결제 안내", text: "계좌입금 또는 온라인결제 방법을 안내드립니다." },
  { title: "입금·결제 확인", text: "입금 또는 결제가 확인되면 다음 단계로 넘어갑니다." },
  { title: "예약 확정", text: "예약이 최종 확정됩니다. 초량마을에서 만나요!" },
];

export default function Home() {
  return (
    <main>
      <MainPopup />
      <Hero />

      {/* 마을 소개 */}
      <section
        id="intro"
        className="section-shell grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1.05fr] lg:items-center"
      >
        <Reveal>
          <SectionHeader
            align="left"
            eyebrow="About Choryang"
            title="다슬기가 사는 맑은 물길, 그 곁의 작은 마을"
            description={`${siteSettings.address}. 초량강과 곤양천의 물길, 다슬기와 민물고기, 농촌의 계절을 가까이에서 만나는 체험마을입니다.`}
          />
          <ul className="mt-9 grid gap-5 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf-soft text-leaf">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="font-bold text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-2 font-bold text-leaf hover:gap-3 transition-all"
          >
            마을 이야기 더 보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto aspect-square w-full max-w-xl">
          <img
            src={withBasePath("/images/choryang/gallery/p024.webp")}
            alt="초량강에서 다슬기·물고기잡이 체험을 하는 아이들"
            className="absolute left-0 top-0 aspect-[4/5] w-[64%] rounded-[2rem] object-cover shadow-[0_30px_60px_-30px_rgba(15,46,29,0.7)]"
          />
          <img
            src={withBasePath("/images/choryang/gallery/p402-thumb.webp")}
            alt="다슬기초량마을 전경"
            className="absolute right-0 top-[8%] aspect-square w-[46%] rounded-[2rem] object-cover ring-[6px] ring-cream"
          />
          <img
            src={withBasePath("/images/choryang/gallery/p295-thumb.webp")}
            alt="직접 만든 전통 한과"
            className="absolute bottom-0 right-[6%] aspect-[4/3] w-[50%] rounded-[2rem] object-cover ring-[6px] ring-cream"
          />
          <div className="absolute bottom-[4%] left-[4%] rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur">
            <p className="font-serif text-2xl font-bold text-leaf">초량강</p>
            <p className="mt-0.5 text-xs font-semibold text-muted">다슬기·물고기잡이 6~9월</p>
          </div>
        </Reveal>
      </section>

      {/* 대표 체험 */}
      <section id="experiences" className="bg-white py-20 sm:py-28">
        <div className="section-shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader
              align="left"
              eyebrow="Experience"
              title="초량마을 대표 체험"
              description="초량강 물가 체험부터 손으로 만드는 먹거리 체험까지, 지금 예약할 수 있는 프로그램입니다."
            />
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
            >
              전체 체험 보기 <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <FeaturedExperiences />
        </div>
      </section>

      {/* 계절 */}
      <section className="py-20 sm:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Season"
              title="계절마다 달라지는 초량마을"
              description="봄에는 쑥떡과 모내기, 여름에는 다슬기와 물고기잡이, 가을에는 도토리와 알밤처럼 계절의 리듬에 맞춘 체험을 운영합니다."
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {seasons.map((season, index) => (
              <Reveal key={season.name} delay={index * 90} className="relative">
                <Link
                  href="/experiences"
                  className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl p-4 text-white shadow-[0_24px_50px_-30px_rgba(15,46,29,0.7)] sm:p-6"
                >
                  <img
                    src={withBasePath(season.image)}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    aria-hidden
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
                    {season.label}
                  </span>
                  <p className="mt-1 font-serif text-3xl font-bold sm:text-4xl">{season.name}</p>
                  <p className="mt-2 text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">{season.programs}</p>
                </Link>
                {season.video ? (
                  <Link
                    href={season.video.href}
                    aria-label={season.video.label}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 text-[11px] font-bold text-forest shadow-sm backdrop-blur transition hover:bg-white sm:right-4 sm:top-4 sm:px-3 sm:text-xs"
                  >
                    <PlayCircle className="h-3.5 w-3.5" aria-hidden /> 영상
                  </Link>
                ) : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 영상 */}
      <section id="video" className="relative bg-forest text-white">
        <WaveDivider flip className="text-cream" />
        <div className="section-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <SectionHeader
              align="left"
              tone="dark"
              eyebrow="Video"
              title="영상으로 먼저 만나는 초량마을"
              description="하늘에서 본 마을과 초량강, 교육장과 숙소, 식당과 축제장까지. 1분 40초 영상으로 마을 곳곳을 둘러보세요."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/videos"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-forest transition hover:bg-sand"
              >
                <Film className="h-5 w-5" /> 영상 모아보기
              </Link>
              <Link
                href="/videos#nearby"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                <MapPin className="h-5 w-5" /> 주변 볼거리
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <VideoCard video={getVideo("promo")} featured className="ring-white/10" />
          </Reveal>
        </div>
        <WaveDivider className="text-white" />
      </section>

      {/* 숙박·식사 */}
      <section className="bg-white pb-20 pt-6 sm:pb-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Stay & Food"
              title="하룻밤 머물고, 시골밥상 한 끼"
              description="객실은 날짜를 확인해 온라인으로 예약하고, 식사는 인원과 메뉴를 정해 전화로 문의해 주세요."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[
              {
                href: "/stay-food",
                image: "/images/choryang/gallery/p439.webp",
                icon: BedDouble,
                chip: "숙박 · 온라인 예약",
                title: "초량마을 숙박",
                text: "제비콩방 · 작두콩방 · 조롱박방 · 다슬용방",
                cta: "객실 보기",
              },
              {
                href: "/stay-food#food",
                image: "/images/choryang/gallery/p553.webp",
                icon: UtensilsCrossed,
                chip: "식사 · 전화 문의",
                title: "마을 식당 시골밥상",
                text: "자연밥상과 다슬기 수제비·탕·백숙 등 마을 밥상",
                cta: "메뉴 보기",
              },
            ].map(({ href, image, icon: Icon, chip, title, text, cta }, index) => (
              <Reveal key={title} delay={index * 120}>
                <Link
                  href={href}
                  className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white shadow-[0_30px_60px_-36px_rgba(15,46,29,0.8)] sm:min-h-[26rem] sm:p-9"
                >
                  <img
                    src={withBasePath(image)}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent"
                    aria-hidden
                  />
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur">
                    <Icon className="h-3.5 w-3.5" aria-hidden /> {chip}
                  </span>
                  <p className="mt-4 font-serif text-3xl font-bold sm:text-4xl">{title}</p>
                  <p className="mt-2 text-sm text-white/85 sm:text-base">{text}</p>
                  <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-forest transition group-hover:gap-3">
                    {cta} <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 예약 절차 */}
      <section className="bg-sand/60 py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <SectionHeader
              align="left"
              eyebrow="Booking"
              title="예약은 이렇게 진행됩니다"
              description="예약은 즉시 확정이 아니라, 마을 운영 가능 여부를 확인한 뒤 최종 확정됩니다."
            />
            <div className="mt-9 rounded-3xl bg-white p-6 shadow-[0_20px_40px_-30px_rgba(15,46,29,0.6)] ring-1 ring-line">
              <p className="text-sm font-semibold text-muted">예약 전 궁금한 점은 편하게 물어보세요</p>
              <p className="mt-1 font-bold text-ink">{siteSettings.managerName}</p>
              <a href={tel} className="mt-2 block font-serif text-3xl font-bold text-leaf">
                {managerPhone}
              </a>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={tel}
                  className="inline-flex items-center gap-2 rounded-full bg-leaf px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest-soft"
                >
                  <Phone className="h-4 w-4" /> 전화하기
                </a>
                <Link
                  href="/reservation"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
                >
                  <CalendarCheck className="h-4 w-4" /> 예약 신청
                </Link>
              </div>
            </div>
          </Reveal>
          <ol className="relative grid gap-3">
            <span className="absolute bottom-8 left-[1.7rem] top-8 w-px bg-leaf/20" aria-hidden />
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 80}
                className="relative flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-line sm:p-5"
              >
                <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white ring-4 ring-white sm:h-10 sm:w-10">
                  {index + 1}
                </span>
                <div>
                  <p className="font-bold text-ink">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-6 text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 갤러리 */}
      <section className="py-20 sm:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Gallery"
              title="초량마을 사진첩"
              description="물길과 체험 현장, 마을 시설을 사진으로 둘러보세요. 사진을 누르면 크게 볼 수 있습니다."
            />
          </Reveal>
          <Reveal delay={100}>
            <PhotoGallery
              photos={villageGallery.slice(0, 9)}
              variant="bento"
              className="mt-12 grid-cols-2 md:grid-cols-4"
            />
          </Reveal>
        </div>
      </section>

      {/* 주변 볼거리 */}
      <section className="bg-white py-20 sm:py-28">
        <div className="section-shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader
              align="left"
              eyebrow="Nearby"
              title="주변 볼거리와 함께"
              description="체험 전후로 함께 둘러보기 좋은 곳들입니다. 영상으로 미리 만나 보세요."
            />
            <Link
              href="/videos#nearby"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
            >
              영상 모아보기 <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="scrollbar-none -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {nearbyPlaces.map((place) => (
              <Link
                key={place.id}
                href={`/videos#video-${place.videoId}`}
                className="group relative isolate flex aspect-[4/5] w-[78%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-3xl p-5 text-white sm:aspect-[5/4] sm:w-auto sm:p-6"
              >
                <img
                  src={withBasePath(place.photos[0].thumb ?? place.photos[0].src)}
                  alt={place.photos[0].alt}
                  loading="lazy"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                  aria-hidden
                />
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold backdrop-blur">
                  <PlayCircle className="h-4 w-4" aria-hidden /> 영상
                </span>
                <span className="text-xs font-bold text-[#bfe6d6]">{place.kind}</span>
                <p className="mt-1 font-serif text-2xl font-bold">{place.name}</p>
                <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-white/80">{place.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 문의 */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="section-shell">
          <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-forest text-white shadow-[0_40px_80px_-40px_rgba(15,46,29,0.9)]">
            <img
              src={withBasePath("/images/choryang/gallery/p327.webp")}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
            />
            <div
              className="absolute inset-0 -z-10 bg-gradient-to-br from-forest via-forest/90 to-forest/60"
              aria-hidden
            />
            <div className="grid gap-8 p-7 sm:p-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9fd3c0] sm:text-[13px]">
                  <span className="h-px w-6 bg-[#9fd3c0]/70" aria-hidden /> Contact
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold leading-snug sm:text-5xl">초량강 곁에서 만나요</h2>
                <p className="mt-4 text-white/80 sm:text-lg">
                  체험·숙박 예약과 단체 일정은 사무장님께 편하게 문의해 주세요.
                </p>
                <div className="mt-7 space-y-3 text-white/90">
                  <p className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sun" aria-hidden />
                    <a href={tel} className="font-bold hover:underline">
                      {siteSettings.managerName} {managerPhone}
                    </a>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sun" aria-hidden /> {siteSettings.address}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/reservation"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-forest transition hover:bg-sand"
                  >
                    <CalendarCheck className="h-5 w-5" /> 예약 신청하기
                  </Link>
                  <Link
                    href="/location"
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                  >
                    <MapPin className="h-5 w-5" /> 오시는 길
                  </Link>
                </div>
              </div>
              <div className="min-h-72 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
                <NaverMap
                  lat={villageLocation.lat}
                  lng={villageLocation.lng}
                  title="다슬기초량마을"
                  address={siteSettings.address}
                  className="h-full min-h-72"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
