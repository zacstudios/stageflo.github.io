-- The unsubscribe link at the foot of our emails. The token stands in for the address, so a link
-- holds nothing personal and cannot be guessed for someone else.
alter table public.download_leads
  add column if not exists unsubscribe_token uuid not null default gen_random_uuid(),
  add column if not exists unsubscribed_at timestamptz;

create unique index if not exists download_leads_unsubscribe_token_idx
  on public.download_leads (unsubscribe_token);
