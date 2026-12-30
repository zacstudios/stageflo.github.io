-- Which days each copy was open, and whether it showed anything on a screen that day.
-- app_installations only remembers the last time, so past days could not be counted.
create table if not exists public.app_daily_activity (
  day date not null,
  install_id text not null,
  presented boolean not null default false,
  primary key (day, install_id)
);

-- One row for each problem the owner has been emailed about, so each is sent once.
create table if not exists public.crash_alerts (
  problem text primary key,
  sent_at timestamptz not null default now()
);

alter table public.app_daily_activity enable row level security;
alter table public.crash_alerts enable row level security;
revoke all on public.app_daily_activity from anon, authenticated;
revoke all on public.crash_alerts from anon, authenticated;

-- Copies used to check StageFlo before a release. They stay stored, but are left out of reports.
alter table public.app_installations
  add column if not exists is_test boolean not null default false;

-- The checks of 26 and 27 December 2026: 47 Mac copies, each open for a few minutes and never again.
update public.app_installations set is_test = true
where platform = 'darwin'
  and first_seen_at >= '2026-12-26' and first_seen_at < '2026-12-28'
  and last_seen_at - first_seen_at < interval '10 minutes';

-- The checks of 30 December 2026, which were given a broken speech file on purpose.
update public.app_installations set is_test = true
where platform = 'darwin'
  and last_seen_at - first_seen_at < interval '10 minutes'
  and install_id in (
    select install_id from public.crash_reports
    where message like '%exitCode=65280, name=StageFlo Voice to Verse%' and created_at < '2026-12-31'
  );
