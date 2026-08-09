-- F2-02: Base multi-tenant identity tables.
-- RLS enabled without policies yet (deny-by-default for anon/authenticated).
-- Full policies land in Phase 3. service_role bypasses RLS (seeds/migrations only).

-- ---------------------------------------------------------------------------
-- profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint profiles_full_name_not_blank check (char_length(trim(full_name)) > 0)
);

comment on table public.profiles is
  'App user profile linked 1:1 to auth.users. Fictional data only in this demo.';

create index profiles_created_at_idx on public.profiles (created_at);

-- ---------------------------------------------------------------------------
-- organizations (tenants / despachos)
-- ---------------------------------------------------------------------------
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint organizations_name_not_blank check (char_length(trim(name)) > 0)
);

comment on table public.organizations is
  'Tenant (despacho). All business data is scoped by organization_id.';

create index organizations_name_idx on public.organizations (name);

-- ---------------------------------------------------------------------------
-- organization_members (membership + role)
-- ---------------------------------------------------------------------------
create table public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  role text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint organization_members_role_valid
    check (role in ('admin', 'lawyer', 'assistant')),
  constraint organization_members_org_profile_unique
    unique (organization_id, profile_id)
);

comment on table public.organization_members is
  'Membership of a profile in an organization with role admin|lawyer|assistant.';

create index organization_members_organization_id_idx
  on public.organization_members (organization_id);

create index organization_members_profile_id_idx
  on public.organization_members (profile_id);

create index organization_members_role_idx
  on public.organization_members (role);

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row
  execute function public.set_updated_at();

create trigger organization_members_set_updated_at
  before update on public.organization_members
  for each row
  execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security (policies in Phase 3)
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;

-- Revoke broad grants; PostgREST roles get access only via future RLS policies.
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.organizations from anon, authenticated;
revoke all on table public.organization_members from anon, authenticated;

grant select, insert, update, delete on table public.profiles to authenticated;
grant select, insert, update, delete on table public.organizations to authenticated;
grant select, insert, update, delete on table public.organization_members to authenticated;
