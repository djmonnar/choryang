import type { GalleryPhoto } from "@/components/common/PhotoGallery";

/** gallery/<key>.webp (1440px) + gallery/<key>-thumb.webp (720×540) */
function photo(key: string, caption: string, alt = caption): GalleryPhoto {
  return {
    src: `/images/choryang/gallery/${key}.webp`,
    thumb: `/images/choryang/gallery/${key}-thumb.webp`,
    alt,
    caption,
  };
}

export const villageGallery: GalleryPhoto[] = [
  photo("p402", "마을 전경"),
  photo("p327", "초량강 물길"),
  photo("p025", "다슬기잡이 체험"),
  photo("p398", "마을 입구 표지석"),
  photo("p342", "교육장"),
  photo("p033", "초량강 하천 체험"),
  photo("p335", "교육장 내부"),
  photo("p391", "다슬기 하천 생태 체험 교육장"),
  photo("p036", "다리 아래 물길 체험"),
  photo("p521", "마을 축제장"),
  photo("p523", "편백숲 산책길"),
  photo("p022", "하천 생태 관찰"),
];

export const facilityGallery: GalleryPhoto[] = [
  photo("p342", "교육장"),
  photo("p335", "교육장 내부"),
  photo("p391", "다슬기 하천 생태 체험 교육장"),
  photo("p512", "초량도농교류센터"),
  photo("p376", "마을 식당"),
  photo("p352", "식당 내부"),
  photo("p516", "마을 축제장"),
  photo("p523", "편백숲"),
  photo("p327", "초량강"),
  photo("p401", "마을 입구 길"),
];

export const diningGallery: GalleryPhoto[] = [
  photo("p376", "마을 식당 외관"),
  photo("p352", "식당 내부"),
  photo("p363", "단체 식사 공간"),
  photo("p387", "샤워실"),
  photo("p388", "화장실·샤워실 건물"),
];

export const foodGallery: GalleryPhoto[] = [
  photo("p553", "시골 한상 차림"),
  photo("p552", "정갈한 반찬"),
  photo("p528", "참게 가리장"),
  photo("p073", "새싹삼 막걸리 한상"),
  photo("p542", "마을 식당 요리"),
  photo("p537", "도토리묵"),
  photo("p544", "계란말이"),
  photo("p541", "조개탕"),
];

/** 상품 상세 페이지 하단 사진 (상품 id 기준) */
export const productGalleries: Record<string, GalleryPhoto[]> = {
  "daseulgi-fish": [
    photo("p024", "초량강 다슬기·물고기잡이"),
    photo("p025", "물속에서 다슬기 찾기"),
    photo("p032", "뜰채로 물고기잡이"),
    photo("p033", "다 함께 강으로"),
    photo("p036", "다리 아래 물길 체험"),
    photo("p021", "초록빛 하천 생태 체험"),
    photo("p022", "관찰통으로 보는 하천 생물"),
  ],
  hangwa: [
    photo("p295", "완성된 한과"),
    photo("p148", "반죽 밀기"),
    photo("p149", "자갈에 굽는 한과"),
    photo("p319", "한과 만들기 체험키트"),
    photo("p293", "자갈한과 선물 상자"),
  ],
  "bean-room": [
    photo("p242", "제비콩방"),
    photo("p243", "제비콩방 침구장"),
    photo("p244", "침구"),
    photo("p237", "객실 비품"),
  ],
  "sword-bean-room": [
    photo("p228", "작두콩방 비품"),
    photo("p444", "객실 복도"),
    photo("p445", "숙소 계단"),
  ],
  "gourd-room": [
    photo("p248", "조롱박방 비품"),
    photo("p245", "조롱박방 입구"),
    photo("p444", "객실 복도"),
    photo("p445", "숙소 계단"),
  ],
  "daseulyong-room": [
    photo("p435", "다슬용방"),
    photo("p438", "욕실과 냉장고"),
    photo("p439", "다슬용방 출입문"),
    photo("p440", "침구장"),
    photo("p433", "다슬용방 문패"),
  ],
};

export interface NearbyPlace {
  id: string;
  name: string;
  kind: string;
  summary: string;
  videoId: string;
  photos: GalleryPhoto[];
}

/** 고객 제공 자료의 '주변 볼거리' (설명은 사진·영상에 보이는 내용만 적었습니다) */
export const nearbyPlaces: NearbyPlace[] = [
  {
    id: "dasolsa",
    name: "다솔사",
    kind: "사찰",
    summary: "단청이 고운 전각과 연등, 차밭 사이 돌계단이 어우러진 산사입니다.",
    videoId: "dasolsa",
    photos: [photo("p460", "다솔사 대웅전"), photo("p459", "산신각"), photo("p464", "연등"), photo("p463", "다솔사 전각")],
  },
  {
    id: "seobongam",
    name: "서봉암",
    kind: "암자",
    summary: "숲속 축대 위에 자리한 2층 법당과 굽이진 산길이 보이는 암자입니다.",
    videoId: "seobongam",
    photos: [photo("p471", "서봉암"), photo("p467", "서봉암 법당"), photo("p472", "숲속의 서봉암"), photo("p468", "서봉암에서 본 능선")],
  },
  {
    id: "sinhaesa",
    name: "신해사",
    kind: "사찰",
    summary: "소나무 언덕과 철쭉 사이로 화사한 전각이 자리한 절입니다.",
    videoId: "sinhaesa",
    photos: [photo("p479", "신해사 전각"), photo("p481", "신해사 본당"), photo("p475", "신해사 안내 표지")],
  },
  {
    id: "poppy",
    name: "북천 양귀비 축제",
    kind: "꽃 축제",
    summary: "붉은 양귀비가 들판 가득 피어나는 꽃 축제입니다.",
    videoId: "poppy",
    photos: [photo("p486", "양귀비 꽃밭"), photo("p482", "꽃밭 전경"), photo("p485", "양귀비 들판"), photo("p484", "양귀비 꽃")],
  },
  {
    id: "winegallery",
    name: "다래 와인갤러리",
    kind: "와인 갤러리",
    summary: "아치형 터널 안에 와인병 장식과 네온 조명이 있는 갤러리입니다.",
    videoId: "winegallery",
    photos: [photo("p447", "와인갤러리 입구"), photo("p449", "와인병 장식"), photo("p455", "와인 진열"), photo("p452", "네온 조명")],
  },
  {
    id: "railpark",
    name: "하동 레일파크",
    kind: "레일바이크",
    summary: "레일바이크와 열차, 들판 사이로 이어지는 철길을 즐길 수 있는 곳입니다.",
    videoId: "railpark",
    photos: [photo("p492", "레일바이크"), photo("p489", "역사 건물"), photo("p494", "철길과 들판"), photo("p491", "열차")],
  },
];
