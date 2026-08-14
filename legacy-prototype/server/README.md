# 백엔드로 발전시키기

지금 `static-server.js`는 정적 파일만 서빙합니다(의존성 0).
로그인·결과 저장·랭킹 같은 기능을 붙이려면 아래 단계로 확장하세요.
각 단계는 Claude Code에 그대로 요청해도 됩니다.

---

## 단계 0. Express로 교체

```bash
npm init -y
npm install express
```

`server/app.js` (예시 뼈대):

```js
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// 여기에 API 라우트 추가 (아래 단계)

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
```

`package.json`의 start를 `node server/app.js`로 바꾸면 됩니다.

---

## 단계 1. 결과 저장 API + SQLite

처음엔 설치가 간단한 파일 기반 DB(SQLite)로 시작하는 걸 추천합니다.

```bash
npm install better-sqlite3
```

- `POST /api/results` — 토너먼트 우승 위스키 id를 받아 저장
- `GET /api/rankings` — 위스키별 우승 횟수 집계(전체 사용자 인기 순위)

> 프론트(app.js)에서 우승 확정 시 `fetch('/api/results', { method:'POST', ... })`로 전송하고,
> 결과 화면에 "이 위스키는 전체에서 N번 우승" 같은 걸 보여줄 수 있습니다.

---

## 단계 2. 로그인

- **간단 버전:** 세션 쿠키 또는 JWT로 자체 로그인
- **편한 버전:** 소셜 로그인(OAuth) — 카카오/구글 등
- 로그인이 생기면 "내 히스토리", "내 최애 위스키" 저장이 가능

---

## 단계 3. DB 이전 (선택)

사용자가 늘면 SQLite → PostgreSQL로 이전.
AWS를 쓴다면 RDS(관리형 PostgreSQL)나, 가벼우면 Lightsail 안에 직접 설치.

---

## 배포 시 (EC2 기준 요약)

1. EC2 인스턴스 생성 (Ubuntu, t3.micro 등)
2. 보안 그룹: 22(SSH), 80(HTTP), 443(HTTPS) 오픈
3. Node 설치 → 코드 업로드(git clone 또는 scp)
4. `npm install`
5. **pm2**로 프로세스 상시 실행: `npm i -g pm2 && pm2 start server/app.js`
6. **Nginx** 리버스 프록시로 80→3000 연결
7. **certbot(Let's Encrypt)**으로 무료 HTTPS
8. 도메인 연결(가비아/Route53 등)

> 이 단계는 배포 시점에 다시 요청하면 명령어까지 상세히 안내해 드릴 수 있어요.
