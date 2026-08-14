# 🥃 위스키 이상형 월드컵 (Whisky World Cup)

브랜드별 세부 표현 · 가격대 · 증류소 정보를 담은 위스키 토너먼트 웹앱.
110개 브랜드 / 351개 표현을 두고 32강(또는 16·64강) 이상형 월드컵을 진행합니다.

- 브랜드 → 세부 표현(숙성연수·에디션) 계층 선택
- 가격대 태그(~5만 / 5–10 / 10–20 / 20–30 / 30만+)와 가격 필터
- 카테고리 필터(싱글몰트/피트/버번/재패니즈/한국 위스키 등)
- 자동 대진 프리셋(랜덤·밸런스·가성비·프리미엄·입문자·클래식·카테고리별)
- 위스키/증류소 상세 정보 + 재미있는 이야기(게임 중에도 확인 가능)

---

## 1. 로컬에서 실행하기

**필요한 것: [Node.js](https://nodejs.org) (18 이상 권장) 하나뿐.** npm install 조차 필요 없습니다.

```bash
# 프로젝트 폴더에서
node server/static-server.js
```

또는

```bash
npm start
```

그다음 브라우저에서 **http://localhost:3000** 접속.

> 포트를 바꾸려면: `PORT=8080 node server/static-server.js`

Node 없이 그냥 파일만 열어봐도 됩니다 — `public/index.html`을 브라우저로 직접 열면 대부분 동작해요. (단, 나중에 `data/whiskies.json`을 fetch로 불러오게 바꾸면 `file://`에서는 CORS로 막히므로 그때는 위 서버로 실행해야 합니다.)

---

## 2. 프로젝트 구조

```
whisky-worldcup/
├── README.md                   ← 지금 이 파일
├── package.json                ← 실행 스크립트
├── .gitignore
├── public/                     ← 브라우저에 그대로 전달되는 정적 파일
│   ├── index.html              ← 앱 본체 (현재는 HTML+CSS+JS+데이터가 한 파일)
│   └── data/
│       └── whiskies.json       ← 위스키 데이터(브랜드/표현/증류소) — 백엔드 확장 대비 분리본
└── server/
    ├── static-server.js        ← 의존성 없는 정적 서버 (지금 단계)
    └── README.md               ← 백엔드로 발전시키는 방법
```

**중요:** 지금은 `index.html` 안에 위스키 데이터가 그대로 들어 있어 그 자체로 완결 동작합니다.
`public/data/whiskies.json`은 그 데이터를 똑같이 분리해 둔 것으로, 다음 단계(아래 3번) 리팩터링과 백엔드 확장의 출발점입니다.

---

## 3. 다음 단계 — Claude Code로 이어서 작업하기

이 폴더를 그대로 Claude Code에 열고 아래 순서로 요청하면 매끄럽게 확장됩니다.

### 3-1. (권장 첫 작업) 데이터와 코드 분리 리팩터링
현재 `index.html` 한 파일에 마크업·스타일·로직·데이터가 모두 들어 있습니다.
유지보수와 백엔드 확장을 위해 다음처럼 나누는 걸 추천합니다.

```
public/
├── index.html      ← 마크업 + <link>/<script> 참조만
├── styles.css      ← <style> 내용 이동
├── app.js          ← <script> 로직 이동, 데이터는 fetch('/data/whiskies.json')로 로드
└── data/whiskies.json
```

> Claude Code 요청 예시:
> "index.html에 인라인으로 들어있는 CSS를 styles.css로, JS를 app.js로 분리하고,
>  하드코딩된 BRANDS·DISTILLERY 배열은 public/data/whiskies.json을 fetch해서 쓰도록 바꿔줘.
>  기존 동작(선택·프리셋·상세보기·토너먼트)은 그대로 유지해야 해."

### 3-2. 백엔드 붙이기 (로그인 / 결과 저장 / 랭킹)
`server/README.md`에 단계별 가이드가 있습니다. 요약하면:

1. **정적 서버 → Express로 교체** (`npm init`, `npm i express`)
2. **API 라우트 추가** — 예: `POST /api/results`(우승 기록 저장), `GET /api/rankings`(인기 위스키 집계)
3. **DB 연결** — 처음엔 SQLite(파일 기반, 설치 간단)로 시작 → 나중에 PostgreSQL/RDS로 이전
4. **로그인** — 간단히는 세션/JWT, 또는 소셜 로그인(OAuth)

> 백엔드가 생기면 프론트의 "우승 결과"를 서버로 보내 전체 사용자 인기 순위, 나만의 히스토리 저장 등이 가능해집니다.

---

## 4. 배포 (나중에)

지금은 로컬 실행/정리 단계이지만, 배포 시 선택지를 미리 적어둡니다.

| 방식 | 난이도 | 비용 | 적합한 때 |
|---|---|---|---|
| **정적 호스팅** (S3+CloudFront, Netlify, Vercel, GitHub Pages) | 쉬움 | 무료~저렴 | 지금처럼 프론트만 있을 때 |
| **AWS EC2** | 중간 | 프리티어 12개월 후 과금 | 백엔드 서버를 직접 굴릴 때 |
| **AWS Amplify / Lightsail** | 중간 | 저렴 | 프론트+간단 백엔드 |

- **백엔드 확장 예정**이므로, 프론트는 정적 호스팅에 두고 백엔드 API만 EC2/Lightsail/서버리스에 올리는 "분리 배포"가 깔끔합니다.
- EC2로 갈 경우: Node 설치 → 이 서버(또는 Express) 실행 → `pm2`로 프로세스 유지 → Nginx 리버스 프록시 → 도메인/HTTPS(Let's Encrypt) 순서. 배포 시점에 다시 도와드릴 수 있어요.

---

## 라이선스
MIT (개인 프로젝트 자유 사용)
