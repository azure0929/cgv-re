const cgvMovieUrl = (movieId) =>
  `https://cgv.co.kr/cnm/cgvChart/movieChart/${movieId}`;

const cgvTrailerUrl = (movieId, fileName) =>
  fileName
    ? `https://cdn.cgv.co.kr/cgvpomsfilm/vodCGVa/${movieId}/${fileName}`
    : "";

const youtubeTrailers = {
  "dune-part-3": {
    youtubeId: "kikZn258jvE",
    trailerSourceLabel: "Warner Bros. Korea",
  },
  "dune-part-2-special": {
    youtubeId: "BR5YCAxjbwc",
    trailerSourceLabel: "Warner Bros. Korea",
  },
  "shinchan-yokai-vacation": {
    youtubeId: "1PlABXle2PA",
    trailerSourceLabel: "Tooniverse",
  },
  "baby-shark-santa": {
    youtubeId: "-bNUVMv51i4",
    trailerSourceLabel: "Pinkfong! Baby Shark",
  },
  "im-hero-stadium-2": {
    youtubeId: "U6cGSBne2Gs",
    trailerSourceLabel: "임영웅",
  },
  snowfall: {
    youtubeId: "UFMBTPqJ5Hk",
    trailerSourceLabel: "쇼박스 SHOWBOX",
  },
  "love-wifi-palace": {
    youtubeId: "QX_NF4fTMVo",
    trailerSourceLabel: "스튜디오 디에이치엘 · 테이크원컴퍼니",
  },
  "attack-on-titan": {
    youtubeId: "BiW6VVPirbg",
    trailerSourceLabel: "AniplusTV",
  },
  "chiikawa-mermaid-island": {
    youtubeId: "-DjykB2XImc",
    trailerSourceLabel: "CJ ENM Movie",
  },
  "hex-witch-kingdom": {
    youtubeId: "TfgeA9uUneg",
    trailerSourceLabel: "Disney Korea",
  },
  "sad-tropics": {
    youtubeId: "Ej97lubBViM",
    trailerSourceLabel: "마인드마크",
  },
  "before-we-say-goodbye": {
    youtubeId: "8Cq04ZjNg7o",
    trailerSourceLabel: "미디어캐슬",
  },
  "bts-arirang-jakarta": {
    youtubeId: "xzTFYPnoum8",
    trailerSourceLabel: "BANGTANTV",
  },
  "perfect-invitation": {
    youtubeId: "047aY8Lf-aU",
    trailerSourceLabel: "그린나래미디어",
  },
  "inside-llewyn-davis": {
    youtubeId: "uOHmCX9_tVs",
    trailerSourceLabel: "안다미로 필름",
  },
  "parallel-tales-decalogue": {
    youtubeId: "o6lZ1tlc94k",
    trailerSourceLabel: "MDS스피어",
  },
  "fall-2-deadpoint": {
    youtubeId: "ec4ueoL2dhM",
    trailerSourceLabel: "바이포엠스튜디오",
  },
  "project-sekai-live": {
    youtubeId: "fPgup656LSk",
    trailerSourceLabel: "프로젝트 세카이 공식 채널",
  },
  "hunger-games-sunrise": {
    youtubeId: "17XdAVm8uSg",
    trailerSourceLabel: "헝거게임 코리아",
  },
  hope: {
    youtubeId: "DrNM5QhAr_M",
    trailerSourceLabel: "플러스엠 엔터테인먼트",
  },
  "la-la-land": {
    youtubeId: "fYRCixyKTVI",
    trailerSourceLabel: "판씨네마",
  },
  "king-and-the-clown": {
    youtubeId: "9sxEZuJskvM",
    trailerSourceLabel: "쇼박스 SHOWBOX",
  },
  "gdragon-uber-mensch": {
    youtubeId: "r9dVQC_UjBo",
    trailerSourceLabel: "OfficialGDRAGON",
  },
  "blue-giant": {
    youtubeId: "JXD2v-GeZuc",
    trailerSourceLabel: "판씨네마",
  },
  "tokyo-godfathers": {
    youtubeId: "SV_cHJFHSUQ",
    trailerSourceLabel: "I POP+OSSAK Entertainment",
  },
};

const currentChart = [
  {
    id: "dune-part-3",
    cgvId: "30001790",
    title: "듄-파트 3",
    genre: "SF",
    age: "12세 관람가",
    releaseDate: "2026-12-16",
    runtime: "2시간 30분",
    ticketRate: "52.1%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001790/30001790_320.jpg",
    trailerFile: "30001790_414173_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "dune-part-2-special",
    cgvId: "30001992",
    title: "듄-파트 2 특별판",
    genre: "SF",
    age: "12세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "6.8%",
    eggScore: "99%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001992/30001992_320.jpg",
  },
  {
    id: "shinchan-yokai-vacation",
    cgvId: "30001948",
    title: "극장판 짱구는 못말려-기기괴괴! 나의 요괴 바캉스",
    genre: "애니메이션",
    age: "전체 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "6.4%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001948/30001948_320.jpg",
    trailerFile: "30001948_414313_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "baby-shark-santa",
    cgvId: "30001771",
    title: "아기상어 크리스마스 스페셜-산타 선발 대회",
    genre: "애니메이션",
    age: "전체 관람가",
    releaseDate: "2026-12-05",
    runtime: "CGV 상세 확인",
    ticketRate: "5.3%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001771/30001771_320.jpg",
    trailerFile: "30001771_414376_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "im-hero-stadium-2",
    cgvId: "30001783",
    title: "임영웅│아임 히어로 더 스타디움 2",
    genre: "콘서트",
    age: "전체 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "5.1%",
    eggScore: "99%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001783/30001783_320.jpg",
  },
  {
    id: "snowfall",
    cgvId: "30001643",
    title: "폭설",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "4.8%",
    eggScore: "89%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001643/30001643_320.jpg",
    trailerFile: "30001643_413170_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "love-wifi-palace",
    cgvId: "30001787",
    title: "러브 와이파이 궁",
    genre: "로맨스",
    age: "12세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "2.9%",
    eggScore: "87%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001787/30001787_320.jpg",
    trailerFile: "30001787_414220_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "attack-on-titan",
    cgvId: "78656",
    title: "극장판 진격의 거인-자유의 날개",
    genre: "애니메이션",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "1.6%",
    eggScore: "96%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000078/78656/78656_320.jpg",
    trailerFile: "78656_414374_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "chiikawa-mermaid-island",
    cgvId: "30001367",
    title: "극장판 치이카와-인어 섬의 비밀",
    genre: "애니메이션",
    age: "전체 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "1.4%",
    eggScore: "93%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001367/30001367_320.jpg",
    trailerFile: "30001367_411582_origin.m4v#t=0.5",
  },
  {
    id: "hex-witch-kingdom",
    cgvId: "30001452",
    title: "헥스-마녀왕국",
    genre: "판타지",
    age: "전체 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "1.3%",
    eggScore: "95%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001452/30001452_320.jpg",
    trailerFile: "30001452_413605_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "sad-tropics",
    cgvId: "30001811",
    title: "슬픈 열대",
    genre: "드라마",
    age: "청소년 관람불가",
    runtime: "CGV 상세 확인",
    ticketRate: "1.2%",
    eggScore: "81%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001811/30001811_320.jpg",
    trailerFile: "30001811_413731_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "before-we-say-goodbye",
    cgvId: "30001810",
    title: "머지않아, 이별입니다",
    genre: "드라마",
    age: "12세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "1.0%",
    eggScore: "89%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001810/30001810_320.jpg",
    trailerFile: "30001810_413894_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "bts-arirang-jakarta",
    cgvId: "30001755",
    title: "BTS WORLD TOUR ‘ARIRANG’ IN JAKARTA- LIVE VIEWING",
    genre: "콘서트",
    age: "12세 관람가",
    releaseDate: "2026-12-29",
    runtime: "CGV 상세 확인",
    ticketRate: "0.8%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001755/30001755_320.jpg",
  },
  {
    id: "perfect-invitation",
    cgvId: "30001576",
    title: "완벽한 초대",
    genre: "스릴러",
    age: "청소년 관람불가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.7%",
    eggScore: "83%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001576/30001576_320.jpg",
    trailerFile: "30001576_413321_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "inside-llewyn-davis",
    cgvId: "77390",
    title: "인사이드 르윈",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.7%",
    eggScore: "92%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000077/77390/77390_320.jpg",
    trailerFile: "77390_413395_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "parallel-tales-decalogue",
    cgvId: "30001802",
    title: "패러렐 테일즈-데칼로그",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.7%",
    eggScore: "92%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001802/30001802_320.jpg",
    trailerFile: "30001802_414287_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "fall-2-deadpoint",
    cgvId: "30001322",
    title: "폴2-데드포인트",
    genre: "스릴러",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.7%",
    eggScore: "87%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001322/30001322_320.jpg",
    trailerFile: "30001322_413594_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "project-sekai-live",
    cgvId: "30001940",
    title: "(라이브뷰잉)Project SEKAI COLORFUL LIVE 6th - Crossing - Live Viewing Kobe",
    genre: "콘서트",
    age: "전체 관람가",
    releaseDate: "2026-12-27",
    runtime: "CGV 상세 확인",
    ticketRate: "0.6%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001940/30001940_320.jpg",
  },
  {
    id: "hunger-games-sunrise",
    cgvId: "30001551",
    title: "헝거게임 50번째 추첨의 날",
    genre: "액션 · SF",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.5%",
    eggScore: "92%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001551/30001551_320.jpg",
    trailerFile: "30001551_413027_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "hope",
    cgvId: "30001297",
    title: "호프",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.4%",
    eggScore: "85%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001297/30001297_320.jpg",
    trailerFile: "30001297_410227_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "mark-lee-windmill",
    cgvId: "30001994",
    title: "‘우리 맠얘하자’ Mark Lee Studio Album [WINDMILL]",
    genre: "콘서트",
    age: "관람 등급 정보 확인",
    releaseDate: "2026-12-04",
    runtime: "CGV 상세 확인",
    ticketRate: "0.4%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001994/30001994_320.jpg",
  },
  {
    id: "pierrot-le-fou",
    cgvId: "89727",
    title: "미치광이 피에로",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.3%",
    eggScore: "85%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000089/89727/89727_320.jpg",
    trailerFile: "89727_237694_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "la-la-land",
    cgvId: "79273",
    title: "라라랜드",
    genre: "로맨스 · 뮤지컬",
    age: "12세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.3%",
    eggScore: "94%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000079/79273/79273_320.jpg",
    trailerFile: "79273_412670_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "thirst",
    cgvId: "38622",
    title: "박쥐",
    genre: "스릴러",
    age: "청소년 관람불가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.3%",
    eggScore: "99%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000038/38622/38622_320.jpg",
  },
  {
    id: "lacuna-anemoia",
    cgvId: "30001979",
    title: "Lacuna (라쿠나) EP 'anemoia' 음악감상회",
    genre: "공연",
    age: "관람 등급 정보 확인",
    releaseDate: "2026-12-05",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001979/30001979_320.jpg",
  },
  {
    id: "king-and-the-clown",
    cgvId: "30000927",
    title: "왕과 사는 남자",
    genre: "드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    eggScore: "97%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030000/30000927/30000927_320.jpg",
    trailerFile: "30000927_407732_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "gdragon-uber-mensch",
    cgvId: "30000418",
    title: "지드래곤 인 시네마 [위버맨쉬]",
    genre: "콘서트",
    age: "12세 관람가",
    releaseDate: "2026-12-09",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030000/30000418/30000418_320.jpg",
  },
  {
    id: "blue-giant",
    cgvId: "87298",
    title: "블루 자이언트",
    genre: "애니메이션 · 음악",
    age: "12세 관람가",
    releaseDate: "2026-12-09",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000087/87298/87298_320.jpg",
    trailerFile: "87298_219328_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "tokyo-godfathers",
    cgvId: "30001973",
    title: "크리스마스에 기적을 만날 확률",
    genre: "애니메이션",
    age: "12세 관람가",
    releaseDate: "2026-12-09",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001973/30001973_320.jpg",
    trailerFile: "30001973_414061_1200_128_960_540.mp4#t=0.5",
  },
  {
    id: "toni-erdmann",
    cgvId: "79485",
    title: "토니 에드만",
    genre: "코미디 · 드라마",
    age: "15세 관람가",
    runtime: "CGV 상세 확인",
    ticketRate: "0.2%",
    eggScore: "90%",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000079/79485/79485_320.jpg",
    trailerFile: "79485_143169_1200_128_960_540.mp4#t=0.5",
  },
];

export const movieData = [
  {
    id: "avengers-doomsday",
    title: "어벤져스: 둠스데이",
    titleEn: "AVENGERS: DOOMSDAY",
    genre: "액션 · SF",
    runtime: "상영시간 미공개",
    age: "관람 등급 미공개",
    releaseDate: "2026-12-18",
    label: "MARVEL OFFICIAL TRAILER",
    artwork: "doomsday",
    inChart: false,
    inSpotlight: true,
    synopsis: "Marvel Korea 공식 메인 예고편입니다.",
    posterUrl:
      "https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/030001/30001943/30001943_320.jpg",
    youtubeId: "Oae1ZnQ15gQ",
    trailerSourceLabel: "Marvel Korea",
    trailerSourceUrl: "https://www.youtube.com/watch?v=Oae1ZnQ15gQ",
    youtubeSearchUrl:
      "https://www.youtube.com/results?search_query=%EC%96%B4%EB%B2%A4%EC%A0%B8%EC%8A%A4+%EB%91%A0%EC%8A%A4%EB%8D%B0%EC%9D%B4+%EC%98%88%EA%B3%A0%ED%8E%B8",
    officialUrl:
      "https://www.marvel.com/articles/movies/avengers-doomsday-final-trailer",
    sourceUrl: "https://www.marvel.com/movies/avengers-doomsday",
  },
  ...currentChart.map((movie, index) => ({
    ...movie,
    ...youtubeTrailers[movie.id],
    titleEn: "",
    age: movie.age || "등급 정보 공식 확인",
    runtime: movie.runtime || "CGV 상세 확인",
    label: `CGV CHART · ${index + 1}`,
    artwork: "film",
    synopsis: `CGV 공식 무비차트 ${index + 1}위 스냅샷입니다.`,
    sourceUrl: cgvMovieUrl(movie.cgvId),
    trailerSourceUrl: youtubeTrailers[movie.id]
      ? `https://www.youtube.com/watch?v=${youtubeTrailers[movie.id].youtubeId}`
      : "",
    youtubeSearchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${movie.title} 예고편`
    )}`,
    trailerUrl: cgvTrailerUrl(movie.cgvId, movie.trailerFile),
    inChart: true,
    inSpotlight: Boolean(movie.releaseDate),
  })),
];

export const catalogUpdatedAt = "2026-12-03";
