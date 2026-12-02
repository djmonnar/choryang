import type { Metadata } from "next";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "체험상품",
  description: "다슬기·물고기잡이, 전통 한과, 계절 농사 체험 등 다슬기초량마을의 예약 가능한 체험을 안내합니다.",
};

export default function ExperiencesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Experiences"
        title="체험상품"
        description="예약 가능한 체험만 모아봤습니다. 가격이 확정되지 않은 체험은 문의 후 안내드립니다."
        image="/images/choryang/hero-stream.jpg"
      />
      <section className="section-shell py-14 sm:py-20">
        <ExperienceList />
      </section>
    </main>
  );
}
