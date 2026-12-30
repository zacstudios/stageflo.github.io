-- The church someone downloads StageFlo for. Optional on the form, so it is often empty.
alter table public.download_leads
  add column if not exists church text not null default '';
