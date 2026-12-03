// 방명록 설정 파일(config.js) 만들기
//   - 내 컴퓨터: portfolio/.env.local 을 읽음
//   - Vercel:    프로젝트 환경변수(SUPABASE_URL, SUPABASE_ANON_KEY)를 읽음
// 실행: node portfolio/build-config.mjs
//
// 안전장치: 관리자 키(service_role / sb_secret_)가 들어오면 파일을 만들지 않고 멈춤.
// anon(공개용) 키는 원래 브라우저에 보이는 키라서 config.js에 들어가도 괜찮음.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

function readEnvFile(path) {
  if (!existsSync(path)) return {};
  const out = {};
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return out;
}

export function mask(key) {
  return key ? key.slice(0, 8) + '***' : '(없음)';
}

// 키 종류 확인: 공개용이면 null, 문제가 있으면 이유를 돌려줌
function checkKey(key) {
  if (key.startsWith('sb_secret_')) return '관리자용 secret 키예요';
  if (key.startsWith('sb_publishable_')) return null;
  const parts = key.split('.');
  if (parts.length !== 3) return '키 형식을 알아볼 수 없어요';
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (payload.role !== 'anon') return `role이 "${payload.role}" 이에요 (anon 이어야 함)`;
    return null;
  } catch {
    return '키 형식을 알아볼 수 없어요';
  }
}

export function buildConfig() {
  const file = readEnvFile(join(here, '.env.local'));
  const url = (process.env.SUPABASE_URL || file.SUPABASE_URL || '').replace(/\/+$/, '');
  const anonKey = process.env.SUPABASE_ANON_KEY || file.SUPABASE_ANON_KEY || '';
  const target = join(here, 'config.js');

  if (!url || !anonKey) {
    // 설정이 없어도 사이트 배포는 되도록: 방명록만 "준비 중"으로 표시
    writeFileSync(target, 'window.GUESTBOOK_CONFIG = null;\n');
    console.warn('⚠️  SUPABASE_URL / SUPABASE_ANON_KEY 가 없어요 → 방명록은 "준비 중"으로 표시됩니다.');
    return false;
  }
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) {
    throw new Error(`SUPABASE_URL 형식이 이상해요: ${url}`);
  }
  const problem = checkKey(anonKey);
  if (problem) {
    throw new Error(`🚨 config.js를 만들지 않았어요: ${problem}. 공개용 anon 키만 넣어 주세요.`);
  }

  const config = { url, anonKey };
  writeFileSync(target, `window.GUESTBOOK_CONFIG = ${JSON.stringify(config)};\n`);
  console.log(`✅ config.js 생성 — URL: ${url} / 키: ${mask(anonKey)}`);
  return true;
}

// 직접 실행했을 때만 동작 (다른 스크립트에서 불러올 때는 실행 안 함)
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    buildConfig();
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
