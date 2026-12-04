# 📒 작업 기록 (progress)

> 한 일을 날짜별로 **아래에 계속 덧붙입니다** (append-only, 지우지 않음).

---

## 2026-12-02

- `tasks/` 폴더 생성
- `tasks/todo.md` 생성 — 작업 환경 구축 계획 작성
- `tasks/progress.md` 생성 — 이 파일
- 규칙 파일 이름 `CLAUD.md` → `CLAUDE.md` 변경 (사용자가 직접)
- `SECURITY.md` 작성 — 키 노출 비상 매뉴얼 (OpenRouter / Oracle SSH / WordPress / 공통 순서, 예방 체크리스트, 사고 기록 양식)
- `README.md` 작성 — 폴더 구조 트리, 파일별 설명 표, 사용 방법
- 참고: `.env`, `~/.ssh/` 는 아직 없음 (필요할 때 생성)

## 2026-12-02 — 바탕화면 `테스트` 폴더 정리

- `images/`(6), `docs/`(4), `misc/`(3) 폴더 생성 후 파일 이동 (`mv -n`, 덮어쓰기 없음)
- 확인: 이동 전후 파일 13개 · 총 5,094,539바이트 동일, 최상위에 남은 파일 없음

## 2026-12-02 — 광진구 날씨·미세먼지 자동 저장

- `scripts/get-weather.ps1` 작성 — Open-Meteo(API 키 불필요)에서 날씨 + PM10/PM2.5 가져와 `weather.txt`에 누적
- Windows 작업 스케줄러 등록: 작업 이름 `광진구날씨`, 매일 09:00, 놓치면 PC 켜진 직후 실행
- 확인: 직접 실행 성공, 스케줄러 즉시 실행 성공(결과 코드 0), 다음 실행 2026-12-03 09:00
- `README.md` 폴더 구조에 `weather.txt`, `docs/`, `scripts/` 추가

## 2026-12-02 — 포트폴리오 웹페이지

- `portfolio/index.html` 작성 — 이름 Young, resume.pdf 기반 (소개·핵심 성과 4개·경력 3개·스킬·자격증·연락처)
- 경력 3개 = 테크노바, 리브랜드, AI 생산성 개선 프로젝트(2024) (사용자 선택)
- 반응형 확인: PC 1366px / 휴대폰 390px 캡처. 휴대폰 연락처 이메일 줄바꿈 문제 발견 → 세로 배치로 수정 후 재확인
- 소개 문구 경력 기간 "6년" → "7년"으로 정정 (2019.03~현재)
- 미리보기 캡처는 `portfolio/_preview/`에 있음 (삭제 여부 사용자 확인 필요)

## 2026-12-02 — GitHub CLI(gh) 설치

- winget으로 `GitHub.cli` 2.106.0 설치 (`C:\Program Files\GitHub CLI\gh.exe`)
- 확인: `gh --version` 정상 출력. 로그인(`gh auth login`)은 아직 안 함
- 로그인 완료 (사용자가 새 PowerShell 창에서 `gh auth login` 직접 실행)
- 확인: `gh auth status` → github.com 로그인됨, 프로토콜 https, 토큰은 Windows 자격 증명 관리자(keyring)에 저장
- 참고: 기존 Claude Code 창은 설치 전에 열려서 `gh`를 못 찾음 → Claude Code 재시작 전까지는 전체 경로(`C:\Program Files\GitHub CLI\gh.exe`)로 실행

## 2026-12-02 — claude-workspace GitHub 업로드

- `.gitignore` 작성 — 민감 파일(.env, *.key, *.pem, id_rsa, credentials), 백업(*.bak), `portfolio/_preview/`, `weather.txt` 제외
- `README.md` 정리 (기존 파일은 `README.md.bak`으로 백업) — 폴더 트리, 설명 표, "GitHub에 안 올라가는 파일" 표 추가
- `git init -b main`, 작성자 Young / GitHub 비공개 이메일(noreply) — 이 폴더에만 설정
- `docs/resume.pdf` 포함 (사용자 선택)
- 첫 커밋 `Initial setup` (a0a2c4a, 파일 10개) → `gh repo create --private --push`
- 확인: https://github.com/young1730/claude-workspace — PRIVATE, main 브랜치, 파일 10개 일치, 민감 파일 없음

## 2026-12-03 — 포트폴리오 다크모드 + 전환 버튼

- `dark-mode` 브랜치에서 작업 → main에 머지(fast-forward) → GitHub 업로드
- `portfolio/index.html`: 기본을 다크모드로 변경, 메뉴 오른쪽에 ☀️/🌙 전환 버튼 추가 (사용자 선택: 전환 버튼 방식)
  - 선택한 모드는 브라우저(localStorage)에 기억, 화면 그리기 전에 적용해 깜빡임 없음
  - 휴대폰에서는 메뉴 글자는 숨고 버튼만 보임
- 확인: Edge headless로 PC 1366px / 휴대폰 390px × 다크·라이트 캡처 4장, 버튼 클릭 테스트(아이콘 전환·저장 정상)
- 커밋 c6fd95c (포트폴리오) + 작업 기록 커밋. `docs/resume.pdf` 변경은 출처 확인 전이라 커밋 안 함
- `dark-mode` 브랜치는 내 컴퓨터에 남겨둠 → 이후 삭제함 (아래 참고)

## 2026-12-03 — 정리

- `dark-mode` 브랜치 삭제 (`git branch -d`, main에 머지된 것 확인 후 안전 삭제)
- `portfolio/_preview/` 캡처 사진 6개 → **휴지통으로 이동** (필요하면 휴지통에서 복원 가능)
  - `.gitignore`·README의 `_preview` 항목은 다음 캡처 때를 위해 유지
- `docs/resume.pdf` 변경은 GitHub에 올리지 않기로 함 (사용자 결정) → `git status`에 계속 "수정됨"으로 보이는 건 정상

## 2026-12-03 — 포트폴리오 웹 배포 준비 (Vercel)

- 연락처 섹션·'연락하기' 버튼·메뉴 '연락처' 제거 (예시 값이었고 LinkedIn 링크가 모르는 사람일 수 있어서, 사용자 선택). '경력 보기'를 메인 버튼으로, '스킬 보기' 추가
- `index.html` 머리 보강: 페이지 설명, 링크 공유 미리보기(og:title/description), theme-color, 탭 아이콘
- 새 파일: `portfolio/favicon.svg`, `portfolio/404.html`(다크/라이트 따라감), `portfolio/vercel.json`(cleanUrls, 보안 헤더 5개), `DEPLOY.md`(초보자용 배포 안내)
- `.vercelignore` 안전장치는 **취소** — Vercel 공식 문서에서 Git 배포·Root Directory와 함께 쓸 때 동작 확인 안 됨. 대신 DEPLOY.md에 배포 후 `/CLAUDE.md`·`/docs/resume.pdf` 404 점검 단계
- 공식 문서 미확인: 정적 사이트에서 `404.html` 자동 사용 여부 → 배포 후 점검 목록에 포함
- 확인: vercel.json 형식 OK, 캡처(첫 화면·전체·404·아이콘) 정상, 예시 연락처 0건
- README 폴더 구조·설명 표 업데이트

## 2026-12-03 — 포트폴리오 다크모드 배경 검정 → 딥 네이비

- 사용자 선택: 딥 네이비 — 배경 #0b1628, 카드 #12203a, 테두리 #24365a (+ 강조 배경 #113038, 회색 글자 #9aa8bf, 본문 글자 #e8edf6)
- 바꾼 파일: `portfolio/index.html`, `portfolio/404.html`, `portfolio/favicon.svg` (theme-color 포함). 라이트모드는 그대로
- 확인: 글자 대비 8개 조합 모두 WCAG 기준 4.5 이상(최저 6.7), PC·휴대폰·404·아이콘 캡처 정상

## 2026-12-03 — 포트폴리오 방명록 (Supabase)

- DB: `messages` (id, name 1~30자, content 1~500자, created_at 자동) — 숨김 기능 없음(사용자 요청). RLS: 누구나 읽기·쓰기, 수정·삭제 불가, 쓰기는 name·content 칸만
  - `supabase/messages.sql`(생성), `supabase/messages-reset.sql`(지우고 다시 만들기)
  - 처음엔 이전 설계(guestbook·message·is_hidden)로 만들어져 칸 이름 불일치 → 사용자가 reset SQL 실행해 해결
- 연결 정보: `portfolio/.env.local` (gitignore 확인) → `portfolio/build-config.mjs`가 `config.js` 생성. service_role/secret 키는 거부(테스트 완료)
- 로컬 서버: `node scripts/dev-portfolio.mjs` → http://localhost:3000 (.env.local·상위 폴더 접근 차단 확인)
- 화면: 포트폴리오 맨 아래 폼(이름·메시지·글자 수·개인정보 안내·스팸 함정칸·20초 연속작성 방지) + 최신순 50개 목록, 메뉴에 '방명록'
- 테스트 통과: 읽기/쓰기, 작성시간·글번호 조작 차단, 501자·공백 이름 차단, 수정·삭제 차단, 폼 작성, XSS(코드가 글자로만 표시), 한국 시간 표시, PC·휴대폰 캡처
  - 휴대폰에서 글자 수 표시 줄바꿈 → 한 줄로 수정
- 이 PC는 Somansa 보안 프로그램이 HTTPS 검사 → 터미널은 `curl --ssl-no-revoke` / `node --use-system-ca`로 접속(인증서 검증 유지). 브라우저는 문제없음
- 테스트 글 2개(id 1·2, "삭제 예정")가 DB에 남아 있음 → 사용자가 Table Editor에서 삭제
- `DEPLOY.md`: Build Command `node build-config.mjs`, Vercel 환경변수 2개 추가 / README 업데이트
- 커밋·GitHub 업로드는 안 함 (요청에 없음)

## 2026-12-04 — 이력서 push · Vercel 방명록 배포 문제 해결

- 로컬 개발 서버 실행(`node scripts/dev-portfolio.mjs`) → http://localhost:3000 응답 200 확인
- `docs/resume.pdf` 새 버전 커밋·push (`ac2b092 Update resume`) — 저장소가 PUBLIC임을 알리고 사용자 확인 후 진행
- 문제: 배포 사이트 방명록이 "방명록 준비 중이에요." (로컬은 테스트 글이 보임)
  - 원인 1: Vercel Build Command 미설정 → `build-config.mjs`가 안 돌아 `config.js` 없음(404). 빌드 로그가 21~45ms로 끝나고 `config.js 생성` 줄 없음
  - 원인 2: Build Command를 켜자 `STATIC_BUILD_NO_OUT_DIR`(public 폴더 없음) 에러 → Output Directory를 `.`으로 Override
  - 사용자가 Vercel 설정 수정·재배포 → 방명록 정상 표시. 공개 주소 `/config.js` 200 + 로컬과 같은 Supabase URL 확인
- `DEPLOY.md`: Output Directory "비워 두기" → "`.` (Override)"로 수정, 실패 에러 이름 설명 추가
- 참고: 배포 주소 중 `-xxxx-young1730.vercel.app` 형태는 Vercel 로그인으로 보호됨 → 터미널로 내용 확인 불가, 대표 주소(`...-peach.vercel.app`)로 확인
- 저장소 공개 상태 문서 정정: `README.md`(6~7줄)·`DEPLOY.md`(45~46줄)의 "private" → 실제 상태 **public** + 저장소 주소(`github.com/young1730/claude-workspace`) 표기. DEPLOY.md엔 private으로 바꿔도 Vercel 배포 영향 없음 안내 추가 (`40e35d6`)
