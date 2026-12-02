import type { Metadata } from "next";
import { Film, MapPin, UtensilsCrossed } from "lucide-react";
import { PhotoGallery } from "@/components/common/PhotoGallery";
import { SectionHeader } from "@/components/common/SectionHeader";
import { VideoCard } from "@/components/common/VideoCard";
import { nearbyPlaces } from "@/data/media";
import { getVideo, siteVideos } from "@/data/videos";

export const metadata: Metadata = {
  title: "영상",
  description: "다슬기초량마을 홍보 영상과 마을 밥상, 함께 둘러보기 좋은 주변 볼거리 영상을 모았습니다.",
};

const jumpLinks = [
  { href: "#village", label: "마을 소개", icon: Film },
  { href: "#food", label: "마을 밥상", icon: UtensilsCrossed },
  { href: "#nearby", label: "주변 볼거리", icon: MapPin },
];

export default function VideosPage() {
  const promo = getVideo("promo");
  const foodVideos = siteVideos.filter((video) => video.category === "food");

  return (
    <main>
      <section className="bg-[#14341f] py-12 text-white sm:py-16" id="village">
        <div className="section-shell">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9fd3c0] sm:text-sm sm:tracking-[0.2em]">Video</p>
          <h1 className="mt-2 text-3xl font-black leading-snug sm:text-4xl md:text-5xl">영상으로 보는 초량마을</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-white/80 sm:text-base">
            마을 풍경과 체험 공간, 마을 밥상, 함께 들르기 좋은 주변 볼거리를 영상으로 만나 보세요.
          </p>
          <nav className="mt-6 flex flex-wrap gap-2" aria-label="영상 분류">
            {jumpLinks.map(({ href, label, icon: Icon }) => (
              <a key={href} href={href} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20">
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </a>
            ))}
          </nav>
          <VideoCard video={promo} featured className="mt-8 border-white/10" />
        </div>
      </section>

      <section className="section-shell scroll-mt-20 py-12 sm:py-16" id="food">
        <SectionHeader align="left" eyebrow="Food" title="마을 밥상" description="마을 식당에서 차려 내는 시골밥상과 전복죽 이야기입니다. 식사는 전화로 문의해 주세요." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {foodVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="scroll-mt-20 border-t border-[#e7decb] bg-[#f8f1e3] py-12 sm:py-16" id="nearby">
        <div className="section-shell">
          <SectionHeader align="left" eyebrow="Nearby" title="주변 볼거리" description="체험 전후로 함께 둘러보기 좋은 곳들을 영상과 사진으로 소개합니다." />
          <div className="mt-10 grid gap-12">
            {nearbyPlaces.map((place) => (
              <article key={place.id} className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                <VideoCard video={getVideo(place.videoId)} />
                <div>
                  <p className="text-xs font-bold text-[#1e7894]">{place.kind}</p>
                  <h3 className="mt-1 text-2xl font-black text-[#203326]">{place.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5e665d]">{place.summary}</p>
                  <PhotoGallery photos={place.photos} className="mt-4 grid-cols-2" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
