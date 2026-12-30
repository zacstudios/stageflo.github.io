-- Cloudflare allows a fixed number of addresses. One that nobody has used for a long time can be
-- parked to make room: its DNS record is removed, but everything needed to give the same address
-- back stays here.
alter table public.tunnel_registrations
  add column if not exists parked_at timestamptz;
