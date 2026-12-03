import theater01 from "@/assets/theater01.webp";
import theater02 from "@/assets/theater02.webp";
import theater03 from "@/assets/theater03.webp";
import theater04 from "@/assets/theater04.webp";
import theater05 from "@/assets/theater05.webp";
import theater06 from "@/assets/theater06.webp";

export const theaterData = [
  {
    id: "imax",
    name: "IMAX",
    category: "몰입형",
    description: "압도적인 스크린과 섬세한 사운드로 장면 속에 들어가는 경험.",
    image: theater01,
    tag: "BIG SCREEN",
  },
  {
    id: "screenx",
    name: "SCREENX",
    category: "몰입형",
    description: "정면을 넘어 좌우 벽면까지 이어지는 파노라마 스크린.",
    image: theater02,
    tag: "PANORAMIC",
  },
  {
    id: "4dx",
    name: "4DX",
    category: "몰입형",
    description: "바람과 움직임, 환경 효과가 더해지는 액션 시네마.",
    image: theater03,
    tag: "MOVE WITH IT",
  },
  {
    id: "gold-class",
    name: "GOLD CLASS",
    category: "프리미엄",
    description: "리클라이너 좌석과 여유로운 동선으로 즐기는 프리미엄 관람.",
    image: theater04,
    tag: "PRIVATE LOUNGE",
  },
  {
    id: "cine-de-chef",
    name: "CINE de CHEF",
    category: "프리미엄",
    description: "다이닝과 영화를 함께 즐기는 특별한 저녁.",
    image: theater05,
    tag: "DINE & MOVIE",
  },
  {
    id: "cine-kids",
    name: "CINE KIDS",
    category: "스페셜",
    description: "가족 관객을 위한 편안하고 즐거운 관람 공간.",
    image: theater06,
    tag: "FOR EVERYONE",
  },
];
