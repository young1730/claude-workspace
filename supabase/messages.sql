-- ============================================================
-- 포트폴리오 방명록: messages 테이블 + 보안 정책
-- 실행 방법: Supabase 대시보드 → SQL Editor → New query
--            → 이 파일 내용 전체 붙여넣기 → Run
-- 여러 번 실행해도 안전하도록 "이미 있으면 건너뛰기"로 작성됨
-- ============================================================

-- ① 테이블
create table if not exists public.messages (
  id          bigint generated always as identity primary key,       -- 글 번호 (자동)
  name        text not null
              check (char_length(btrim(name)) between 1 and 30),      -- 이름 1~30자
  content     text not null
              check (char_length(btrim(content)) between 1 and 500),  -- 메시지 1~500자
  created_at  timestamptz not null default now()                      -- 작성 시간 (DB가 자동 기록)
);

-- 최신 글부터 빠르게 불러오기 위한 색인
create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- ② 보안(RLS) 켜기: 아래 정책으로 허락한 일만 가능
alter table public.messages enable row level security;

-- ③ 누구나 읽기
drop policy if exists "누구나 읽기" on public.messages;
create policy "누구나 읽기"
  on public.messages for select
  to anon, authenticated
  using (true);

-- ④ 누구나 쓰기 (새 글 추가만)
drop policy if exists "누구나 작성" on public.messages;
create policy "누구나 작성"
  on public.messages for insert
  to anon, authenticated
  with check (true);

-- ※ 수정(update)·삭제(delete) 정책은 일부러 만들지 않음
--   → 방문자는 남의 글을 고치거나 지울 수 없음
--   → 관리(스팸 삭제)는 대시보드 Table Editor에서

-- ⑤ 방문자가 채울 수 있는 칸은 이름·메시지뿐 (작성 시간·글 번호 조작 방지)
revoke all on public.messages from anon, authenticated;
grant select on public.messages to anon, authenticated;
grant insert (name, content) on public.messages to anon, authenticated;
