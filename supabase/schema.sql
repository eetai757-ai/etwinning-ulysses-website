-- Leaderboard backend for the quiz (Supabase / PostgreSQL).
-- Run this once in the Supabase SQL editor. It uses Row Level Security:
--   * visitors (the public "anon" key) can only INSERT results, never read or change the raw tables;
--   * the public ranking is exposed through two read-only aggregate views that contain no personal data.
-- The nickname is an invented pseudonym. Nothing else about the player is stored.

create extension if not exists pgcrypto;

create table if not exists public.quiz_results (
  id          uuid primary key default gen_random_uuid(),
  nickname    text not null check (nickname ~ '^[[:alnum:]][[:alnum:] -]{1,18}[[:alnum:]]$'),
  correct     integer not null check (correct >= 0),
  total       integer not null check (total between 1 and 50),
  category    text not null default 'all' check (category in ('all','history','mythology','geography','culture','project','discoveries')),
  level       text not null default 'all' check (level in ('all','beginner','intermediate','advanced')),
  created_at  timestamptz not null default now(),
  constraint correct_not_above_total check (correct <= total)
);

create table if not exists public.quiz_answers (
  id           bigint generated always as identity primary key,
  question_id  text not null check (question_id ~ '^q[0-9]{1,3}$'),
  correct      boolean not null,
  created_at   timestamptz not null default now()
);

alter table public.quiz_results enable row level security;
alter table public.quiz_answers enable row level security;

-- insert-only access for the public key; there is deliberately no SELECT / UPDATE / DELETE policy
revoke all on public.quiz_results, public.quiz_answers from anon, authenticated;
grant insert on public.quiz_results, public.quiz_answers to anon, authenticated;

drop policy if exists "public can add results" on public.quiz_results;
create policy "public can add results" on public.quiz_results for insert to anon, authenticated with check (true);
drop policy if exists "public can add answers" on public.quiz_answers;
create policy "public can add answers" on public.quiz_answers for insert to anon, authenticated with check (true);

-- Ranking: accuracy = correct answers / answered questions x 100 per nickname.
-- Ties: more answered questions first, then the most recent result.
create or replace view public.leaderboard_view as
select
  min(nickname)                                              as nickname,
  sum(correct)::int                                          as correct,
  sum(total)::int                                            as answered,
  count(*)::int                                              as quizzes,
  round(100.0 * sum(correct) / nullif(sum(total), 0), 1)     as accuracy,
  max(created_at)                                            as last_at
from public.quiz_results
group by lower(nickname)
order by accuracy desc, answered desc, last_at desc
limit 100;

-- Aggregated success rate per question (used for the "usually answered correctly / often a challenge" hint)
create or replace view public.question_stats_view as
select question_id, count(*)::int as answered, count(*) filter (where correct)::int as correct
from public.quiz_answers
group by question_id;

grant select on public.leaderboard_view, public.question_stats_view to anon, authenticated;
