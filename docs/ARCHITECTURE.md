# Arquitectura — LegalCase Mini

> **Estado:** arquitectura **parcialmente iniciada**.  
> Implementado: scaffold, Supabase local, esquema base, Auth invite-only, dashboard protegido, seed (Fase 2).  
> Pendiente: políticas RLS (Fase 3), dominio, despliegue demo.

## Implementado ahora

```text
src/app/                 App Router + Auth + /dashboard protegido
src/lib/supabase/        Clientes browser/server + updateSession (protección)
src/proxy.ts             Refresco cookies + redirect sin sesión (F2-04)
src/components/layout/   App shell con login/logout/dashboard
src/components/ui/       shadcn/ui
supabase/                CLI, migraciones, config invite-only
TypeScript               strict: true
ESLint + Prettier        validate script
Tailwind CSS v4          PostCSS + globals.css
CI                       GitHub Actions (Node 22)
```

## Rutas (Auth)

```text
/                  público (landing demo)
/login             público (redirect a /dashboard si hay sesión)
/forgot-password   público
/auth/*            callback / update-password
/dashboard         protegido (proxy + server check)
```

## Diagrama de flujo previsto (objetivo)

```text
Browser
  ↓
Next.js (App Router)
  ↓
Supabase client / server integration
  ↓
Supabase Auth
  ↓
PostgreSQL
  ↓
Row Level Security
```

```mermaid
flowchart TB
  browser[Browser]
  nextjs[NextjsAppRouter]
  sbClient[SupabaseClientLayers]
  auth[SupabaseAuth]
  pg[PostgreSQL]
  rls[RowLevelSecurity]

  browser --> nextjs
  nextjs --> sbClient
  sbClient --> auth
  sbClient --> pg
  pg --> rls
```

## Capas (previstas)

| Capa                 | Responsabilidad                                   | Notas                                   |
| -------------------- | ------------------------------------------------- | --------------------------------------- |
| Componentes servidor | Render, acceso datos privilegiado acotado, sesión | Preferir Server Components donde aporte |
| Componentes cliente  | Interactividad, formularios, UI state             | Sin `service_role`                      |
| Autenticación        | Identidad vía Supabase Auth                       | Invite-only (sin registro público)      |
| Autorización         | Roles en membership + RLS                         | No solo UI                              |
| Acceso a datos       | Clientes Supabase server/browser                  | Separar claramente                      |
| Validación           | Zod (+ RHF en forms)                              | Cliente y servidor                      |
| Base de datos        | PostgreSQL gestionado por Supabase                | Migraciones versionadas                 |
| Despliegue           | Vercel + Supabase demo                            | Ver DEPLOYMENT_STRATEGY                 |

## Separación client/server

- **Browser:** anon key, sesión del usuario, UI.
- **Server (Next.js):** cookies de sesión, operaciones con contexto de usuario.
- **Service role:** solo en entornos controlados (migraciones, seed admin, tests de infraestructura). **Nunca** en componentes cliente ni embebido en el bundle.

## Multiempresa

- Toda entidad de negocio pertenece a una `organization`.
- El aislamiento efectivo lo garantiza **RLS**, no filtros opcionales del frontend.

## Relación con ADR

- Next.js App Router: [`decisions/0001-use-nextjs-app-router.md`](decisions/0001-use-nextjs-app-router.md)
- Supabase/PostgreSQL: [`decisions/0002-use-supabase-postgresql.md`](decisions/0002-use-supabase-postgresql.md)
- RLS: [`decisions/0003-use-rls-for-tenant-isolation.md`](decisions/0003-use-rls-for-tenant-isolation.md)
- Ramas: [`decisions/0004-use-development-as-integration-branch.md`](decisions/0004-use-development-as-integration-branch.md)

## Evolución

Cualquier cambio material de arquitectura requiere:

1. Issue;
2. ADR nuevo o actualización;
3. Actualización de este documento en la misma PR.
