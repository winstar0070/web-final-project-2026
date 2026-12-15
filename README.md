# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제:** 브랜드 소개 — 가상 치킨 브랜드의 메뉴, 브랜드 철학, 이벤트, 매장 정보 및 온라인 문의 기능을 제공하는 반응형 웹사이트
- **브랜드명:** 바삭치킨 (BASAK CHICKEN) — “오늘 밤, 제일 바삭한 치킨”을 슬로건으로 하는 가상 브랜드
- **타깃:** 치킨 메뉴와 가격을 간편하게 확인하려는 20~30대 대학생·직장인, 단체 주문이나 가맹 상담을 문의하려는 고객
- **기획 의도:** 메인 페이지에서 브랜드의 대표 메뉴·약속·이벤트를 서로 다른 레이아웃으로 한눈에 보여주고, 문의하기 페이지에서 입력 검증과 접수 완료 모달까지 자연스럽게 이어지도록 구성했다.

## 2. 페이지 구성 (섹션 4개 이상)

모든 페이지에 공통 헤더(로고, GNB, 다크모드 토글, 모바일 햄버거 메뉴)와 공통 푸터를 배치하고, 메인 페이지(`index.html`)와 문의하기 페이지(`contact.html`)를 중심으로 메뉴(`menu.html`), 브랜드 소개(`story.html`) 페이지가 서로 링크로 연결된다.

### 메인 페이지 (`index.html` — 5개 섹션)

| 순서 | 섹션 | 레이아웃 및 주요 내용 |
| --- | --- | --- |
| 1 | 히어로 배너 | Swiper 슬라이더 기반 3장 프로모션 배너(슬로건, 대표 사진, 페이지 이동 버튼) |
| 2 | 인기 메뉴 | 3열 사진 카드 그리드(PC 3열 / 태블릿 2열 / 모바일 1열), 대표 치킨 3종 사진·설명·가격 |
| 3 | 바삭치킨의 약속 | 2단 에디토리얼 레이아웃(왼쪽 브랜드 철학 소개 + 오른쪽 번호형 원칙 리스트 3개) |
| 4 | 진행 중인 이벤트 | 2열 공지형 카드, 버튼 클릭 시 이벤트 상세 모달(`#event-modal`) 열기·닫기 |
| 5 | 매장·문의 안내 | 하단 CTA 배너(대표번호, 매장별 영업시간 안내, 전국 매장 요약 및 `contact.html` 이동 버튼) |

### 문의하기 페이지 (`contact.html`)

- **가맹 및 단체주문 문의 폼:** 문의 종류, 이름, 연락처, 이메일, 문의 내용 5개 필수 입력 항목에 대해 제출 시 유효성 검사를 수행하고, 사용자가 항목을 다시 입력하면 기존 오류 표시를 해제한다. 검증을 통과하면 성공 모달(`#success-modal`)을 표시한다.
- **전국 매장 안내:** 서울·경기·부산 지역 필터 버튼과 매장 5곳 정보 카드

### 추가 브랜드 페이지

- **메뉴 (`menu.html`):** 전체·치킨·사이드·음료 카테고리 필터와 뼈/순살 옵션·수량별 예상 가격 확인 모달(`#detail-modal`)
- **브랜드 소개 (`story.html`):** 브랜드 이야기, 조리 과정 3단계, 브랜드 연혁

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 적용 위치 | 사용할 이유 |
| --- | --- | --- |
| Swiper (`v11.2.10`) | `index.html` 히어로 배너 (`.hero-swiper`) | 여러 프로모션과 대표 메뉴를 자동 재생·화살표·페이지네이션·모바일 터치 스와이프로 직관적으로 보여주기 위해 적용했다. |
| AOS (`v2.3.4`) | 전 페이지 주요 섹션 (`data-aos="fade-up"`) | 스크롤 위치에 맞춰 각 섹션이 부드럽게 등장하는 시각적 효과를 간결하게 구현하기 위해 적용했다. |

## 4. 필수 요건 배치 계획

| 필수 요건 | 배치 위치 | 구현 내용 |
| --- | --- | --- |
| 1. 반응형 | 전체 페이지 (`style.css`, `common.js`) | 기본 스타일 + 미디어쿼리 2개(`1024px`, `768px`)로 PC·태블릿·모바일 3단계 반응형 적용, 모바일에서는 `#hamburger-btn` 클릭으로 `#gnb` 메뉴를 여닫는 햄버거 메뉴로 전환 |
| 2. 다크모드 | 전체 페이지 공통 헤더 (`#dark-mode-btn`) | 토글 버튼 클릭 시 `body`에 `dark-mode` 클래스를 전환하고 `:root`와 `body.dark-mode` CSS 변수로 전체 페이지 색상 전환 (`index.html`, `contact.html` 포함 전 페이지 적용) |
| 3. 모달 | `index.html` (`#event-modal`), `contact.html` (`#success-modal`), `menu.html` (`#detail-modal`) | 버튼/폼 제출로 열리고, 닫기(`×`)·확인/닫기 버튼·배경 클릭·`Escape` 키로 닫히는 모달 구현 |
| 4. 폼 에러 확인 | `contact.html` (`#contact-form`, `contact.js`) | 필수 입력 5개(문의 종류·이름·연락처·이메일·문의 내용) 검사, 연락처·이메일 정규식 형식 검사, 항목별 `.msg` 에러 메시지 표시, 검증 통과 시 성공 모달 표시 |
| 5. 라이브러리 | `index.html` (Swiper + AOS), `contact.html`·`menu.html`·`story.html` (AOS) | CDN으로 외부 연결 후 `index.js`와 `common.js`에서 초기화하여 슬라이더와 스크롤 애니메이션이 실제로 동작 |

---

# 코드 설명

## 문항 1. JavaScript: 다크모드 토글 흐름

다크모드 토글 버튼을 클릭했을 때 화면 전체의 색상이 전환되는 과정은 **HTML 버튼 → JS 클릭 이벤트 연결 → `toggleDarkMode` 함수 실행 → `body`의 `dark-mode` 클래스 추가·제거 → CSS 변수 재정의** 순서로 동작한다.

### 1단계: 이벤트 대상 요소 및 클릭 이벤트 연결 (`index.html`, `contact.html`, `common.js`)

모든 페이지의 공통 헤더 안에 `id="dark-mode-btn"`인 버튼을 배치한다.

```html
<button type="button" id="dark-mode-btn" class="theme-btn" aria-pressed="false">다크모드</button>
```

`common.js`에서는 `document.getElementById('dark-mode-btn')`으로 버튼 요소를 찾아 `darkModeBtn` 변수에 저장한 뒤, 요소가 존재할 때 `addEventListener('click', toggleDarkMode)`로 **클릭(`click`) 이벤트**를 연결한다.

```js
// common.js
const darkModeBtn = document.getElementById('dark-mode-btn');

if (darkModeBtn) {
	darkModeBtn.addEventListener('click', toggleDarkMode);
}
```

### 2단계: 이벤트 실행 함수 동작 및 클래스 추가·제거 방식 (`common.js`)

사용자가 `#dark-mode-btn` 버튼을 클릭하면 `toggleDarkMode` 함수가 실행된다.

```js
// common.js
function toggleDarkMode() {
	document.body.classList.toggle('dark-mode');

	if (document.body.classList.contains('dark-mode')) {
		darkModeBtn.textContent = '라이트모드';
		darkModeBtn.setAttribute('aria-pressed', 'true');
	} else {
		darkModeBtn.textContent = '다크모드';
		darkModeBtn.setAttribute('aria-pressed', 'false');
	}
}
```

- **클래스 추가·제거 방식:** `document.body.classList.toggle('dark-mode')`는 `<body>` 태그에 `dark-mode` 클래스가 없으면 추가하고, 이미 존재하면 제거한다.
- **버튼 상태 동기화:** 이어서 `document.body.classList.contains('dark-mode')`로 현재 다크모드 적용 여부를 확인해, 다크모드가 켜진 상태면 버튼 문구를 `라이트모드`와 `aria-pressed="true"`로 바꾸고, 꺼진 상태면 `다크모드`와 `aria-pressed="false"`로 되돌린다.

### 3단계: CSS에서 클래스 변화로 화면 색상이 바뀌는 원리 (`style.css`)

`style.css`에서는 기본 라이트모드 색상을 `:root`에 CSS 변수로 정의하고, `body.dark-mode` 선택자에서 동일한 이름의 CSS 변수 값을 어두운 테마 색상으로 재정의한다.

```css
/* style.css (핵심 변수 및 스타일 발췌) */
:root {
	--bg-main: #fafaf9;
	--bg-header: #fafaf9;
	--bg-card: #ffffff;
	--bg-soft: #f2f1ee;
	--bg-input: #ffffff;
	--text-main: #141414;
	--text-sub: #4a4a4a;
	/* ... 보조 색상 변수 일부 생략 */
	--border-color: #dedcd7;
	--accent: #141414;
	--on-accent: #ffffff;
	/* ... 나머지 변수 일부 생략 */
}

body.dark-mode {
	color-scheme: dark;
	--bg-main: #111111;
	--bg-header: #111111;
	--bg-card: #1a1a1a;
	--bg-soft: #242424;
	--bg-input: #111111;
	--text-main: #f4f4f2;
	--text-sub: #b8b8b4;
	/* ... 보조 색상 변수 일부 생략 */
	--border-color: #303030;
	--accent: #f4f4f2;
	--on-accent: #111111;
	/* ... 나머지 변수 일부 생략 */
}

body {
	background-color: var(--bg-main);
	color: var(--text-main);
	/* ... 폰트 및 레이아웃 속성 일부 생략 */
}
```

`body.dark-mode`에서 재정의한 CSS 변수는 하위 자식 요소로 상속되며 `:root`에 선언된 기본값보다 우선 적용된다. 따라서 `body`, `.site-header`, `.card`, `.btn`, `.form-box`, `.modal-box`, `.site-footer` 등 `var(--...)` 변수를 참조하는 모든 요소가 JavaScript의 `dark-mode` 클래스 전환 한 번으로 즉시 어두운 테마와 밝은 테마 사이를 오가게 된다.

---

## 문항 2. HTML + CSS: 반응형 영역 설명

화면 너비에 따라 구조와 배치 방식이 크게 바뀌는 **공통 헤더 내비게이션(GNB → 모바일 햄버거 메뉴) 영역**을 기준으로 설명한다.

### 1. HTML 구조 (`index.html` 기준 — 페이지별 활성 메뉴에 `active` 및 `aria-current="page"` 적용)

```html
<header class="site-header">
	<div class="container header-inner">
		<a href="index.html" class="logo">바삭치킨</a>
		<nav class="gnb" id="gnb" aria-label="주 메뉴">
			<ul class="menu">
				<li><a href="index.html" class="active" aria-current="page">홈</a></li>
				<li><a href="menu.html">메뉴</a></li>
				<li><a href="story.html">브랜드 소개</a></li>
				<li><a href="contact.html">문의하기</a></li>
			</ul>
		</nav>
		<div class="header-actions">
			<button type="button" id="dark-mode-btn" class="theme-btn" aria-pressed="false">다크모드</button>
			<button type="button" id="hamburger-btn" class="hamburger-btn" aria-label="메뉴 열기" aria-expanded="false" aria-controls="gnb">
				<span class="hamburger-line"></span>
				<span class="hamburger-line"></span>
				<span class="hamburger-line"></span>
			</button>
		</div>
	</div>
</header>
```

- `<header class="site-header">` 내부에 `.container.header-inner` 플렉스 컨테이너를 두고, 왼쪽에 로고(`.logo`), 로고와 액션 영역 사이에 내비게이션(`<nav class="gnb" id="gnb">`와 `<ul class="menu">`), 오른쪽에 액션 영역(`.header-actions`: 다크모드 버튼 + 햄버거 버튼 `.hamburger-btn`)을 배치했다.

### 2. 기본 CSS(PC·태블릿)와 미디어쿼리 조건 (`style.css`)

기본 스타일(화면 너비 `769px` 이상)에서는 메뉴를 가로로 나열하고 햄버거 버튼을 숨긴다. 화면 너비가 **`768px` 이하**가 되면 `@media (max-width: 768px)` 조건이 적용된다.

```css
/* 기본 스타일 (PC / 태블릿, 헤더 관련 속성 발췌) */
.container {
	padding: 0 24px;
	/* ... width, max-width, margin 일부 생략 */
}

.header-inner {
	display: flex;
	align-items: center;
	justify-content: space-between;
	min-height: 68px;
	gap: 16px;
}

.gnb {
	display: block;
}

.menu {
	display: flex;
	flex-direction: row;
	gap: 24px;
}

.menu a {
	display: inline-block;
	padding: 6px 2px;
	border-bottom: 2px solid transparent;
	/* ... 색상 및 전환 속성 일부 생략 */
}

.hamburger-btn {
	display: none;
	/* ... 크기 및 정렬 속성 일부 생략 */
}

/* 모바일 미디어쿼리 (768px 이하, 헤더 관련 속성 발췌) */
@media (max-width: 768px) {
	.container {
		padding: 0 16px;
	}

	.header-inner {
		min-height: 60px;
	}

	.hamburger-btn {
		display: flex;
	}

	.gnb {
		display: none;
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		background-color: var(--bg-header);
		border-bottom: 1px solid var(--border-color);
		padding: 16px 20px;
	}

	.gnb.open {
		display: block;
	}

	.menu {
		flex-direction: column;
		gap: 6px;
	}

	.menu a {
		display: block;
		width: 100%;
		padding: 10px 4px;
		border-bottom: 1px solid var(--border-color);
	}

	.theme-btn {
		padding: 6px 10px;
		font-size: 13px;
	}
	/* ... 본문 섹션 반응형 속성 일부 생략 */
}
```

### 3. 속성별 변화 및 이유

| 선택자 | 바뀌는 CSS 속성 | 기본값 (`> 768px`) → 모바일 (`<= 768px`) | 변화 이유 및 역할 |
| --- | --- | --- | --- |
| `.container` | `padding` | `0 24px` → `0 16px` | 좁은 모바일 화면에서 헤더 좌우 여백을 줄여 로고와 버튼 영역이 충분한 가로 폭을 확보하도록 한다. |
| `.header-inner` | `min-height` | `68px` → `60px` | 좁은 모바일 화면에서 상단 헤더가 세로 공간을 과도하게 차지하지 않도록 높이를 줄인다. |
| `.hamburger-btn` | `display` | `none` → `flex` | PC에서는 불필요한 햄버거 버튼을 숨겼다가, 모바일 폭에서만 3줄 아이콘 버튼을 화면에 나타나게 한다. |
| `.gnb` | `display` | `block` → `none` (`.gnb.open`일 때 `block`) | 좁은 화면에서 메뉴가 로고·버튼과 겹치지 않도록 평소에는 숨기고, 햄버거 버튼 클릭으로 `open` 클래스가 붙을 때만 펼쳐지게 한다. |
| `.gnb` | `position`, `top`, `left`, `right` | 기본 흐름(`static`) → `absolute`, `top: 100%`, `left: 0`, `right: 0` | `position: sticky`인 `.site-header`의 바로 아래쪽 전체 너비를 덮는 드롭다운 패널 형태로 메뉴가 열리게 한다. |
| `.gnb` | `background-color`, `border-bottom`, `padding` | 없음 → 헤더 배경·하단 구분선·여백 추가 | 본문 위에 겹쳐 열리는 드롭다운 메뉴가 아래 콘텐츠와 깔끔하게 구분되도록 경계를 만든다. |
| `.menu` | `flex-direction`, `gap` | `row`, `24px` → `column`, `6px` | 가로 배치된 4개 메뉴 항목을 세로 리스트 형태로 바꿔 모바일에서 줄바꿈 깨짐 없이 한눈에 읽히게 한다. |
| `.menu a` | `display`, `width`, `padding`, `border-bottom` | `inline-block`, 콘텐츠 너비, `6px 2px`, 투명 하단선 → `block`, `100%`, `10px 4px`, `1px` 구분선 | 손가락으로 터치하기 쉽도록 각 메뉴 링크가 가로 전체 영역을 차지하고 항목 간 구분이 명확해지게 한다. |
| `.theme-btn` | `padding`, `font-size` | `7px 14px`, `14px` → `6px 10px`, `13px` | 로고와 햄버거 버튼 사이 좁은 공간에서도 다크모드 버튼이 줄바꿈되지 않고 깔끔하게 들어가도록 크기를 조절한다. |

### 4. 최종 화면 변화

- **PC·태블릿 (`769px` 이상):** 헤더 한 줄에 로고, 가로 4개 메뉴(`홈`, `메뉴`, `브랜드 소개`, `문의하기`), 다크모드 버튼이 나란히 표시되며 햄버거 버튼은 보이지 않는다.
- **모바일 (`768px` 이하):** 상단 바에는 로고와 다크모드 버튼, 햄버거 버튼만 남아 레이아웃 깨짐 없이 정리된다. 햄버거 버튼을 누르면 `common.js`의 `toggleMobileMenu` 함수가 `#gnb`에 `open` 클래스를 토글하여 헤더 바로 아래로 세로형 드롭다운 메뉴가 펼쳐지고, 햄버거 버튼을 다시 누르면 `toggleMobileMenu`로 닫힌다. 또한 메뉴 링크 선택, `Escape` 키 입력, 화면 폭 `768px` 초과 리사이즈 시에는 `closeMobileMenu`가 실행되어 자동으로 닫힌다.
