// 포트폴리오 로컬 미리보기 서버
// 실행: node scripts/dev-portfolio.mjs   → 브라우저에서 http://localhost:3000
// 끄기: 이 창에서 Ctrl + C
//
// 하는 일
//   1. portfolio/.env.local → portfolio/config.js 생성 (방명록 연결 정보)
//   2. portfolio 폴더를 웹서버로 띄움 (이 컴퓨터에서만 접속 가능)
//      - Vercel처럼 /404 같은 주소에서 .html 생략 가능, 없는 주소는 404.html
//      - 점(.)으로 시작하는 파일(.env.local 등)은 절대 내보내지 않음

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildConfig } from '../portfolio/build-config.mjs';

const root = resolve(fileURLToPath(new URL('../portfolio/', import.meta.url)));
const port = Number(process.env.PORT) || 3000;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
};

async function findFile(urlPath) {
  let rel;
  try { rel = decodeURIComponent(urlPath.split('?')[0]); } catch { return null; }
  // 숨김 파일·상위 폴더 접근 차단
  if (rel.split('/').some((part) => part.startsWith('.'))) return null;
  const full = normalize(join(root, rel));
  if (full !== root && !full.startsWith(root + sep)) return null;

  for (const candidate of [full, join(full, 'index.html'), full + '.html']) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch { /* 다음 후보 */ }
  }
  return null;
}

try {
  buildConfig();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

createServer(async (req, res) => {
  const file = await findFile(req.url || '/');
  const target = file || join(root, '404.html');
  try {
    const body = await readFile(target);
    res.writeHead(file ? 200 : 404, {
      'Content-Type': types[extname(target)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(body);
  } catch {
    res.writeHead(500).end('server error');
  }
  console.log(`${file ? 200 : 404}  ${req.method} ${req.url}`);
}).listen(port, '127.0.0.1', () => {
  console.log(`\n🌐 포트폴리오 미리보기: http://localhost:${port}`);
  console.log('   끄려면 Ctrl + C\n');
});
