export interface MainPopupContent {
  /** 값을 바꾸면 '오늘 하루 그만보기'를 누른 방문자에게도 새 팝업이 다시 보입니다. */
  id: string;
  enabled: boolean;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  href: string;
  linkLabel: string;
}

export const mainPopup: MainPopupContent = {
  id: "2026-12-daseulgi-village-poster",
  enabled: true,
  image: "/images/choryang/popup-daseulgi-village.webp",
  imageWidth: 768,
  imageHeight: 1310,
  alt: "맑고 깨끗한 자연의 품, 다슬기초량마을. 다슬기 잡기 체험, 청정 자연 속 힐링, 맛있는 다슬기 요리. 초량강에서 할머니와 아이가 다슬기를 잡는 그림",
  href: "/experiences/daseulgi-fish",
  linkLabel: "다슬기·물고기잡이 체험 보기",
};
