export type VideoCategory = "village" | "experience" | "food" | "nearby";

export interface SiteVideo {
  id: string;
  title: string;
  description: string;
  category: VideoCategory;
  src: string;
  poster: string;
  duration: string;
  place?: string;
}

/** 홍보 영상에서 마을 항공·초량강 장면만 골라 만든 15초 무음 반복 영상 */
export const heroVideo = {
  src: "/videos/hero-loop.mp4",
};

export const videoCategoryLabels: Record<VideoCategory, string> = {
  village: "마을 소개",
  experience: "체험 현장",
  food: "마을 밥상",
  nearby: "주변 볼거리",
};

export const siteVideos: SiteVideo[] = [
  {
    id: "promo",
    title: "다슬기초량마을 홍보 영상",
    description: "하늘에서 본 마을과 초량강, 교육장·도농교류센터·숙소·식당·하천 생태 체험 교육장·축제장, 그리고 저녁 바비큐까지 마을 곳곳을 담았습니다.",
    category: "village",
    src: "/videos/village-promo.mp4",
    poster: "/videos/posters/village-promo.jpg",
    duration: "1:43",
    place: "다슬기초량마을",
  },
  {
    id: "chestnut",
    title: "가을 알밤 체험",
    description:
      "작은 손으로 밤을 만져 보고, 집게로 알밤을 찾아 담고, 선생님과 함께 구워 맛보는 가을 알밤 체험 현장입니다. 점심 시간과 하동 북천 코스모스 나들이까지 하루를 담았어요.",
    category: "experience",
    src: "/videos/experience-chestnut.mp4",
    poster: "/videos/posters/experience-chestnut.jpg",
    duration: "0:56",
    place: "알밤 체험 · 가을",
  },
  {
    id: "food",
    title: "마을 식당 시골밥상",
    description: "제철 나물과 반찬, 한상 가득 차려지는 마을 식당의 밥상입니다.",
    category: "food",
    src: "/videos/food-table.mp4",
    poster: "/videos/posters/food-table.jpg",
    duration: "0:53",
    place: "마을 식당",
  },
  {
    id: "abalone",
    title: "전복죽 끓이는 날",
    description: "큰 팬에 전복죽을 저어 가며 정성껏 끓여 내는 과정을 담았습니다.",
    category: "food",
    src: "/videos/food-abalone.mp4",
    poster: "/videos/posters/food-abalone.jpg",
    duration: "1:02",
    place: "마을 식당",
  },
  {
    id: "dasolsa",
    title: "다솔사",
    description: "단청이 고운 전각과 연등, 숲속 산사의 풍경을 하늘과 땅에서 담았습니다.",
    category: "nearby",
    src: "/videos/nearby-dasolsa.mp4",
    poster: "/videos/posters/nearby-dasolsa.jpg",
    duration: "0:39",
    place: "주변 볼거리",
  },
  {
    id: "seobongam",
    title: "서봉암",
    description: "숲속 축대 위 2층 법당과 굽이진 산길, 능선 너머 풍경을 담았습니다.",
    category: "nearby",
    src: "/videos/nearby-seobongam.mp4",
    poster: "/videos/posters/nearby-seobongam.jpg",
    duration: "0:24",
    place: "주변 볼거리",
  },
  {
    id: "sinhaesa",
    title: "신해사",
    description: "붉은 계단길을 따라 오르는 절과 화사한 전각을 담았습니다.",
    category: "nearby",
    src: "/videos/nearby-sinhaesa.mp4",
    poster: "/videos/posters/nearby-sinhaesa.jpg",
    duration: "0:55",
    place: "주변 볼거리",
  },
  {
    id: "poppy",
    title: "북천 양귀비 축제",
    description: "들판을 붉게 물들인 양귀비 꽃밭을 하늘에서 내려다봅니다.",
    category: "nearby",
    src: "/videos/nearby-poppy.mp4",
    poster: "/videos/posters/nearby-poppy.jpg",
    duration: "0:18",
    place: "주변 볼거리",
  },
  {
    id: "winegallery",
    title: "다래 와인갤러리",
    description: "터널 속 와인병 장식과 네온 조명이 어우러진 갤러리를 둘러봅니다.",
    category: "nearby",
    src: "/videos/nearby-winegallery.mp4",
    poster: "/videos/posters/nearby-winegallery.jpg",
    duration: "0:34",
    place: "주변 볼거리",
  },
  {
    id: "railpark",
    title: "하동 레일파크",
    description: "레일바이크와 열차, 들판 사이로 이어지는 철길을 담았습니다.",
    category: "nearby",
    src: "/videos/nearby-railpark.mp4",
    poster: "/videos/posters/nearby-railpark.jpg",
    duration: "0:47",
    place: "주변 볼거리",
  },
];

/** 체험 상품 상세 화면에 함께 보여 줄 영상 (상품 id → 영상 id) */
const experienceVideoIds: Record<string, string> = {
  chestnut: "chestnut",
};

export function getExperienceVideo(productId: string) {
  const videoId = experienceVideoIds[productId];
  return videoId ? getVideo(videoId) : null;
}

export function getVideo(id: string) {
  const video = siteVideos.find((item) => item.id === id);
  if (!video) throw new Error(`Unknown video: ${id}`);
  return video;
}
