// 의존성 없는 정적 파일 서버 (Node.js 내장 모듈만 사용)
// 실행:  node server/static-server.js
// 접속:  http://localhost:3000
//
// npm install 이 필요 없어서 어디서든 바로 돌아갑니다.
// 나중에 백엔드(API)를 붙이면 이 파일을 Express 등으로 교체하면 됩니다.

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, '..', 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  // 쿼리스트링 제거 후 경로 정규화 (상위 디렉토리 탈출 방지)
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  const safePath = path
    .normalize(urlPath)
    .replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT, safePath);

  // ROOT 밖으로 나가는 요청 차단
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('403 Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404 Not Found</h1>');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n  🥃 위스키 월드컵 서버 실행 중`);
  console.log(`  → http://localhost:${PORT}\n`);
  console.log(`  종료하려면 Ctrl+C\n`);
});
