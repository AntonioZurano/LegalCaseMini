-- LegalCase Mini — local development seed (F2-05)
-- Fictional data only. NEVER use in production. Local `supabase db reset` only.
-- Shared local password (documented in docs/AUTH.md): LcmLocalSeed_7kQ9mN2p

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Helpers: create a confirmed email/password auth user + identity
-- ---------------------------------------------------------------------------
create or replace function public.seed_demo_user(
  p_id uuid,
  p_email text,
  p_full_name text,
  p_password text
)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
begin
  insert into auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change,
    phone_change,
    phone_change_token,
    email_change_token_current,
    reauthentication_token,
    is_sso_user,
    is_anonymous
  )
  values (
    '00000000-0000-0000-0000-000000000000',
    p_id,
    'authenticated',
    'authenticated',
    p_email,
    extensions.crypt(p_password, extensions.gen_salt('bf')),
    timezone('utc', now()),
    '{"provider":"email","providers":["email"]}'::jsonb,
    jsonb_build_object('full_name', p_full_name),
    timezone('utc', now()),
    timezone('utc', now()),
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    '',
    false,
    false
  );

  insert into auth.identities (
    id,
    user_id,
    identity_data,
    provider,
    provider_id,
    last_sign_in_at,
    created_at,
    updated_at
  )
  values (
    gen_random_uuid(),
    p_id,
    jsonb_build_object(
      'sub', p_id::text,
      'email', p_email,
      'email_verified', true,
      'phone_verified', false
    ),
    'email',
    p_id::text,
    timezone('utc', now()),
    timezone('utc', now()),
    timezone('utc', now())
  );

  insert into public.profiles (id, full_name)
  values (p_id, p_full_name);
end;
$$;

-- ---------------------------------------------------------------------------
-- Fixed UUIDs (reproducible across resets)
-- ---------------------------------------------------------------------------
-- Org Norte: a111...
-- Org Sur:   a222...
-- Users:     b111 admin norte, b112 lawyer norte, b221 admin sur, b222 assistant sur

do $$
declare
  v_password text := 'LcmLocalSeed_7kQ9mN2p';
  v_org_norte uuid := 'a1111111-1111-4111-8111-111111111111';
  v_org_sur uuid := 'a2222222-2222-4222-8222-222222222222';
  v_admin_norte uuid := 'b1111111-1111-4111-8111-111111111111';
  v_lawyer_norte uuid := 'b1122222-2222-4222-8222-222222222222';
  v_admin_sur uuid := 'b2211111-1111-4111-8111-111111111111';
  v_assistant_sur uuid := 'b2222222-2222-4222-8222-222222222222';
begin
  perform public.seed_demo_user(
    v_admin_norte,
    'admin.norte@example.com',
    'Ana Admin Norte',
    v_password
  );
  perform public.seed_demo_user(
    v_lawyer_norte,
    'abogado.norte@example.com',
    'Luis Lawyer Norte',
    v_password
  );
  perform public.seed_demo_user(
    v_admin_sur,
    'admin.sur@example.com',
    'Sara Admin Sur',
    v_password
  );
  perform public.seed_demo_user(
    v_assistant_sur,
    'asistente.sur@example.com',
    'Pablo Assistant Sur',
    v_password
  );

  insert into public.organizations (id, name) values
    (v_org_norte, 'Despacho Norte Demo'),
    (v_org_sur, 'Despacho Sur Demo');

  insert into public.organization_members (organization_id, profile_id, role) values
    (v_org_norte, v_admin_norte, 'admin'),
    (v_org_norte, v_lawyer_norte, 'lawyer'),
    (v_org_sur, v_admin_sur, 'admin'),
    (v_org_sur, v_assistant_sur, 'assistant');
end;
$$;

-- Helper is only for seeding; drop so it is not part of the app API surface.
drop function public.seed_demo_user(uuid, text, text, text);
