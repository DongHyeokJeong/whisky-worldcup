# 🥃 위스키 이상형 월드컵 (Whisky World Cup)

브랜드별 세부 표현 · 가격대 · 증류소 정보를 담은 위스키 토너먼트 웹앱.
110개 브랜드 / 351개 표현을 두고 16·32·64강 이상형 월드컵을 진행합니다.

`SPEC.md`(요구사항 명세서 v2)를 기준으로 React + MUI 프론트엔드와 Spring Boot 백엔드로 재구성했습니다.

---

## 1. 프로젝트 구조

```
whisky-worldcup/
├── frontend/              ← React 18 + MUI + Vite
├── backend/                ← Spring Boot 3.5 (Java 17, Maven)
├── legacy-prototype/       ← 원본 바닐라 JS 프로토타입 (참고용, 더 이상 수정하지 않음)
├── SPEC.md                 ← 요구사항 명세서
└── README.md                ← 이 파일
```

## 2. 빠르게 실행하기

### 2-1. 프론트엔드만 (백엔드 없이도 완전 동작)

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 http://localhost:5173 접속. `public/data/whiskies.json`을 fetch해서 그리기 때문에 백엔드 없이도 선택·프리셋·토너먼트·상세보기가 전부 동작합니다.

### 2-2. 백엔드 (선택)

```bash
cd backend
mvn spring-boot:run
```

기본 프로필은 `dev`(H2 인메모리 DB)이며 `http://localhost:8080`에서 뜹니다. 기동 시 `data.sql`로 브랜드 110개·표현 351개·증류소 110개가 자동 적재됩니다.

- API 문서: 아래 4절
- H2 콘솔: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:whiskydb`, 사용자 `sa`, 비밀번호 없음)
- 데모 로그인 계정: `demo@whisky.com` / `password123`

프론트엔드가 백엔드의 결과 저장·랭킹·엑셀 다운로드·로그인 API를 쓰게 하려면 `frontend/.env.local`에 다음을 추가하세요.

```
VITE_API_BASE_URL=http://localhost:8080
```

(위스키 목록 자체는 스펙 AC-1에 따라 항상 정적 `whiskies.json`에서 읽습니다 — 백엔드가 꺼져 있어도 게임은 그대로 됩니다.)

---

## 3. 프론트엔드 (React + MUI)

- `src/theme/whiskeyTheme.js` — 프로토타입의 다크 앰버 톤(`#1c1006` 배경 / `#d8a955` 골드)을 MUI `createTheme`으로 재현.
- `src/components/picker` — 브랜드 카드 그리드, 표현 선택 다이얼로그, 자동 대진 프리셋 패널.
- `src/components/match` — 1:1 대결 카드, 라운드 진행바, 챔피언 결과 화면.
- `src/components/detail` — 증류소 정보 · trivia 상세 다이얼로그.
- `src/hooks/useTournament.js` — 브래킷 상태머신(부전승 처리 포함). `src/utils/tournament.js`에 순수 함수로 분리해 테스트 용이.
- `src/store/SelectionContext.jsx` — 선택 상태(Context, NF-3: React state만 사용, localStorage 미사용).

빌드: `npm run build` (Vite). 콘솔 에러 없이 빌드 및 전체 플레이 경로(선택 → 대진 → 우승) 동작을 Playwright로 검증했습니다.

## 4. 백엔드 (Spring Boot)

레이어드 아키텍처(`controller / service / repository / domain / dto`)와 TDD(JUnit5 + Mockito + MockMvc + `@DataJpaTest`)로 구성했습니다. `mvn test`로 전체 테스트(37개) 실행.

### API

| Method | Path | 설명 | 인증 |
|---|---|---|---|
| GET | `/api/whiskies` | 브랜드+표현 목록 (`?category=&priceBand=` 필터) | 불필요 |
| GET | `/api/whiskies/{id}` | 표현 단건 조회 | 불필요 |
| GET | `/api/distilleries/{brandName}` | 증류소 정보 | 불필요 |
| GET | `/api/rankings` | 챔피언 우승 집계 | 불필요 |
| POST | `/api/results` | 토너먼트 결과 저장 (로그인 시 계정에 연결) | 불필요 |
| GET | `/api/admin/export/whiskies` | 엑셀 다운로드 (.xlsx, 2시트) | 불필요 |
| POST | `/api/auth/register` | 회원가입 | — |
| POST | `/api/auth/login` | 로그인 (JWT 발급) | — |
| GET | `/api/me/history` | 내 토너먼트 히스토리 | **필요** (Bearer JWT) |

### 참고 (SPEC 대비 구현 메모)

- `TournamentResult`/`ResultPath`는 우승자·대결자를 **이름(문자열)** 로 저장합니다. 세션 한정 커스텀 항목(SPEC 3.5)은 DB에 존재하지 않는 위스키라 FK로 강제할 수 없기 때문입니다. `championExpressionId`는 실제 DB 표현일 때만 채워지는 참고용 nullable 컬럼입니다.
- `/api/auth/register`는 SPEC 7.2 표에는 없지만, 로그인 기능이 시드 계정 하나로만 동작하지 않도록 추가한 최소 회원가입 엔드포인트입니다.
- DB: 기본은 H2(`dev` 프로필). `prod` 프로필(`application-prod.yml`)로 PostgreSQL 전환 가능 — 환경변수 `DB_HOST/DB_PORT/DB_NAME/DB_USERNAME/DB_PASSWORD`.
- `backend/scripts/generate-data-sql.mjs` — `whiskies.json`이 갱신되면 `node backend/scripts/generate-data-sql.mjs`로 `data.sql`을 재생성하세요.

---

## 5. 배포 (참고, SPEC 10절)

- 프론트: S3 + CloudFront 정적 호스팅 또는 EC2 Nginx.
- 백엔드: EC2 + `java -jar` + systemd + Nginx 리버스 프록시 + certbot HTTPS. `app.jwt.secret`/`app.cors.allowed-origins`는 반드시 환경변수로 재정의.
- DB: RDS PostgreSQL 권장.

---

## 라이선스
MIT (개인 프로젝트 자유 사용)
