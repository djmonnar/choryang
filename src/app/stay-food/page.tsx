import { PhotoGallery } from "@/components/common/PhotoGallery";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/common/VideoCard";
import { StayFoodCatalog } from "@/components/stay-food/StayFoodCatalog";
import { diningGallery, foodGallery } from "@/data/media";
import { siteVideos } from "@/data/videos";

export default function StayFoodPage() {
  return (
    <main className="section-shell py-14">
      <SectionHeader
        align="left"
        eyebrow="Stay & Food"
        title="숙박·식사 안내"
        description="숙박은 예약 가능한 날짜를 확인해 신청할 수 있고, 식사는 전화 문의로 안내합니다."
      />
      <StayFoodCatalog />

      <section className="mt-14 border-t border-[#e4d9c5] pt-12">
        <p className="text-sm font-black text-[#1e7894]">Dining</p>
        <h2 className="mt-2 text-2xl font-black">마을 식당과 편의시설</h2>
        <p className="mt-2 text-[#5c675f]">단체 식사가 가능한 마을 식당과 화장실·샤워실 모습입니다.</p>
        <PhotoGallery photos={diningGallery} showCaptions className="mt-6 grid-cols-2 md:grid-cols-5" />
      </section>

      <section className="mt-14 border-t border-[#e4d9c5] pt-12">
        <p className="text-sm font-black text-[#1e7894]">Food</p>
        <h2 className="mt-2 text-2xl font-black">마을 밥상 사진·영상</h2>
        <p className="mt-2 text-[#5c675f]">제철 반찬으로 차리는 마을 밥상입니다. 메뉴와 인원은 전화로 문의해 주세요.</p>
        <PhotoGallery photos={foodGallery} className="mt-6 grid-cols-2 md:grid-cols-4" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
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
