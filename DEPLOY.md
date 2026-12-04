# 🚀 포트폴리오 배포 안내 (Vercel)

> `portfolio/` 폴더를 인터넷 주소(예: `https://young-portfolio.vercel.app`)로 공개하는 방법입니다.
> 처음 하는 사람 기준으로 적었어요. 10분 정도 걸립니다.
> Vercel 화면의 버튼 이름은 가끔 바뀌니, 조금 달라도 비슷한 버튼을 찾으면 됩니다.

---

## ⚠️ 가장 중요한 한 가지

이 GitHub 저장소에는 포트폴리오 말고도 **`CLAUDE.md`, `docs/resume.pdf`, 작업 기록** 같은 파일이 같이 있어요.
배포 설정에서 **Root Directory를 `portfolio`로 꼭 지정**해야 포트폴리오 폴더만 공개됩니다.
지정하지 않으면 다른 파일까지 인터넷에 공개될 수 있어요.

---

## 배포할 파일 (`portfolio/` 폴더)

| 파일 | 역할 |
|------|------|
| `index.html` | 포트폴리오 본문 (다크모드 기본, ☀️/🌙 전환 버튼) |
| `404.html` | 없는 주소로 들어왔을 때 보이는 안내 페이지 |
| `favicon.svg` | 브라우저 탭에 보이는 작은 아이콘 |
| `build-config.mjs` | 배포할 때 방명록 연결 파일(`config.js`)을 만들어 주는 스크립트 |
| `vercel.json` | Vercel 설정: 주소에서 `.html` 숨기기, 보안 규칙 |

따로 설치할 것은 없어요. 배포할 때 `build-config.mjs` 가 Vercel 환경변수로 방명록 연결 파일(`config.js`)만 만들어요.
`.env.local` 과 `config.js` 는 GitHub에 올라가지 않으니, **Vercel에 환경변수를 직접 등록**해야 방명록이 작동해요.

---

## 1단계. Vercel 가입

1. https://vercel.com 접속 → **Sign Up**
2. 요금제는 **Hobby**(무료, 개인용) 선택
3. **Continue with GitHub** 로 가입 → GitHub 계정(`young1730`)으로 로그인
   - "Vercel이 GitHub에 접근해도 되나요?" 화면이 나오면 **Authorize** 클릭

## 2단계. 저장소 가져오기

1. Vercel 대시보드에서 **Add New…** → **Project**
2. **Import Git Repository** 목록에 `claude-workspace` 가 보이면 **Import** 클릭
   - 안 보이면: **Adjust GitHub App Permissions**(또는 Configure GitHub App) 클릭
     → **Only select repositories** 선택 → `claude-workspace` 만 체크 → **Save**
   - 실제 저장소: **`github.com/young1730/claude-workspace`** — 현재 **public**(누구나 볼 수 있음)이에요.
     Vercel 배포는 private이어도 되니, GitHub에 `portfolio/` 밖의 파일(`CLAUDE.md`, `docs/resume.pdf` 등)까지 공개하고 싶지 않으면 저장소를 private으로 바꿔도 배포에는 영향이 없어요.

## 3단계. 배포 설정 (여기가 핵심!)

**Configure Project** 화면에서:

| 항목 | 입력할 값 | 설명 |
|------|-----------|------|
| **Project Name** | 예: `young-portfolio` | 주소가 `young-portfolio.vercel.app` 이 돼요 (이미 있는 이름이면 다른 이름) |
| **Framework Preset** | `Other` | 특별한 도구 없이 만든 HTML이라서 |
| **Root Directory** | **`portfolio`** ⭐ | **Edit** 클릭 → `portfolio` 폴더 선택 → Continue |
| **Build Command** | **`node build-config.mjs`** ⭐ | 방명록 연결 파일을 만듦 (Override 켜고 입력) |
| **Output Directory** | **`.`** (마침표 하나) ⭐ | Override 켜고 입력. 비워 두면 Vercel이 `public` 폴더를 찾다가 배포가 실패해요 (`STATIC_BUILD_NO_OUT_DIR` 에러) |
| **Environment Variables** | 아래 2개 추가 ⭐ | 방명록 연결 정보 |

**Environment Variables** 칸에 Key / Value를 하나씩 넣고 **Add**:

| Key | Value |
|-----|-------|
| `SUPABASE_URL` | `portfolio/.env.local` 파일의 같은 줄 값 복사 |
| `SUPABASE_ANON_KEY` | `portfolio/.env.local` 파일의 같은 줄 값 복사 (**anon 공개용 키만!**) |

> 🔒 관리자용 `service_role` / `sb_secret_` 키를 넣으면 `build-config.mjs` 가 배포를 **일부러 실패**시켜요 (실수 방지 안전장치).

다 됐으면 **Deploy** 클릭 → 1분 안에 🎉 축하 화면이 나오면 성공!

## 4단계. 배포 후 점검 (꼭 해 주세요)

배포된 주소를 `https://내주소.vercel.app` 이라고 할 때, 브라우저로 아래 주소를 열어 확인하세요.

| 열어볼 주소 | 이렇게 나오면 정상 ✅ |
|-------------|----------------------|
| `https://내주소.vercel.app` | 포트폴리오가 어두운 화면으로 보임, ☀️ 버튼 누르면 밝아짐 |
| `https://내주소.vercel.app/CLAUDE.md` | **404 페이지** ("페이지를 찾을 수 없어요") |
| `https://내주소.vercel.app/docs/resume.pdf` | **404 페이지** |
| `https://내주소.vercel.app/아무거나` | 404 페이지 + "포트폴리오로 돌아가기" 버튼 |
| 휴대폰으로 주소 열기 | 한 줄 배치, 오른쪽 위에 ☀️ 버튼 |
| 맨 아래 **방명록** | 글 목록이 보이고, 글을 남길 수 있음 |

> 방명록에 **"방명록 준비 중이에요"** 가 보이면 → 환경변수가 빠진 거예요. Settings → **Environment Variables** 에 2개 추가 후 **Redeploy**.

🚨 **`CLAUDE.md`나 `resume.pdf` 내용이 보이면** → Root Directory 설정이 빠진 거예요.
Vercel 프로젝트 → **Settings** → **Build and Deployment**(또는 General) → **Root Directory** 를 `portfolio` 로 바꾸고
→ **Deployments** 탭에서 최신 배포의 **⋯** → **Redeploy** 하세요.

> 참고: "아무거나" 주소에서 404 안내 페이지 대신 Vercel 기본 404 화면이 나와도 보안 문제는 아니에요.
> 그 경우 알려주시면 설정을 다시 확인할게요.

---

## 그다음부터는? (자동 배포)

- GitHub `main` 브랜치에 새 내용이 올라가면 **Vercel이 알아서 다시 배포**해요.
- 포트폴리오를 고치고 싶으면 Claude Code에게 "포트폴리오 ○○ 바꿔서 GitHub에 올려줘" 라고 하면 끝.
- 주소를 내 도메인(예: `young.kr`)으로 바꾸고 싶으면: Vercel 프로젝트 → **Settings** → **Domains**

## 공개 전에 한 번 더 확인할 것

- 포트폴리오 내용(경력·성과 숫자·"서울 마포구")은 **누구나 볼 수 있게** 됩니다.
- 연락처 칸은 예시 값이라 뺐어요. 실제 연락처를 넣고 싶으면 공개해도 되는 것만 알려주세요.
- 배포를 멈추고 싶으면: Vercel 프로젝트 → **Settings** → 맨 아래 **Delete Project** (GitHub 저장소는 그대로 남아요)
