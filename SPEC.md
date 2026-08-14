# 위스키 이상형 월드컵 — 요구사항 명세서 (SRS) v2

> 이 문서는 완성된 프로토타입(바닐라 HTML/CSS/JS 단일 파일, `whisky-worldcup.html`)의 동작을 정리한 명세서입니다.
> Claude Code는 이 명세를 기준으로 **React + Java(Spring Boot) 투스택 앱으로 재구성**합니다.
> 프로토타입과 데이터(`whiskies.json`)가 함께 제공됩니다. 기능 동작은 프로토타입이 정본(reference)입니다.

---

## 1. 개요

- **앱이름:** 위스키 이상형 월드컵 (Whisky World Cup)
- **한 줄 설명:** 위스키를 1:1 토너먼트로 대결시켜 최애 한 병을 가리는 웹앱.
- **현재 상태:** 바닐라 HTML/CSS/JS 단일 파일 프로토타입. 완전 동작. 백엔드 없음.
- **목표:**
  1. **(1차)** 프로토타입을 React + Material UI로 재구현 — 기능·화면은 프로토타입과 동일.
  2. **(2차)** Java(Spring Boot) 백엔드 추가 — 결과 저장, 인기 랭킹, 로그인, 위스키 데이터 관리(엑셀 다운로드).
- **타깃 환경:** 데스크톱/모바일 웹 브라우저. 반응형 지원.
- **UI 언어:** 한국어 우선. 위스키명은 영문 표기 + 한글 보조.

---

## 2. 기술 스택

### 2.1 프론트엔드
| 항목 | 기술 | 비고 |
|---|---|---|
| 프레임워크 | **React 18** | Vite 빌드 |
| UI 라이브러리 | **Material UI (MUI) v5** | 다크 테마 커스터마이징. 위스키 무드(앰버/스카치/오크 계열) 테마 적용 |
| 상태 관리 | React Context + useState/useReducer | 복잡도에 따라 Zustand 대안 허용 |
| 라우팅 | React Router v6 | |
| HTTP 클라이언트 | Axios 또는 fetch API | |
| 개발 서버 | Vite dev server | |

**MUI 적용 방향:**
- 프로토타입의 디자인 톤(다크 배경, 앰버/골드 강조색, 세리프 제목)을 MUI `createTheme`으로 재현.
- 기본 MUI 컴포넌트를 그대로 쓰되, 위스키 무드에 맞게 색상·폰트를 오버라이드.
- Picker의 브랜드 카드 → MUI `Card` / 모달 → MUI `Dialog` / 필터 pill → MUI `Chip` / 진행 바 → MUI `Stepper` 또는 커스텀 컴포넌트.

### 2.2 백엔드
| 항목 | 기술 | 비고 |
|---|---|---|
| 언어 | **Java 17** | |
| 프레임워크 | **Spring Boot 3.x** | |
| API 스타일 | REST (JSON) | |
| ORM | Spring Data JPA + Hibernate | |
| DB (초기) | H2 (개발) / **PostgreSQL** (운영) | |
| 빌드 | **Gradle** (또는 Maven) | |
| 테스트 | **JUnit 5 + Mockito** (TDD) | |
| 엑셀 처리 | **Apache POI** | 위스키 데이터 엑셀 다운로드 |
| 인증 (2차) | Spring Security + JWT | |

### 2.3 인프라 (배포, 참고)
- 프론트: S3 + CloudFront 정적 호스팅 (또는 Nginx 서빙)
- 백엔드: AWS EC2 (Ubuntu, t3.micro 프리티어 — 12개월 한정)
- DB: EC2 내 PostgreSQL 또는 AWS RDS
- 프로세스 관리: systemd 또는 pm2-style(`java -jar` + nohup)
- HTTPS: Let's Encrypt (certbot) + Nginx 리버스 프록시

---

## 3. 데이터 모델

초기 데이터는 `whiskies.json`으로 제공. 백엔드 도입 시 DB(RDB)로 이전.

### 3.1 JSON 구조 (초기, 프론트 직접 로드)
```json
{
  "brands": [
    {
      "brand": "Macallan",
      "kr": "맥캘란",
      "cat": "Scotch Single Malt",
      "country": "Scotland",
      "icon": "🥃",
      "exps": [
        { "en": "12 Sherry Oak", "kr": "12 셰리오크", "p": 3, "note": "유러피언 셰리 오크, 클래식 스타일" }
      ]
    }
  ],
  "distillery": {
    "Macallan": {
      "founded": 1824,
      "region": "스페이사이드, 스코틀랜드",
      "character": "…증류소 특징…",
      "style": "…하우스 스타일 경향…",
      "trivia": "…재미있는 이야기(선택 필드)…"
    }
  }
}
```

### 3.2 필드 정의
- **brand** (string): 브랜드 영문명. `distillery` 맵의 키와 일치.
- **kr** (string): 브랜드 한글명.
- **cat** (string): 카테고리. 10종 → 부록 A.
- **country** (string): 원산국.
- **icon** (string): 이모지 1개.
- **exps[].en**: 표현 영문명(브랜드명 제외). 전체명 = `brand + " " + en`.
- **exps[].kr**: 표현 한글명.
- **exps[].p** (int 1~5): 가격대 밴드. 1=~5만, 2=5–10만, 3=10–20만, 4=20–30만, 5=30만+. (700ml 국내 소매가 대략)
- **exps[].note** (string): 표현별 짧은 특징.
- **distillery[brand]**: 증류소 정보. `trivia` 필드는 선택(없을 수 있음).

### 3.3 DB 엔티티 (백엔드 도입 시)
```
Brand          : id(PK), nameEn, nameKr, category, country, icon
Expression     : id(PK), brandId(FK), nameEn, nameKr, priceBand(1-5), note
Distillery     : id(PK), brandId(FK, Unique), founded, region, character, style, trivia
TournamentResult : id(PK), championExpressionId(FK), bracketSize, playedAt, userId(FK nullable)
ResultPath     : id(PK), resultId(FK), roundName, winnerId(FK), loserId(FK)
User           : id(PK), email, passwordHash, createdAt   ← 로그인 기능 시 추가
```

### 3.4 현재 데이터 규모
- 브랜드 **110개**, 세부 표현 **351개**, 증류소 정보 **110개** (trivia 보유 38개).
- 카테고리별: Scotch Single Malt 37, Bourbon 18, World 11, Peated Islay 9, Japanese 9, Blended Scotch 8, Irish 8, Rye 5, Canadian 3, Tennessee 2.
- 국가: Scotland, USA, Japan, Ireland, Canada, Taiwan, India, Sweden, Wales, Australia, Israel, S.Africa, Korea.
- 가격밴드 분포: 밴드1=6, 2=45, 3=122, 4=90, 5=88.
- 한국 위스키 포함: 기원(Ki One), 김창수(Kim Chang Soo), 화요(Hwayo).

### 3.5 커스텀 항목
- 사용자가 목록에 없는 위스키를 직접 추가 가능. `cat: "Custom"`, `p: 0`(가격밴드 없음), 증류소 정보 없음. 상세보기(ⓘ) 버튼 미표시. 세션 중에만 유지(저장 시 유효).

---

## 4. 기능 요구사항

### 4.1 선택 화면 (Picker)
- **F-1. 브랜드 카드 그리드:** 브랜드들을 MUI Card로 표시. 아이콘·영문명·한글명·"N expressions"·선택 상태 배지·가격대 범위 태그.
- **F-2. 브랜드 → 표현 선택 (MUI Dialog):** 브랜드 카드 클릭 시 Dialog 오픈. 세부 표현 목록(개별 체크). 각 행은 전체명(영/한)·note·가격대 태그·ⓘ 상세보기 버튼·체크박스. Dialog 상단에 증류소 정보(지역·설립연도·특징·테이스팅 경향·trivia). 하단 툴바에 "전체 선택 / 전체 해제".
- **F-3. 선택 상태 배지:** 미선택 / 부분선택(N/총) / 전체선택 3단계 시각 구분.
- **F-4. 카테고리 필터 (MUI Chip):** All + 카테고리 10종 Chip 행. 각 Chip은 브랜드 수 표시.
- **F-5. 가격대 필터 (MUI Chip):** All + 5단계 Chip 행.
- **F-6. 검색 (MUI TextField):** 영문/한글 즉시 필터링.
- **F-7. 커스텀 추가:** 텍스트 입력 + 추가 버튼. 규칙은 3.5절.
- **F-8. 선택 요약:** 선택 개수 + 다음 대진 규모 태그(Round of N / N-bracket) 상시 표시.
- **F-9. 전체 해제 버튼.**
- **F-10. 시작 버튼:** 상단 고정 AppBar와 하단 CTA **두 곳**에 배치. 선택 2개 미만이면 비활성화.

### 4.2 자동 대진 생성 (Presets)
- **F-11. 강 수 선택 (MUI ToggleButtonGroup):** 16 / 32 / 64개.
- **F-12. 일반 프리셋 6종:** 버튼 클릭 시 선택 명단을 자동 채운다.
  - 🎲 완전 랜덤 — 전체에서 무작위
  - 🌍 밸런스 — 카테고리 골고루 (브랜드 중복 최소화)
  - 💰 가성비 — 저가 밴드(1–2) 위주, 부족분은 다른 밴드 보충
  - 🏆 프리미엄 — 고가 밴드(4–5) 위주
  - 🥃 입문자 — 유명·접근성 좋은 지정 브랜드의 입문 표현
  - 👑 클래식 — 각 브랜드의 대표(첫) 표현
- **F-13. 카테고리별 프리셋:** 카테고리마다 "이 카테고리만" 자동 생성. 브랜드 다양성 우선, 부족하면 같은 브랜드의 다른 표현으로 채움.
- **F-14. 매번 무작위:** 같은 프리셋도 누를 때마다 다른 조합.

### 4.3 토너먼트 진행 (Match)
- **F-15. 1:1 대결 (MUI Card):** 두 위스키 카드 대치. 카드 클릭 = 승자 선택. 각 카드에 카테고리·아이콘·영문명·한글명·가격대 태그·국가 표시.
- **F-16. 부전승(bye) 처리:** 참가자 수가 2의 거듭제곱이면 빈 슬롯 없이 부전승 처리.
- **F-17. 진행 표시 (MUI Stepper 또는 커스텀):** 라운드명(Round of N / Quarterfinal / Semifinal / Final) + "Match X of Y".
- **F-18. 게임 중 상세보기:** 각 대결 카드에 ⓘ IconButton. 클릭 시 상세 Dialog 오픈. 카드 선택과 이벤트 분리(stopPropagation). 게임 중 상세에는 명단 추가/제외 버튼 미표시. 커스텀 항목은 ⓘ 미표시.
- **F-19. 우승 화면:** 챔피언 카드 + "Road to victory"(라운드별 히스토리 목록).
- **F-20. 재시작:** "출전 명단 다시 선택" / "같은 명단으로 재대결".

### 4.4 상세 정보 (Detail, MUI Dialog)
- **F-21. 상세 Dialog:** 전체명(영/한)·가격대 태그·카테고리·표현별 note·증류소 정보(지역·설립연도·이야기·테이스팅 노트)·trivia 강조 박스(있을 때만).
- **F-22. 선택 화면에서 연 상세:** 하단에 "출전 명단에 추가 / 제외" 토글 버튼 포함.

### 4.5 위스키 데이터 엑셀 다운로드 (신규)
- **F-23. 엑셀 다운로드 버튼:** 선택 화면 상단 또는 별도 메뉴에 노출.
- **F-24. 다운로드 파일 형식:** `.xlsx` (Apache POI 생성). 파일명: `whisky-list-{YYYYMMDD}.xlsx`.
- **F-25. 시트 구성:**
  - **Sheet 1 "위스키 목록":** 전체 표현 351건을 한 행으로. 컬럼: 브랜드(영), 브랜드(한), 카테고리, 국가, 표현명(영), 표현명(한), 가격대(숫자), 가격대(레이블), 특징(note).
  - **Sheet 2 "증류소 정보":** 110개 브랜드 행. 컬럼: 브랜드(영), 브랜드(한), 설립연도, 지역, 증류소 이야기, 테이스팅 경향, 재미있는 이야기(trivia).
- **F-26. 헤더 스타일:** 첫 행은 굵게 + 배경색(주황/앰버 계열) 처리.
- **F-27. API 엔드포인트:** `GET /api/admin/export/whiskies` → 응답 헤더 `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, `Content-Disposition: attachment; filename="whisky-list-{date}.xlsx"`.
- **F-28. 초기 단계에서는 인증 불필요.** (로그인 기능 추가 후 관리자 권한으로 전환 가능)

---

## 5. 비기능 요구사항
- **NF-1. 반응형:** MUI `Grid` + Breakpoints 활용. 모바일(xs)~데스크톱(lg) 대응.
- **NF-2. 디자인 톤:** MUI `createTheme`으로 다크 팔레트 커스터마이징. 기본 색상: 배경 `#1c1006` 계열, 강조 `#d8a955`(앰버/골드). 제목 폰트는 Cormorant Garamond(세리프), 본문 Inter(산세리프) — Google Fonts CDN.
- **NF-3. 상태 관리:** 토너먼트 진행 상태(bracket, selected, matchIndex 등)는 React 상태로만 관리. localStorage 미사용(현재).
- **NF-4. 코드 품질 (프론트):** 컴포넌트는 역할별 분리. Props 타입 명시(TypeScript 또는 PropTypes).
- **NF-5. 코드 품질 (백엔드):** 패키지 구조는 레이어드 아키텍처(controller / service / repository / domain). TDD → 6절 참조.
- **NF-6. 접근성:** MUI의 기본 접근성 속성 유지. 버튼에 aria-label 제공.
- **NF-7. 성능:** 초기 로드 시 위스키 데이터를 API(백엔드 도입 전 정적 JSON fetch)로 가져옴. 데이터 캐싱(React Query 또는 단순 메모이제이션).

---

## 6. 백엔드 TDD 구조 (Spring Boot + JUnit 5)

### 6.1 원칙
- **Red → Green → Refactor** 사이클 준수.
- 모든 Service 클래스는 테스트 먼저 작성 후 구현.
- Controller는 MockMvc로 통합 테스트.
- Repository는 @DataJpaTest로 슬라이스 테스트.

### 6.2 테스트 레이어 구조
```
src/
├── main/
│   ├── java/com/whisky/worldcup/
│       ├── controller/        ← REST 컨트롤러
│       ├── service/           ← 비즈니스 로직
│       ├── repository/        ← JPA Repository 인터페이스
│       ├── domain/            ← Entity 클래스
│       ├── dto/               ← Request/Response DTO
│       ├── exception/         ← 커스텀 예외
└── test/
    ├── java/com/whisky/worldcup/
        ├── controller/        ← @WebMvcTest + MockMvc
        ├── service/           ← @ExtendWith(MockitoExtension) + Mockito
        ├── repository/        ← @DataJpaTest
```

### 6.3 주요 테스트 케이스 예시 (작성 대상)
| 대상 | 테스트 케이스 |
|---|---|
| `WhiskyService` | 전체 위스키 목록 반환 / 카테고리 필터 / 존재하지 않는 ID 요청 시 예외 |
| `ExcelExportService` | 엑셀 생성 결과에 시트 2개 포함 / 헤더 행 존재 / 데이터 행 수 일치 |
| `TournamentResultService` | 결과 저장 성공 / 챔피언 ID 없을 시 예외 / 랭킹 집계 정확성 |
| `WhiskyController` | `GET /api/whiskies` 200 응답 / `GET /api/admin/export/whiskies` xlsx Content-Type |
| `WhiskyRepository` | 카테고리별 조회 / 가격밴드별 조회 |

### 6.4 의존성 (build.gradle 주요 항목)
```groovy
dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-web'
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-security'  // 로그인 시
    implementation 'org.apache.poi:poi-ooxml:5.2.5'        // 엑셀 생성
    runtimeOnly 'org.postgresql:postgresql'
    runtimeOnly 'com.h2database:h2'                         // 개발용
    testImplementation 'org.springframework.boot:spring-boot-starter-test' // JUnit 5 + Mockito 포함
    testImplementation 'org.springframework.security:spring-security-test' // 인증 슬라이스 테스트
}
```

---

## 7. 프로젝트 구조

### 7.1 디렉토리 레이아웃
```
whisky-worldcup/
├── frontend/                     ← React 앱 (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── picker/           ← Picker, BrandCard, ExpressionDialog, PresetPanel
│   │   │   ├── match/            ← Arena, FighterCard, StageBar
│   │   │   ├── detail/           ← DetailDialog, DistilleryInfo, TriviaBox
│   │   │   └── common/           ← PriceBandChip, CategoryChip, SearchBar
│   │   ├── hooks/                ← useWhiskies, useTournament, usePresets
│   │   ├── services/             ← api.js (axios 래퍼)
│   │   ├── store/                ← Context 또는 Zustand store
│   │   ├── theme/                ← MUI theme 설정 (whiskeyTheme.js)
│   │   ├── utils/                ← tournament.js, presets.js, excel.js
│   │   ├── App.jsx
│   ├── public/
│   │   └── data/whiskies.json    ← 초기 정적 데이터 (백엔드 전까지 사용)
│   ├── package.json
│   ├── vite.config.js
│
├── backend/                      ← Spring Boot 앱
│   ├── src/main/java/com/whisky/worldcup/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── domain/
│   │   ├── dto/
│   │   ├── WhiskyWorldCupApplication.java
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml   ← H2 설정
│   │   ├── data.sql              ← 초기 데이터 INSERT (whiskies.json 기반)
│   ├── src/test/java/com/whisky/worldcup/
│   ├── build.gradle
│
├── SPEC.md                       ← 이 문서
├── README.md
```

### 7.2 API 엔드포인트 (백엔드)
| Method | Path | 설명 | 인증 |
|---|---|---|---|
| GET | `/api/whiskies` | 전체 브랜드+표현 목록 | 불필요 |
| GET | `/api/whiskies/{id}` | 표현 단건 조회 | 불필요 |
| GET | `/api/whiskies?category=&priceBand=` | 필터 조회 | 불필요 |
| GET | `/api/distilleries/{brandName}` | 증류소 정보 | 불필요 |
| GET | `/api/rankings` | 위스키별 우승 집계 | 불필요 |
| POST | `/api/results` | 토너먼트 결과 저장 | 불필요(초기) |
| GET | `/api/admin/export/whiskies` | **엑셀 다운로드** (.xlsx) | 불필요(초기) |
| POST | `/api/auth/login` | 로그인 (2차) | — |
| GET | `/api/me/history` | 내 히스토리 (2차) | 필요 |

---

## 8. 1차 작업: React + MUI 구현

프로토타입 기능을 React + MUI로 재구현. 기능·화면은 프로토타입과 동일.

**완료 기준 (AC):**
- AC-1. `public/data/whiskies.json`을 fetch해서 렌더링 (하드코딩 배열 제거).
- AC-2. F-1~F-22 모든 기능이 프로토타입과 동일하게 동작.
- AC-3. MUI 컴포넌트 사용. 커스텀 CSS는 `sx` prop 또는 `styled()` 사용.
- AC-4. `whiskeyTheme`으로 다크 팔레트 적용. MUI 기본 blue accent → 앰버/골드로 교체.
- AC-5. 모바일(375px 이상) + 데스크톱(1200px) 양쪽에서 레이아웃 깨짐 없음.
- AC-6. 빌드(`vite build`) 성공 + 콘솔 에러 없음.

---

## 9. 2차 작업: Spring Boot 백엔드

우선순위 순. 각 항목은 독립 브랜치로 작업.

- **B-1. 기본 API:** 위스키 목록/조회 API. DB에 `whiskies.json` 데이터 초기 적재.
- **B-2. 엑셀 다운로드 (F-23~F-28):** Apache POI로 2시트 xlsx 생성.
- **B-3. 결과 저장:** `POST /api/results` 구현.
- **B-4. 인기 랭킹:** `GET /api/rankings` 집계 쿼리.
- **B-5. 로그인:** Spring Security + JWT.
- **B-6. DB 이전:** H2 → PostgreSQL.

---

## 10. 배포 방향 (참고)
- **프론트:** S3 + CloudFront (정적), 또는 EC2 내 Nginx 서빙.
- **백엔드:** EC2 Ubuntu + `java -jar app.jar` + systemd 상주 + Nginx 리버스 프록시 + certbot HTTPS.
- **DB:** EC2 내 PostgreSQL 또는 RDS.
- EC2 프리티어(t3.micro)는 가입후 12개월 한정, 이후 과금 주의.
- 프론트·백엔드 분리 배포 권장 (CORS 설정 필요 → Spring `@CrossOrigin` 또는 SecurityConfig).

---

## 11. 범위 밖 (Out of scope)
- 결제/광고, 위스키 구매 연동, 실시간 멀티플레이, 다국어(한국어 외), 네이티브 앱.
- 위스키 가격은 대략적 추정이며 실시간 시세 연동 없음(화면 추정 안내 문구 유지).
- 위스키 데이터 **편집**(엑셀 업로드로 갱신)은 현재 범위 밖 (다운로드만 구현).

---

## 부록 A. 카테고리 목록 (cat 값)
`Scotch Single Malt`, `Peated Islay`, `Blended Scotch`, `Bourbon`, `Tennessee`, `Rye`, `Japanese`, `Irish`, `Canadian`, `World`, `Custom`(커스텀 항목 전용).

## 부록 B. 가격 밴드 라벨
| p | 라벨 | 이모지 | 기준 |
|---|---|---|---|
| 1 | ~5만 | 💚 | 5만원 미만 |
| 2 | 5–10만 | 💙 | 5만~10만 |
| 3 | 10–20만 | 💛 | 10만~20만 |
| 4 | 20–30만 | 🧡 | 20만~30만 |
| 5 | 30만+ | ❤️ | 30만 이상 |
| 0 | — | ⬜ | 커스텀 항목, 태그 없음 |
