# 🗂️ claude-workspace

Claude Code와 함께 작업하는 **메인 폴더**입니다.
이 문서 하나만 보면 어떤 파일이 어디에 있고, 무엇에 쓰는지 알 수 있습니다.

> 🌐 이 저장소(**`github.com/young1730/claude-workspace`**)는 현재 **public**(누구나 볼 수 있음)입니다.
> `portfolio/` 밖의 파일(`CLAUDE.md`, `docs/resume.pdf` 등)도 GitHub에서 보여요. 키 파일(`.env`, `.env.local`, `config.js`)은 `.gitignore`로 올라가지 않아요.

---

## 📁 폴더 구조

```
claude-workspace/
│
├── 📘 README.md              폴더 안내도 (지금 보는 문서)
├── 🤖 CLAUDE.md              Claude Code가 자동으로 읽는 규칙서
├── 🚨 SECURITY.md            키 노출 시 비상 매뉴얼
├── 🚀 DEPLOY.md              포트폴리오 Vercel 배포 안내
├── 🙈 .gitignore             GitHub에 올리지 않을 파일 목록
│
├── 📂 docs/                  참고 문서
│   ├── 📄 resume.pdf         이력서 (포트폴리오 원본 자료)
│   └── 📊 sales.csv          매출 데이터
│
├── 📂 portfolio/             포트폴리오 웹페이지
│   ├── 🌐 index.html         더블클릭하면 브라우저에서 열림 (반응형·다크모드)
│   ├── 🚧 404.html           없는 주소로 들어왔을 때 안내 페이지
│   ├── 🎨 favicon.svg        브라우저 탭 아이콘
│   ├── ⚙️ vercel.json        Vercel 배포 설정 (주소 정리·보안 규칙)
│   ├── 🔧 build-config.mjs   .env.local → config.js (방명록 연결 정보) 만들기
│   └── 🔒 .env.local         Supabase 연결 정보 (GitHub에 안 올라감)
│
├── 📂 supabase/              방명록 DB 설계 (SQL)
│   ├── 🗄️ messages.sql       테이블 + 보안 정책 만들기
│   └── ⚠️ messages-reset.sql 테이블 지우고 다시 만들기 (글 모두 삭제)
│
├── 📂 scripts/               자동화 스크립트
│   ├── ⚙️ get-weather.ps1    광진구 날씨·미세먼지 가져오기
│   └── 🌐 dev-portfolio.mjs  포트폴리오 로컬 미리보기 서버 (localhost:3000)
│
└── 📂 tasks/                 작업 기록
    ├── ✅ todo.md            오늘 할 일 (체크리스트)
    └── 📒 progress.md        한 일 요약 (계속 덧붙이기)
```

---

## 📄 폴더·파일별 설명

| 위치 | 하는 일 | 누가 고치나요? |
|---|---|---|
| `README.md` | 폴더 안내도 | 구조가 바뀔 때 |
| `CLAUDE.md` | Claude Code 행동 규칙 (보안·소통·작업 방식) | 나 |
| `SECURITY.md` | 키가 샜을 때 따라 할 순서 | 필요할 때 |
| `DEPLOY.md` | 포트폴리오를 Vercel로 인터넷에 공개하는 순서 (Root Directory = `portfolio`) | 배포 방법이 바뀔 때 |
| `.gitignore` | 민감 파일·임시 파일이 GitHub에 올라가지 않게 막음 | 새 민감 파일이 생길 때 |
| `docs/` | 이력서, 매출 데이터 등 참고 자료 | 나 |
| `portfolio/` | 포트폴리오 웹사이트 (경력·스킬·방명록) — Vercel이 **이 폴더만** 배포 | 필요할 때 |
| `supabase/` | 방명록 DB 설계. Supabase SQL Editor에 붙여넣어 실행 | DB 구조가 바뀔 때 |
| `scripts/get-weather.ps1` | 날씨 가져오는 스크립트 — 작업 스케줄러 `광진구날씨`가 매일 9시 실행 (API 키 불필요) | 필요할 때 |
| `tasks/todo.md` | 오늘 할 일 체크리스트 | 나 + Claude |
| `tasks/progress.md` | 날짜별 작업 기록 (지우지 않음) | 나 + Claude |

---

## 💻 내 컴퓨터에만 있는 파일 (GitHub에 안 올라감)

`.gitignore`에 적혀 있어서 GitHub에 올라가지 않는 파일들입니다.

| 파일 | 이유 |
|---|---|
| `.env` | 🔒 API 키·비밀번호 보관함 — **절대 공유 금지** |
| `weather.txt` | 매일 9시 자동으로 쌓이는 날씨 기록 |
| `portfolio/.env.local` | 🔒 방명록 Supabase 주소·공개용(anon) 키 |
| `portfolio/config.js` | `.env.local`에서 자동으로 만들어지는 파일 |
| `portfolio/_preview/` | 포트폴리오 화면 확인용 캡처 사진 |
| `*.bak` | 수정 전 백업 파일 |
| `~/.ssh/oracle-server.key` | 🔒 오라클 서버 접속 열쇠 (폴더 밖에 있음) — **절대 공유 금지** |

---

## 📝 포트폴리오 방명록 로컬 테스트

```
node scripts/dev-portfolio.mjs
```

→ 브라우저에서 **http://localhost:3000** (끄기: `Ctrl + C`)

- 방명록 글 관리(스팸 삭제): Supabase → **Table Editor** → `messages` → 행 선택 → Delete
- 이 PC는 보안 프로그램(Somansa)이 HTTPS를 검사해서, 터미널에서 Supabase에 직접 접속할 땐 `curl --ssl-no-revoke` / `node --use-system-ca` 필요 (브라우저는 그대로 OK)

---

## 🚀 이렇게 사용하세요

1. **작업 시작** → Claude Code를 이 폴더에서 실행합니다. `CLAUDE.md` 규칙이 자동 적용됩니다.
2. **할 일 확인** → `tasks/todo.md` 를 보고 오늘 할 일을 정합니다.
3. **큰 작업** → Claude가 `todo.md` 에 계획을 먼저 적고, 내가 OK 하면 실행합니다.
4. **작업 끝** → 한 일을 `tasks/progress.md` 아래에 기록합니다.
5. **비상시** → "🚨 키 노출 의심" 이라고 말하고 `SECURITY.md` 를 따릅니다.

---

## 🔐 꼭 기억할 3가지

1. 키는 **`.env` 에만**. 코드·채팅·스크린샷에 넣지 않기.
2. 위험한 작업(삭제·되돌리기·덮어쓰기)은 Claude가 **먼저 물어봅니다**.
3. 문제가 생기면 **`SECURITY.md`** 부터 엽니다.
