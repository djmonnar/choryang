import { ArrowRight, CalendarCheck, CheckCircle2, ClipboardList, CreditCard, Film, MapPin, Phone, PlayCircle, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { FeaturedExperiences } from "@/components/home/FeaturedExperiences";
import { Hero } from "@/components/home/Hero";
import { MainPopup } from "@/components/home/MainPopup";
import { NaverMap } from "@/components/common/NaverMap";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/common/VideoCard";
import { nearbyPlaces, villageGallery } from "@/data/media";
import { managerPhone, siteSettings } from "@/data/siteSettings";
import { getVideo } from "@/data/videos";
import { withBasePath } from "@/lib/utils/publicPath";

const villageLocation = { lat: 35.1060526, lng: 127.9235548 };

const steps = [
  { title: "예약 신청", icon: ClipboardList },
  { title: "사무장 확인", icon: Users },
  { title: "결제 안내", icon: CreditCard },
  { title: "입금/결제 확인", icon: ShieldCheck },
  { title: "예약 확정", icon: CheckCircle2 },
];

export default function Home() {
  return (
    <main>
      <MainPopup />
      <Hero />

      <section className="border-y border-[#e6dcc9] bg-white/75 py-5">
        <div className="section-shell grid gap-4 md:grid-cols-4">
          {[
            ["청정 1급수 초량강", "맑은 물가에서 자연을 온몸으로 느껴보세요."],
            ["가족·단체 체험", "어린이집, 학교, 모임 단체까지 함께하기 좋습니다."],
            ["숙박 예약·식사 안내", "숙박은 온라인 예약, 시골밥상은 문의로 안내드립니다."],
            ["관리자 확인 후 확정", "가능 여부와 결제 확인 후 예약이 확정됩니다."],
          ].map(([title, text]) => (
            <div className="flex gap-3 border-[#e7decb] md:border-r md:pr-5 last:md:border-r-0" key={title}>
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#24573a]" aria-hidden />
              <div>
                <p className="font-semibold text-[#203326]">{title}</p>
                <p className="mt-1 text-sm leading-6 text-[#5e665d]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16" id="experiences">
        <SectionHeader
          eyebrow="Experience"
          title="대표 체험 4가지"
          description="초량강 물가 체험부터 손으로 만드는 먹거리 체험까지, 실제 예약 가능한 프로그램을 먼저 확인해보세요."
        />
        <FeaturedExperiences />
      </section>

      <section className="bg-[#14341f] py-12 text-white sm:py-16" id="video">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9fd3c0] sm:text-sm sm:tracking-[0.2em]">Video</p>
            <h2 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">영상으로 보는 초량마을</h2>
            <p className="mt-3 text-[15px] leading-7 text-white/80 sm:text-base">
              하늘에서 본 마을과 초량강, 교육장과 숙소, 식당과 축제장까지. 1분 40초 영상으로 마을 곳곳을 먼저 둘러보세요.
            </p>
            <Link href="/videos" className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-bold text-[#14341f] shadow-sm">
              <Film className="h-5 w-5" /> 영상 모아보기
            </Link>
          </div>
          <VideoCard video={getVideo("promo")} featured className="border-white/10" />
        </div>
      </section>

      <section className="bg-[#eef7f5] py-12 sm:py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeader
            align="left"
            eyebrow="Season"
            title="계절마다 달라지는 초량마을"
            description="봄에는 쑥떡과 모내기, 여름에는 다슬기와 물고기잡이, 가을에는 도토리와 알밤처럼 계절의 리듬에 맞춘 체험을 운영합니다."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["봄", "쑥떡 만들기, 모내기, 딸기따기"],
              ["여름", "다슬기·물고기잡이, 블루베리잼"],
              ["가을", "알밤체험, 도토리묵, 벼 탈곡"],
              ["연중", "한과, 찐빵, 고추장, 힐링 체험"],
            ].map(([season, text]) => (
              <div className="rounded-lg border border-[#d6e7e1] bg-white p-5 shadow-sm" key={season}>
                <p className="text-lg font-bold text-[#24573a]">{season}</p>
                <p className="mt-2 text-sm leading-6 text-[#4f5d55]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16">
        <SectionHeader eyebrow="Booking" title="예약은 이렇게 진행됩니다" description="예약은 즉시 확정이 아니라, 마을 운영 가능 여부를 확인한 뒤 최종 확정됩니다." />
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div className="relative rounded-lg border border-[#e4d9c5] bg-white p-5 text-center shadow-sm" key={step.title}>
                <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#82775a] text-sm font-bold text-white">{index + 1}</span>
                <Icon className="mx-auto mt-4 h-8 w-8 text-[#24573a]" aria-hidden />
                <p className="mt-3 font-semibold">{step.title}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-center text-sm text-[#6d6351]">사무장님이 예약 가능 여부를 확인한 뒤 계좌입금 또는 온라인결제를 안내합니다.</p>
      </section>

      <section className="border-y border-[#e7decb] bg-white py-12 sm:py-16">
        <div className="section-shell grid gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-lg border border-[#e4d9c5] shadow-sm">
            <img src={withBasePath("/images/choryang/stay-village-house.jpg")} alt="초량마을 숙박 안내" className="h-56 w-full object-cover" />
            <div className="p-6">
              <p className="text-xl font-bold">숙박 안내</p>
              <p className="mt-2 text-sm leading-6 text-[#596258]">제비콩방, 작두콩방, 조롱박방, 다슬용방의 예약 가능한 날짜를 확인해 신청할 수 있습니다.</p>
              <Link href="/stay-food" className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#24573a] px-4 py-2 text-sm font-semibold text-[#24573a]">
                자세히 보기 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
          <article className="overflow-hidden rounded-lg border border-[#e4d9c5] shadow-sm">
            <img src={withBasePath("/images/choryang/food-table-01.jpg")} alt="초량마을 시골밥상" className="h-56 w-full object-cover" />
            <div className="p-6">
              <p className="text-xl font-bold">식사 안내</p>
              <p className="mt-2 text-sm leading-6 text-[#596258]">자연밥상과 다슬기 수제비·탕·백숙 등은 전화 문의로 안내드립니다.</p>
              <Link href="/stay-food" className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#24573a] px-4 py-2 text-sm font-semibold text-[#24573a]">
                자세히 보기 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16">
        <SectionHeader eyebrow="Village" title="마을 사진 갤러리" description="초량마을의 물길과 체험 현장, 마을 시설을 사진으로 둘러보세요. 사진을 누르면 크게 볼 수 있습니다." />
        <PhotoGallery photos={villageGallery} className="mt-8 grid-cols-2 md:grid-cols-4" />
      </section>

      <section className="bg-[#f8f1e3] py-12 sm:py-16">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader align="left" eyebrow="Nearby" title="주변 볼거리와 함께" description="체험 전후로 함께 둘러보기 좋은 곳들입니다. 영상으로 미리 만나 보세요." />
            <Link href="/videos#nearby" className="inline-flex items-center gap-2 rounded-md border border-[#24573a] px-4 py-2 text-sm font-semibold text-[#24573a]">
              영상 모아보기 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyPlaces.map((place) => (
              <Link
                key={place.id}
                href={`/videos#video-${place.videoId}`}
                className="group overflow-hidden rounded-lg border border-[#e4d9c5] bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative">
                  <img src={withBasePath(place.photos[0].thumb ?? place.photos[0].src)} alt={place.photos[0].alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
                    <PlayCircle className="h-4 w-4" aria-hidden /> 영상 보기
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-[#1e7894]">{place.kind}</p>
                  <p className="mt-1 text-lg font-black text-[#203326] group-hover:text-[#24573a]">{place.name}</p>
                  <p className="mt-1 text-sm leading-6 text-[#5e665d]">{place.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16" id="contact">
        <div className="grid overflow-hidden rounded-lg border border-[#e4d9c5] bg-white shadow-sm lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e7894] sm:text-sm sm:tracking-[0.2em]">Contact</p>
            <h2 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">문의 및 예약 상담</h2>
            <div className="mt-6 space-y-3 text-[#4c584f]">
              <p className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#24573a]" /> <span>{siteSettings.managerName} {managerPhone}</span></p>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#24573a]" /> <span>{siteSettings.address}</span></p>
            </div>
            <Link href="/reservation" className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#24573a] px-5 py-3 font-semibold text-white shadow-sm">
              <CalendarCheck className="h-5 w-5" /> 예약 신청하기
            </Link>
          </div>
          <div className="min-h-72 bg-[#dcebe7] p-4 sm:p-6">
            <NaverMap
              lat={villageLocation.lat}
              lng={villageLocation.lng}
              title="다슬기초량마을"
              address={siteSettings.address}
              className="h-full min-h-64 border border-[#c8ddd6]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
