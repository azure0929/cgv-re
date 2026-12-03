# CGV 리뉴얼

영화 탐색부터 예매 직전까지의 여정을 인터랙티브하게 경험할 수 있도록 CGV 웹사이트를 리뉴얼했습니다.

- **배포:** [https://cgv-re.vercel.app/](https://cgv-re.vercel.app/)
- **작업:** 2024.07 · **리팩터링:** 2026.12.03

## 1. CGV를 선택한 이유

영화, 극장, 예매, 스토어가 하나의 서비스 안에서 연결되어 있어 다양한 사용자 흐름을 개선할 수 있습니다. 영화의 시각적 매력과 참여형 경험을 함께 보여줄 수 있어 웹 퍼블리셔·프론트엔드 포트폴리오 주제로 선택했습니다.

## 2. 문제와 리뉴얼 방향

콘텐츠를 단순히 나열하는 대신 영화 발견부터 예매 여정까지 자연스럽게 이어지도록 화면과 인터랙션을 재구성했습니다. 둠스데이 메인 비주얼과 참여형 미션을 중심으로 구성하고, 데스크톱·모바일에서 마우스와 터치로 이용할 수 있도록 반응형 UI를 적용했습니다.

## 3. 핵심 기능

| 기능 | 구현 내용 |
| --- | --- |
| 영화 탐색 | 장르 필터, 영화 찜, 포스터·예고편 모달, 극장·이벤트 정보 |
| 둠스데이 미션 | 신호 순서 기억 게임. 참여 +3P, 성공 +10P를 하루 한 번 적립 |
| 개봉 예정작 | 영화 선택, 호버·터치로 상세 정보 표시, 알림 상태 데모 |
| 예매 여정 | 영화 → 극장 → 날짜·시간 → 좌석 → 결제 전 확인의 5단계 |
| 스토어 | 상품 카테고리·상세 정보·장바구니 데모 |
| 로그인·회원가입 | 로그인 필수 기능을 안내하고, 브라우저 내 데모 계정으로 상태 관리 |

예매 좌석은 실제로 선점되지 않으며 결제·주문은 처리하지 않습니다. 포인트에는 현금 가치가 없고, 로그인 정보와 포인트는 이 브라우저에만 저장되는 포트폴리오 데모입니다.

**미션 시작 시 로그인 여부를 확인하고, 동일 행동의 포인트 중복 적립을 막습니다.**

```js
const startChallenge = () => {
  if (!user) {
    setAuthRequired(true);
    return;
  }
  awardPoints(`signal-entry:${day}`, 3);
  setInput([]);
  setHighlightIndex(0);
  setPhase("reveal");
  setMessage("신호를 기억하세요.");
};

if (wallet.awards.includes(actionKey)) return current;
```

### 영화 좌석 선택 구현

좌석표는 7개 열과 10개 번호를 React로 렌더링합니다. 선택 상태는 `selectedSeats`로 관리하며, 이미 선택한 좌석을 누르면 해제되고 선택 불가 좌석은 비활성화됩니다. 최대 8석 제한과 선택 인원에 따른 예상 금액도 상태에서 계산합니다. 각 좌석은 키보드·터치로 조작할 수 있는 버튼이며 `aria-label`, `aria-pressed`로 상태를 전달합니다. 좌석 데이터는 데모용으로 실제 좌석 선점이나 결제에는 연결되지 않습니다.

```js
const handleSeatToggle = (seat) => {
  if (unavailableSeats.has(seat)) return;
  setSelectedSeats((current) => {
    if (current.includes(seat)) {
      return current.filter((item) => item !== seat);
    }
    if (current.length >= 8) return current;
    return [...current, seat];
  });
};

const estimate = selectedSeats.length * seatPrice;
```

### 주요 기능 화면

아래 이미지는 `npm start`로 실행한 화면에서 각 기능 섹션만 캡처했습니다. 전체 페이지 캡처는 포함하지 않았습니다.

<table>
  <thead>
    <tr>
      <th>둠스데이 메인 · 개봉 카운트다운과 공식 예고편</th>
      <th>신호 기억 미션 · 게임 참여와 포인트 보상</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><img src="./screenshots/hero-section.png" alt="둠스데이 메인 히어로 섹션" width="100%" /></td>
      <td><img src="./screenshots/point-mission.png" alt="신호 기억 포인트 미션 섹션" width="100%" /></td>
    </tr>
    <tr>
      <th>영화 차트 · 장르 필터, 찜, 예고편</th>
      <th>영화 카드 · 예고편 재생과 예매 진입</th>
    </tr>
    <tr>
      <td><img src="./screenshots/movie-filters.png" alt="영화 장르 필터와 포스터, 찜·예고편 기능" width="100%" /></td>
      <td><img src="./screenshots/movie-card.png" alt="영화 포스터와 예고편, 예매 여정 버튼" width="100%" /></td>
    </tr>
    <tr>
      <th>개봉 예정작 · 라인업과 상세 정보</th>
      <th>스토어 · 카테고리, 상품, 장바구니</th>
    </tr>
    <tr>
      <td><img src="./screenshots/upcoming-section.png" alt="개봉 예정작 상세 정보와 라인업 섹션" width="100%" /></td>
      <td><img src="./screenshots/store-products.png" alt="스토어 카테고리와 상품, 장바구니" width="100%" /></td>
    </tr>
    <tr>
      <th>예매 데모 · 5단계 영화 선택 흐름</th>
      <th>로그인 보호 · 제한 기능 안내 모달</th>
    </tr>
    <tr>
      <td><img src="./screenshots/booking-flow.png" alt="영화 선택과 예매 5단계 진행 표시" width="100%" /></td>
      <td><img src="./screenshots/login-gate.png" alt="로그인이 필요한 기능 안내 모달" width="100%" /></td>
    </tr>
    <tr>
      <th colspan="2">좌석표 선택 · 선택/불가 상태와 최대 8석 제한</th>
    </tr>
    <tr>
      <td colspan="2"><img src="./screenshots/seat-selection.png" alt="상영관 좌석표에서 선택 좌석과 선택 불가 좌석을 구분한 화면" width="100%" /></td>
    </tr>
  </tbody>
</table>

## 4. 사용 기술과 선택 이유

| 구분 | 기술 | 선택 이유 |
| --- | --- | --- |
| UI | React 18, JavaScript | 컴포넌트 재사용과 상태 기반 인터랙션 |
| 스타일 | Sass (SCSS) | 컴포넌트별 스타일 구성과 반응형 레이아웃 |
| 라우팅 | React Router DOM 6 | 메인·예매 데모 화면 이동과 URL 상태 관리 |
| 아이콘 | Font Awesome | 일관된 아이콘 표현 |
| 개발·빌드 | Create React App, CRACO | 기존 프로젝트의 실행·빌드 환경 유지 |
| 테스트 | Jest, React Testing Library | 사용자 동작과 컴포넌트 회귀 확인 |

### 크로스 브라우징 점검

- 프로덕션은 `>0.2%, not dead, not op_mini all`, 개발은 최신 Chrome·Firefox·Safari를 `package.json`의 Browserslist 대상으로 둡니다. IE와 Opera Mini는 지원 범위에서 제외합니다.
- 빌드된 CSS에서 Autoprefixer의 `-webkit-backdrop-filter` 출력을 확인했습니다. `color-mix()`에는 `@supports` 대체 스타일이 있고, `text-wrap: balance`는 미지원 브라우저에서도 기본 줄바꿈으로 동작하는 점진적 향상입니다.
- 로컬 빌드에서 `caniuse-lite` 데이터가 오래됐다는 경고가 확인됐습니다. 브라우저 타깃을 최신 기준으로 판단하려면 지원 데이터 갱신이 필요합니다.
- 실제 브라우저별 수동 검증은 Chromium에서만 진행했습니다. Firefox·Safari 실기 검증을 완료한 것으로 간주하지 않습니다.

시맨틱 HTML, ARIA 레이블, 키보드 포커스, `prefers-reduced-motion`과 반응형 미디어 쿼리를 적용했습니다. 인증 데모는 Web Crypto API의 PBKDF2 해시와 `localStorage`·`sessionStorage`를 사용하며, 실제 서비스 인증을 대체하지 않습니다.

## 5. 구현 중 문제와 해결

- **로그인 전에도 주요 기능에 접근할 수 있는 흐름:** 영화 찜·포인트·장바구니·예매 진입부에서 로그인 상태를 확인하고 공통 로그인 안내 모달로 연결했습니다.
- **반복 참여로 포인트가 중복 적립될 수 있는 문제:** 계정별 보상 내역에 행동 키를 기록하고, 이미 지급한 키는 다시 적립하지 않도록 처리했습니다.
- **외부 예고편의 자막 제공 여부가 영상마다 다른 문제:** 공식 영상과 출처 링크를 표시하고 한국어 자막을 우선 요청합니다. 실제 자막 제공 여부는 YouTube 영상 설정에 따라 달라질 수 있습니다.
- **실제 예매·결제로 오해할 수 있는 문제:** 좌석 선택부터 결제 전 확인까지만 구현하고, 좌석 선점·주문·결제가 발생하지 않는 데모임을 화면에 안내했습니다.
