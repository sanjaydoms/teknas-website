-- Who may open the CRM. Being signed in is not enough: a user must be listed here.
create table public.crm_members (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (name ~ '\S' and length(name) <= 200),
  contact text not null check (contact ~ '\S' and length(contact) <= 200),
  requirement text not null default '' check (length(requirement) <= 500),
  message text not null default '' check (length(message) <= 4000),
  source text not null default 'website' check (source in ('website', 'manual')),
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'won', 'lost')),
  follow_up_on date
);
create index leads_created_at_idx on public.leads (created_at desc);

create table public.lead_notes (
  id bigint generated always as identity primary key,
  lead_id bigint not null references public.leads (id) on delete cascade,
  created_at timestamptz not null default now(),
  author_email text not null default coalesce(auth.jwt() ->> 'email', ''),
  body text not null check (body ~ '\S' and length(body) <= 4000)
);
create index lead_notes_lead_id_idx on public.lead_notes (lead_id);

alter table public.crm_members enable row level security;
alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;

revoke all on public.crm_members, public.leads, public.lead_notes from anon, authenticated;

-- Website visitors can add an enquiry and nothing else: not read any, nor set its status.
grant insert (name, contact, requirement, message) on public.leads to anon;
create policy "visitors add enquiries" on public.leads
  for insert to anon with check (true);

grant select on public.crm_members to authenticated;
create policy "users see their own membership" on public.crm_members
  for select to authenticated using (user_id = (select auth.uid()));

grant select, insert, update, delete on public.leads to authenticated;
create policy "members manage leads" on public.leads
  for all to authenticated
  using (exists (select 1 from public.crm_members where user_id = (select auth.uid())))
  with check (exists (select 1 from public.crm_members where user_id = (select auth.uid())));

grant select on public.lead_notes to authenticated;
grant insert (lead_id, body) on public.lead_notes to authenticated;
create policy "members read notes" on public.lead_notes
  for select to authenticated
  using (exists (select 1 from public.crm_members where user_id = (select auth.uid())));
create policy "members add notes" on public.lead_notes
  for insert to authenticated
  with check (exists (select 1 from public.crm_members where user_id = (select auth.uid())));
