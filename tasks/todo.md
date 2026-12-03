# ✅ 오늘 할 일 (todo)

> 작업 시작 시 이 파일을 먼저 확인합니다.
> 끝난 항목은 `[x]`로 체크하고, 완료 내용은 `progress.md`에 기록합니다.

---

## 2026-12-02 — 작업 환경 구축

- [x] 1. `tasks/` 폴더 + `todo.md`, `progress.md` 만들기
- [x] 2. `SECURITY.md` 비상 매뉴얼 작성
  - 키 노출 의심 시 즉시 할 일 (멈춤 → 확인 → 폐기 → 재발급 → 교체 → 이력 확인)
  - 서비스별 안내: OpenRouter API 키 / Oracle 서버 SSH 키 / WordPress 비밀번호
  - 예방 체크리스트 (`.gitignore`, 마스킹, 하드코딩 금지)
- [x] 3. `README.md` 작성 — 폴더 구조를 한눈에 보이게 정리
  - 폴더 트리 그림 + 각 파일이 무엇인지 표로 설명
  - 처음 쓰는 사람을 위한 "이렇게 사용하세요" 짧은 안내
- [x] 4. 결과 확인 — 파일이 실제로 생겼는지 목록으로 보여드리기

## 확인이 필요한 것

- [x] 규칙 파일 이름이 `CLAUD.md`(E 빠짐)로 되어 있음 → Claude Code는 `CLAUDE.md`만 자동으로 읽으므로 이름 변경 필요 → 사용자가 직접 `CLAUDE.md`로 변경 완료

---

## 2026-12-02 — 바탕화면 `테스트` 폴더 정리 (완료)

대상: `C:\Users\YOUNG\Desktop\테스트` (파일 13개, 하위 폴더 없음)

- [x] 1. `images/`, `docs/`, `misc/` 폴더 만들기 (지금은 셋 다 없음)
- [x] 2. 파일 옮기기 — 같은 이름이 있으면 **덮어쓰지 않고 건너뜀** (`mv -n`)
  - images (6): ex.jpg, image_01.jpg, adobe_CCpro_갱신안내메일.jpg, AI콘텐츠페스티벌2026_사전등록QR입장코드.jpg, clipboard_image.png, 라온고등학교 로고.svg
  - docs (4): 2026학년도 1학기 방과후 학교 만족도 조사 결과.pdf, G타워 소방 및 지진 재난 안전 교육.pdf, 대상 주부봉사단 15기 모집공고_수정.docx, CLAUDE_템플릿.md
  - misc (3): tc03120000190.ai, 고요 포모도로.html, 혈액검사결과_100938.zip
- [x] 3. 확인 — 옮기기 전후 파일 개수(13개)와 크기가 같은지 비교
- [x] 4. `progress.md`에 기록

---

## 2026-12-02 — 광진구 날씨·미세먼지 자동 저장 (완료)

데이터: Open-Meteo (무료, API 키 불필요) — 날씨 + 미세먼지(PM10, PM2.5). 연결 테스트 완료 ✅
도구: PowerShell 스크립트 + Windows 작업 스케줄러 (Python 미설치라 추가 설치 없이 가능한 방법)

- [x] 1. `scripts/get-weather.ps1` 작성
  - 현재 기온·체감온도·습도·날씨 상태·바람, 오늘 최고/최저 기온, 강수확률
  - PM10·PM2.5 수치 + 환경부 기준 등급(좋음/보통/나쁨/매우나쁨)
  - `weather.txt` 저장 (사용자 선택: 날마다 아래에 누적)
  - 인터넷 오류 시 실패 내용을 `weather.txt`에 기록
- [x] 2. 직접 한 번 실행해서 `weather.txt` 내용 확인
- [x] 3. 작업 스케줄러에 "매일 오전 9시" 등록 (작업 이름: `광진구날씨`)
  - PC가 꺼져 있어 9시를 놓치면 켜진 직후 실행되도록 설정
- [x] 4. 스케줄러에서 즉시 실행 테스트 → 결과 확인
- [x] 5. README.md 폴더 구조에 추가, `progress.md`에 기록

---

## 2026-12-02 — 포트폴리오 웹페이지 (완료)

정보 출처: `CLAUDE.md`, `docs/resume.pdf` (없는 내용은 지어내지 않음)
결과물: `portfolio/index.html` 파일 1개 — 더블클릭하면 브라우저에서 바로 열림 (인터넷 업로드 없음)

- [x] 1. `portfolio/index.html` 작성 (HTML + CSS 한 파일, 외부 라이브러리 없음)
  - 상단 소개: 이름, 직무(Marketing Specialist), 한 줄 소개, 핵심 성과 숫자 4개
  - 경력 사항 3개 (사용자 선택: 회사 2개 + 대표 프로젝트 1개, 이름은 Young)
  - 보유 스킬 · 자격증
  - 연락처: 이메일, 전화, 포트폴리오, LinkedIn (클릭하면 바로 연결)
  - 반응형: 휴대폰(한 줄) ↔ PC(여러 칸) 자동 전환
- [x] 2. 브라우저로 열어서 PC 화면 / 휴대폰 화면 크기에서 확인
- [x] 3. README.md 폴더 구조에 추가, `progress.md`에 기록

---

## 2026-12-02 — claude-workspace를 GitHub에 올리기 (완료)

대상: `~/claude-workspace` → GitHub `young1730/claude-workspace` (**private**, 이름 사용 가능 확인됨)
사전 점검: 키·비밀번호 패턴 없음 ✅ / 포트폴리오 연락처는 예시 값(example.com, 010-1234-5678) / `.env`·SSH 키는 폴더에 없음

- [x] 1. `.gitignore` 작성 (git 시작 **전에** 먼저)
  - 민감 파일: `.env*`, `*.key`, `*.pem`, `id_rsa*`, `*credentials*`, `secrets/`
  - 백업·임시: `*.bak`, `*.tmp`, `Thumbs.db`, `desktop.ini`
  - 미리보기 캡처: `portfolio/_preview/` (확인용 사진이라 올리지 않음)
  - 자동 생성 기록: `weather.txt` (매일 바뀜)
  - 개인 문서: `docs/resume.pdf` → 사용자 선택: **포함** (private 레포)
- [x] 2. `README.md` 폴더 구조 정리 (기존 파일은 `README.md.bak`으로 백업 후 수정)
  - 폴더 트리 + 폴더별 설명 표, GitHub에 안 올라가는 파일 안내
- [x] 3. git 시작: `git init -b main`, 작성자 정보는 **이 폴더에만** 설정
  - 이름: Young / 이메일: GitHub 비공개용 주소(`…@users.noreply.github.com`) → 실제 메일 노출 안 됨
- [x] 4. 올라갈 파일 목록 미리 보여드리기 (`git add` 후 `git status`) → 민감 파일 없는지 재확인
- [x] 5. 첫 커밋: `Initial setup`
- [x] 6. GitHub private 레포 생성 + 업로드: `gh repo create claude-workspace --private --source . --push`
- [x] 7. 확인: GitHub에서 private 여부·파일 목록 확인, `progress.md`에 기록

---

## 2026-12-03 — 포트폴리오 다크모드 (완료)

현재 상태: `portfolio/index.html`에 다크모드 색이 이미 있음. 다만 **기기가 다크모드일 때만** 자동으로 켜짐.
변경 방식: **전환 버튼 추가** — 기본은 다크, 메뉴의 🌙/☀️ 버튼으로 밝게 전환 (선택은 브라우저에 기억)
작업 기록(todo/progress)도 별도 커밋으로 함께 업로드 (사용자 선택)

- [x] 1. 새 브랜치 만들기: `git switch -c dark-mode` (main은 그대로 둠)
- [x] 2. `portfolio/index.html` 색 설정 수정 (선택한 방식대로)
- [x] 3. 브라우저로 PC(1366px) / 휴대폰(390px) 화면 캡처해서 확인
- [x] 4. 브랜치에 커밋 — **`portfolio/index.html`만** 포함
  - `docs/resume.pdf`(누가 바꿨는지 모름)는 커밋하지 않음
- [x] 5. main으로 돌아와 머지: `git merge dark-mode`
- [x] 6. GitHub 업로드: `git push origin main` → GitHub에서 확인
- [x] 7. `progress.md`에 기록

---

## 2026-12-03 — 포트폴리오 웹 배포 준비 (완료 · Vercel 배포는 사용자가 직접)

목표: Vercel에서 바로 배포할 수 있게 준비. **배포 자체는 사용자가 직접** 진행.
핵심 원칙: 저장소 전체가 아니라 **`portfolio/` 폴더만 공개**되게 한다 (CLAUDE.md·resume.pdf·작업 기록 노출 방지).

- [x] 1. 연락처 정리 — 지금은 예시 값(example.com, 010-1234-5678, 모르는 사람일 수 있는 LinkedIn 주소)
  - 사용자 선택: **연락처 칸 빼기** (섹션·연락하기 버튼·메뉴 링크)
- [x] 2. `portfolio/index.html` 머리 부분 보강
  - 페이지 설명(검색 결과에 보이는 문구), 링크 미리보기(카톡·슬랙 등에 공유할 때 제목·설명)
  - 탭 아이콘(favicon): `portfolio/favicon.svg` 새 파일
- [x] 3. `portfolio/404.html` 새 파일 — 없는 주소로 들어오면 보이는 안내 페이지 (같은 디자인·다크모드)
- [x] 4. `portfolio/vercel.json` 새 파일 — 보안 헤더(다른 사이트가 몰래 내 페이지를 끼워 넣는 것 방지 등), 주소 정리
- [~] 5. ~~`.vercelignore` 안전장치~~ → **취소**: Vercel 문서에서 Git 배포·Root Directory와 함께 쓸 때 동작이 확인 안 됨 (잘못 해석되면 빈 사이트 배포 위험). 대신 DEPLOY.md에 배포 후 `/CLAUDE.md`·`/docs/resume.pdf` 404 점검 단계로 대체
- [x] 6. `DEPLOY.md` 새 파일 — Vercel 직접 배포 단계별 안내 (초보자용, 화면에서 뭘 누르는지)
  - 핵심 설정: Root Directory = `portfolio`, Framework = Other, 빌드 명령 없음
  - 배포 후 점검: `/CLAUDE.md`, `/docs/resume.pdf` 주소가 404인지 확인
- [x] 7. 확인: 브라우저 캡처(본문·404), `vercel.json` 형식 검사
- [x] 8. 커밋 → GitHub 업로드 (Vercel은 GitHub에서 파일을 가져가므로 필요) → README·progress 기록

---

## 2026-12-03 — 포트폴리오 배경 검정 → 남색 (완료)

대상: **다크모드 색만** 변경 (☀️ 라이트모드는 그대로). 남색 톤: **딥 네이비** (배경 #0b1628 · 카드 #12203a · 테두리 #24365a)
바꿀 곳 3파일: `portfolio/index.html`, `portfolio/404.html`, `portfolio/favicon.svg`
- 배경(--bg), 카드(--surface), 테두리(--line), 강조 배경(--accent-soft), 회색 글자(--muted)를 남색 계열로 맞춤
- 브라우저 상단 색(theme-color), 탭 아이콘 배경도 같은 남색

- [x] 1. 색 바꾸기 (3파일)
- [x] 2. 확인: PC·휴대폰 캡처, 404·아이콘 캡처, 글자 대비(읽기 쉬운지) 수치 확인
- [x] 3. 커밋 → GitHub 업로드 (Vercel 연결돼 있으면 자동으로 다시 배포됨)
- [x] 4. `progress.md` 기록

---

## 2026-12-03 — 포트폴리오 방명록 (Supabase) (완료 · 커밋 안 함)

연결: Supabase 프로젝트 `hdugicrcryzgrmafdxgg` / anon 키(공개용, role=anon 확인) → `portfolio/.env.local`에만 저장
테이블: `messages` (id, name, content, created_at) — 누구나 읽기·쓰기, 수정·삭제는 불가(관리는 대시보드에서)

- [x] 1. `supabase/messages.sql` 새 파일 — 테이블 + 보안 정책(RLS)
  - 글자 수 제한(이름 1~30, 메시지 1~500), 작성 시간은 DB가 자동 기록(조작 불가)
  - 👉 **사용자가** Supabase → SQL Editor에 붙여넣고 Run (anon 키로는 테이블을 만들 수 없음)
- [x] 2. `portfolio/.env.local` 새 파일 — `SUPABASE_URL`, `SUPABASE_ANON_KEY`
  - `.gitignore`에 `.env.local`, `portfolio/config.js` 명시적으로 추가 + `git check-ignore`로 확인
- [x] 3. `portfolio/build-config.mjs` 새 파일 — `.env.local`(내 컴퓨터) 또는 Vercel 환경변수 → `config.js` 생성
  - 안전장치: 관리자 키(service_role)를 넣으면 **거부**하고 멈춤
- [x] 4. `scripts/dev-portfolio.mjs` 새 파일 — 명령 하나로 config 만들고 http://localhost:3000 에서 미리보기
- [x] 5. `portfolio/index.html` 맨 아래 방명록 섹션 (외부 라이브러리 없이 Supabase REST API 직접 호출)
  - 폼: 이름, 메시지(글자 수 표시), "개인정보는 적지 마세요" 안내, 보내는 중 버튼 잠금
  - 리스트: 최신순 50개, 한국 시간 표시, 방문자 글은 `textContent`로 넣음(악성 코드 실행 방지)
  - 상태 안내: 불러오는 중 / 아직 글 없음 / 오류 / 설정 없음 / 메뉴에 '방명록' 추가
- [x] 6. 테스트 (1번 실행 후)
  - 읽기 OK, 쓰기 OK(테스트 글 1~2개 → 대시보드에서 지우는 법 안내)
  - 막혀야 하는 것: 작성 시간 조작, 남의 글 수정·삭제, 501자 메시지
  - 화면: PC·휴대폰 캡처, 폼으로 실제 글 남기기
- [x] 7. `DEPLOY.md`(Vercel 환경변수·빌드 명령 추가), `README.md`, `progress.md` 기록
- 커밋·GitHub 업로드는 이번 요청에 없어서 **하지 않음** (원하시면 따로)
- 참고: 이 PC에 Somansa 보안 프로그램이 HTTPS를 검사함 → Node는 `--use-system-ca`, curl은 `--ssl-no-revoke`로 연결 (인증서 검사는 유지). 브라우저는 문제없음 확인
