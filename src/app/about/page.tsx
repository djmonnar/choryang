import type { Metadata } from "next";
import { Baby, School, UsersRound } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { facilityGallery } from "@/data/media";
import { siteSettings } from "@/data/siteSettings";
import { withBasePath } from "@/lib/utils/publicPath";

export const metadata: Metadata = {
  title: "마을소개",
  description: "초량강 곁에서 다슬기와 민물고기, 농촌의 계절을 만나는 다슬기초량마을을 소개합니다.",
};

const audiences = [
  { icon: Baby, title: "가족 체험", text: "아이와 보호자가 함께 물가와 농촌을 경험하는 하루 코스로 적합합니다." },
  { icon: School, title: "어린이집·학교", text: "생태 관찰, 만들기, 수확 활동을 단체 일정에 맞춰 상담할 수 있습니다." },
  { icon: UsersRound, title: "단체 프로그램", text: "인원, 식사, 차량 동선을 고려한 사전 상담 후 예약을 확정합니다." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About"
        title="마을소개"
        description="초량강 곁에서 자연을 배우는 다슬기초량마을입니다."
        image="/images/choryang/village-view-01.jpg"
      />

      <section className="section-shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <SectionHeader
            align="left"
            eyebrow="Our Village"
            title="초량강 곁에서 자연을 배우는 마을"
            description={`${siteSettings.address}에 자리한 다슬기초량마을은 초량강과 곤양천의 물길, 다슬기와 민물고기, 농촌의 계절을 가까이 만나는 체험마을입니다.`}
          />
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-4">
          <img
            src={withBasePath("/images/choryang/gallery/p327.webp")}
            alt="초량강 물길"
            className="aspect-[3/4] w-full rounded-3xl object-cover"
          />
          <img
            src={withBasePath("/images/choryang/gallery/p398.webp")}
            alt="마을 입구 표지석"
            className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover"
          />
        </Reveal>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader eyebrow="With Us" title="이런 분들과 함께합니다" />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {audiences.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                as="article"
                key={title}
                delay={index * 100}
                className="rounded-3xl bg-cream p-7 ring-1 ring-line"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf-soft text-leaf">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-bold text-ink">{title}</h2>
                <p className="mt-3 leading-7 text-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              align="left"
              eyebrow="Facilities"
              title="마을 시설 둘러보기"
              description="교육장과 하천 생태 체험 교육장, 도농교류센터, 마을 식당, 축제장과 편백숲까지 체험과 단체 일정에 쓰이는 공간입니다."
            />
          </Reveal>
          <PhotoGallery
            photos={facilityGallery}
            showCaptions
            className="mt-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
          />
        </div>
      </section>
    </main>
  );
}
