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
