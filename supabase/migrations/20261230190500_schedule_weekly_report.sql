-- The owner's email about the week, on Monday at 08:00 UTC, once Sunday is over.
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron')
    and exists (select 1 from pg_extension where extname = 'pg_net') then
    perform cron.schedule('weekly-report', '0 8 * * 1', $job$
      select net.http_post(
        url := 'https://pddnsxdajqfhbrcrvjiz.supabase.co/functions/v1/weekly-report',
        headers := jsonb_build_object(
          'content-type', 'application/json',
          'x-admin-key', (select decrypted_secret from vault.decrypted_secrets where name = 'onboarding_admin_api_key')
        ),
        body := '{}'::jsonb,
        timeout_milliseconds := 60000
      );
    $job$);
  end if;
end
$$;
