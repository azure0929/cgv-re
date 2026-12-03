const storeProducts = [
  {
    id: "kuni-egg-cheese-set",
    category: "콤보",
    name: "쿠니 에그치즈토스트 세트",
    detail: "토스트와 팝콘, 탄산음료 구성",
    price: 14500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0909/20260909034756_640.png",
  },
  {
    id: "black-truffle-ham-set",
    category: "콤보",
    name: "블랙트러플하몽세트",
    detail: "시그니처 팝콘과 탄산음료",
    price: 10000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1023/20261023037131_640.png",
  },
  {
    id: "black-truffle-ham-combo",
    category: "콤보",
    name: "블랙트러플하몽콤보",
    detail: "라지 반반 팝콘과 탄산음료 2잔",
    price: 14000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1023/20261023037232_640.png",
  },
  {
    id: "srepa-combo",
    category: "콤보",
    name: "스레파 콤보",
    detail: "부타동, 토스트, 팝콘과 탄산음료",
    price: 19500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1016/20261016036536_640.png",
  },
  {
    id: "butadong-set",
    category: "콤보",
    name: "부타동 세트",
    detail: "부타동과 팝콘, 탄산음료",
    price: 12500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1016/20261016036637_640.png",
  },
  {
    id: "coke-mini-backpack",
    category: "콤보",
    name: "코카-콜라 미니 백팩 키링 세트",
    detail: "미니 백팩 키링과 음료 구성",
    price: 9900,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0922/20260922035331_640.png",
  },
  {
    id: "black-truffle-popcorn-m",
    category: "팝콘",
    name: "블랙트러플하몽 팝콘 M",
    detail: "트러플 풍미를 더한 미디엄 팝콘",
    price: 7500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1023/20261023036936_640.png",
  },
  {
    id: "black-truffle-popcorn-l",
    category: "팝콘",
    name: "블랙트러플하몽 반반 팝콘 L",
    detail: "두 가지 맛을 함께 담은 라지 팝콘",
    price: 8500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1023/20261023037231_640.png",
  },
  {
    id: "limited-popcorn-bucket",
    category: "팝콘",
    name: "시즌 한정 팝콘 버킷 세트",
    detail: "재사용 가능한 버킷과 팝콘 구성",
    price: 8000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0716/20260716032531_640.png",
  },
  {
    id: "mario-powerup-popcorn",
    category: "팝콘",
    name: "마리오 파워업 팝콘",
    detail: "캐릭터 콘셉트의 달콤한 팝콘",
    price: 5500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0427/20260427028676_640.png",
  },
  {
    id: "popcorn-large",
    category: "팝콘",
    name: "팝콘 L",
    detail: "극장에서 즐기는 라지 사이즈",
    price: 6500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0201/211/000/001/00000201211000001903_640.png",
  },
  {
    id: "popcorn-medium",
    category: "팝콘",
    name: "팝콘 M",
    detail: "극장에서 즐기는 미디엄 사이즈",
    price: 5500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0201/307/000/001/00000201307000001003_640.png",
  },
  {
    id: "limited-can-cooler",
    category: "음료",
    name: "시즌 한정 캔쿨러 세트",
    detail: "캔쿨러와 탄산음료 구성",
    price: 13500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0716/20260716032732_640.png",
  },
  {
    id: "ade",
    category: "음료",
    name: "에이드",
    detail: "상큼하게 즐기는 탄산 음료",
    price: 6000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0202/012/000/024/00000202012000024403_640.png",
  },
  {
    id: "pink-lemon-ade",
    category: "음료",
    name: "핑크레몬에이드",
    detail: "레몬 풍미를 더한 에이드",
    price: 6000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0202/106/000/000/00000202106000000503_640.png",
  },
  {
    id: "soda-large",
    category: "음료",
    name: "셀프 탄산 L",
    detail: "원하는 맛으로 고르는 라지 탄산",
    price: 4000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0201/809/000/029/00000201809000029903_640.png",
  },
  {
    id: "soda-medium",
    category: "음료",
    name: "셀프 탄산 M",
    detail: "원하는 맛으로 고르는 미디엄 탄산",
    price: 3500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0201/809/000/029/00000201809000029803_640.png",
  },
  {
    id: "decaf-coldbrew",
    category: "음료",
    name: "BIG 디카페인 콜드브루",
    detail: "디카페인 원두로 즐기는 콜드브루",
    price: 6500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0202/302/000/006/00000202302000006603_640.png",
  },
  {
    id: "kuni-egg-cheese-toast",
    category: "스낵",
    name: "쿠니 에그치즈토스트",
    detail: "에그와 치즈를 넣은 토스트",
    price: 7500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0908/20260908034753_640.png",
  },
  {
    id: "butadong",
    category: "스낵",
    name: "부타동",
    detail: "일본식 돼지고기 덮밥",
    price: 6800,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1016/20261016036636_640.png",
  },
  {
    id: "kbo-set",
    category: "스낵",
    name: "시즌 한정 KBO 세트",
    detail: "구단 굿즈와 스낵 구성",
    price: 11500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0716/20260716032630_640.png",
  },
  {
    id: "mozzarella-sticks",
    category: "스낵",
    name: "롱모짜치즈스틱",
    detail: "치폴레 마요 소스와 함께 즐기는 치즈스틱",
    price: 7500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0722/20260722032834_640.png",
  },
  {
    id: "tteokbokki-chicken-cup",
    category: "스낵",
    name: "떡볶이&닭강정 컵팩",
    detail: "떡볶이와 닭강정을 담은 컵팩",
    price: 16900,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2025/1028/20251028019724_640.png",
  },
  {
    id: "whole-squid",
    category: "스낵",
    name: "한 마리 통통오징어",
    detail: "극장 간식으로 즐기는 통오징어",
    price: 10900,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/prd/old/fs/0000/0202/104/000/023/00000202104000023703_640.png",
  },
  {
    id: "shinchan-dancers-figure",
    category: "캐릭터굿즈",
    name: "짱구 댄서즈 피규어",
    detail: "짱구와 친구들을 담은 캐릭터 피규어",
    price: 16000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2025/1218/20251218021934_640.png",
    featured: true,
  },
  {
    id: "shinchan-2027-calendar",
    category: "캐릭터굿즈",
    name: "27년 짱구는못말려 캘린더",
    detail: "캘린더와 CGV 쿠폰 구성",
    price: 19000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1124/20261124038541_640.png",
    featured: true,
  },
  {
    id: "shinchan-baby-cleaner-keyring",
    category: "캐릭터굿즈",
    name: "짱구 베이비 클리너키링",
    detail: "7종 중 무작위로 제공되는 키링",
    price: 8500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1006/20261006036025_640.png",
    featured: true,
  },
  {
    id: "shinchan-gel-pen",
    category: "캐릭터굿즈",
    name: "짱구 떡잎상사 젤펜",
    detail: "떡잎상사 콘셉트의 캐릭터 젤펜",
    price: 4500,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/0509/20260509029227_640.png",
    featured: true,
  },
  {
    id: "pingu-hanbok-keyring",
    category: "캐릭터굿즈",
    name: "한복 핑구 인형키링",
    detail: "한복을 입은 핑구 인형 키링",
    price: 13000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1126/20261126038927_640.png",
  },
  {
    id: "pinga-hanbok-keyring",
    category: "캐릭터굿즈",
    name: "한복 핑가 인형키링",
    detail: "한복을 입은 핑가 인형 키링",
    price: 13000,
    image:
      "https://cdn.cgv.co.kr/cgvpsms/prdinfo/ips/PRD/2026/1126/20261126038827_640.png",
  },
];

export const storeData = storeProducts;
export const storeDataUpdatedAt = "2026-12-03";
export const storeSourceUrl = "https://cgv.co.kr/sto/fastOrder";
