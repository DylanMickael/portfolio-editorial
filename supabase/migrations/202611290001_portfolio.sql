create table public.project_enquiries (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 1 and 120),
 email text not null check (char_length(email) between 3 and 254),
 service text not null,
 brief text not null check (char_length(brief) between 10 and 4000),
 timeline text not null default '',
 locale text not null check (locale in ('fr','en')),
 status text not null default 'new' check (status in ('new','contacted','closed')),
 idempotency_key uuid unique not null
);
alter table public.project_enquiries enable row level security;
revoke all on public.project_enquiries from anon, authenticated;
comment on table public.project_enquiries is 'Portfolio enquiries. Read/manage only through the owner dashboard or a server using service_role. No public listing.';

create table public.request_limits (
 key text primary key,
 window_start timestamptz not null,
 requests integer not null default 1
);
alter table public.request_limits enable row level security;
revoke all on public.request_limits from anon, authenticated;
create or replace function public.consume_request(p_key text,p_seconds integer,p_limit integer)
returns boolean language plpgsql security definer set search_path = public,pg_temp as $$
declare n integer;
begin
 insert into public.request_limits as l(key,window_start,requests)
 values(p_key,now(),1)
 on conflict(key) do update set
 requests=case when l.window_start<now()-make_interval(secs=>p_seconds) then 1 else l.requests+1 end,
 window_start=case when l.window_start<now()-make_interval(secs=>p_seconds) then now() else l.window_start end
 returning requests into n;
 delete from public.request_limits where window_start<now()-interval '2 days';
 return n<=p_limit;
end $$;
revoke all on function public.consume_request(text,integer,integer) from public,anon,authenticated;
grant execute on function public.consume_request(text,integer,integer) to service_role;
