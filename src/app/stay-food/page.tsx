import type { Metadata } from "next";
import { PageHero } from "@/components/common/PageHero";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { RefundPolicyCard } from "@/components/common/RefundPolicyCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/common/VideoCard";
import { StayFoodCatalog } from "@/components/stay-food/StayFoodCatalog";
import { diningGallery, foodGallery } from "@/data/media";
import { siteVideos } from "@/data/videos";

export const metadata: Metadata = {
  title: "숙박·식사",
  description: "다슬기초량마을 객실 예약과 마을 식당 시골밥상, 다슬기 요리 안내입니다.",
};

export default function StayFoodPage() {
  return (
    <main>
      <PageHero
        eyebrow="Stay & Food"
        title="숙박·식사"
        description="숙박은 예약 가능한 날짜를 확인해 신청할 수 있고, 식사는 전화 문의로 안내합니다."
        image="/images/choryang/gallery/p439.webp"
      />

      <div className="section-shell pb-6 pt-4">
        <StayFoodCatalog />
        <RefundPolicyCard className="mt-12 max-w-2xl" />
      </div>

      <section className="mt-16 bg-white py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeader
            align="left"
            eyebrow="Dining"
            title="마을 식당과 편의시설"
            description="단체 식사가 가능한 마을 식당과 화장실·샤워실 모습입니다."
          />
          <PhotoGallery photos={diningGallery} showCaptions className="mt-10 grid-cols-2 md:grid-cols-5" />
        </div>
      </section>

      <section className="section-shell py-16 sm:py-20">
        <SectionHeader
          align="left"
          eyebrow="Food"
          title="마을 밥상 사진·영상"
          description="제철 반찬으로 차리는 마을 밥상입니다. 메뉴와 인원은 전화로 문의해 주세요."
        />
        <PhotoGallery photos={foodGallery} className="mt-10 grid-cols-2 md:grid-cols-4" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {siteVideos
            .filter((video) => video.category === "food")
            .map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
        </div>
      </section>
    </main>
  );
}
