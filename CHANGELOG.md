# Changelog — LegalCase Mini

Formato inspirado en [Keep a Changelog](https://keepachangelog.com/).  
Versionado: [Semantic Versioning](https://semver.org/).

Los tags GitHub Release se crean **solo** tras validación humana en `main`.

## [Unreleased]

### Planned

- Fase 3 — Seguridad y RLS (issues GitHub [#35](https://github.com/AntonioZurano/LegalCaseMini/issues/35)–[#41](https://github.com/AntonioZurano/LegalCaseMini/issues/41)).

## [0.2.0] — 2026-08-09

Release de **Fase 2 — Supabase, PostgreSQL y autenticación** (contenido en `main` vía PR de release; tag `v0.2.0` tras smoke humano).

### Added

- Entorno Supabase local (CLI, `config.toml`, scripts `supabase:*` / `db:reset`).
- Esquema base: `profiles`, `organizations`, `organization_members` (RLS **enabled**, sin políticas de acceso — Fase 3).
- Auth invite-only: login, logout, recuperación de contraseña; sin registro público.
- Clientes Supabase SSR (`@supabase/ssr`) y proxy de sesión Next.js.
- Protección server-side de `/dashboard`.
- Seed ficticio ≥2 organizaciones y 4 usuarios demo (`npm run db:reset`).
- Docs Auth / env: [`docs/AUTH.md`](docs/AUTH.md), `.env.example` (anon vs `service_role`).

### Security

- Signup público deshabilitado.
- Solo clave **anon** en cliente; `service_role` nunca en browser.
- **No** se afirma aislamiento cross-org: políticas RLS pendientes (Fase 3).

### Issues cerradas (Fase 2)

F2-01…F2-06 (#21–#26).

## [0.1.0] — 2026-08-04

Release de **Fase 1 — Foundation** (`v0.1.0` en `main`).

### Added

- Next.js App Router, TypeScript estricto, Tailwind v4, shadcn/ui.
- ESLint, Prettier, `npm run validate`, CI GitHub Actions (Node 22).
- Application shell accesible con avisos de datos ficticios.
- Planificación, `AGENTS.md`, ADR, backlog y flujo Git.
