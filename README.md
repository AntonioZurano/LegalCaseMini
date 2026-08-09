# LegalCase Mini

Aplicación web **pública de demostración** para la gestión básica de clientes, expedientes, actuaciones y vencimientos de un pequeño despacho de abogados.

> **Estado actual: Fase 2 — Supabase y Auth (`0.2.0` en release a `main`).**  
> Foundation `v0.1.0` publicada. Auth invite-only, dashboard protegido, seed ≥2 orgs.  
> **RLS con políticas: pendientes (Fase 3, issues #35–#41).** Tag `v0.2.0` solo tras validación humana.

## Objetivo

Servir como evidencia profesional en GitHub de conocimientos en:

- React moderno y Next.js (App Router)
- TypeScript
- PostgreSQL, Supabase, Supabase Auth y Row Level Security
- Tailwind CSS y shadcn/ui
- Validación de formularios
- Pruebas unitarias, de integración y E2E
- Git público (issues, ramas, commits, pull requests)
- Seguridad y aislamiento multiempresa
- Documentación técnica
- Despliegue en Vercel
- Uso responsable de agentes de IA

## Advertencias

- **No** es software jurídico certificado.
- **No** sustituye un sistema profesional de gestión procesal.
- **No** ofrece asesoramiento jurídico.
- Utiliza **exclusivamente datos ficticios**. No contendrá DNI, teléfonos, direcciones, expedientes ni credenciales reales.

## Arranque rápido

Requisitos: **Node.js 22.x** (ver `.nvmrc`), npm, Docker (para Supabase local).

```bash
git clone https://github.com/AntonioZurano/LegalCaseMini.git
cd LegalCaseMini
git checkout development
nvm install && nvm use          # Node 22
npm install
cp .env.example .env.local
npm run supabase:start
npx supabase status -o env      # copiar API_URL y ANON_KEY a .env.local
npm run db:reset                # migraciones + seed ficticio (opcional pero recomendado)
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001).  
Auth y seed: [`docs/AUTH.md`](docs/AUTH.md) · Setup: [`docs/LOCAL_DEVELOPMENT.md`](docs/LOCAL_DEVELOPMENT.md).

### Scripts

| Script                   | Descripción                              |
| ------------------------ | ---------------------------------------- |
| `npm run dev`            | Servidor de desarrollo (puerto **3001**) |
| `npm run build`          | Build de producción                      |
| `npm run start`          | Servir build                             |
| `npm run lint`           | ESLint                                   |
| `npm run typecheck`      | TypeScript estricto                      |
| `npm run format`         | Prettier (escribe)                       |
| `npm run format:check`   | Prettier (comprueba)                     |
| `npm run validate`       | lint + typecheck + format:check          |
| `npm run supabase:start` | Stack Supabase local (Docker)            |
| `npm run supabase:stop`  | Parar Supabase local                     |
| `npm run db:reset`       | Migraciones + seed ficticio              |

CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) — **no mergear si falla**.

## Implementado vs pendiente

### Implementado (Fase 1) — `v0.1.0` en `main`

- Next.js App Router, TypeScript estricto, Tailwind v4, shadcn/ui
- Shell accesible, ESLint/Prettier/`validate`, CI Node 22

### Implementado (Fase 2) — `0.2.0` (release a `main`; tag tras smoke)

- Supabase local + migraciones `profiles` / `organizations` / `organization_members`
- Auth invite-only (login, logout, recuperación; sin signup público)
- Dashboard protegido (`/dashboard`) en proxy + server check
- Seed ≥2 organizaciones y 4 usuarios ficticios (`npm run db:reset`)
- Docs Auth / env ([`docs/AUTH.md`](docs/AUTH.md), `.env.example`)

### Pendiente (no afirmar como hecho)

- **Fase 3:** políticas RLS y pruebas cross-org — issues [#35](https://github.com/AntonioZurano/LegalCaseMini/issues/35)–[#41](https://github.com/AntonioZurano/LegalCaseMini/issues/41)
- Fases 4–7: clientes/expedientes, UX, calidad, demo Vercel
- Tag GitHub `v0.2.0` tras validación humana en `main`

## Stack

```text
Implementado: Next.js · React · TypeScript · Tailwind · shadcn/ui · Supabase · Auth · GitHub Actions
Parcial:      RLS enabled sin políticas de acceso (Fase 3)
Previsto:     Zod · RHF · Vitest · Playwright · Vercel
```

## Fases

| Fase | Nombre                      | Estado                                    |
| ---- | --------------------------- | ----------------------------------------- |
| 1    | Base técnica y repositorio  | Completada (`v0.1.0` en `main`)           |
| 2    | Supabase, PostgreSQL y Auth | Completada (`0.2.0`; tag tras validación) |
| 3    | Seguridad y RLS             | Issues #35–#41; implementación pendiente  |
| 4    | Dominio de negocio          | Pendiente                                 |
| 5    | UX y accesibilidad          | Pendiente                                 |
| 6    | Calidad y pruebas           | Pendiente                                 |
| 7    | Presentación y release      | Pendiente                                 |

## Seguridad

| Tema                        | Estado                                 |
| --------------------------- | -------------------------------------- |
| Invite-only / sin signup    | Implementado                           |
| Rutas `/dashboard`          | Protegidas server-side                 |
| Clave `anon` en cliente     | Sí; ver `.env.example`                 |
| `service_role` en browser   | **Prohibido**                          |
| RLS enabled en tablas base  | Sí                                     |
| Políticas RLS / aislamiento | **Pendiente Fase 3** (no implementado) |

Gate: no iniciar dominio (Fase 4) sin pruebas cross-org.  
Detalle: [`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md) · [`docs/AUTH.md`](docs/AUTH.md).

## Flujo Git

```text
issue → rama desde development → commits → PR a development → revisión → merge
```

Releases solo desde `main` tras validación. [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) · [`AGENTS.md`](AGENTS.md).

## Documentación

| Documento                                                    | Contenido                           |
| ------------------------------------------------------------ | ----------------------------------- |
| [`CHANGELOG.md`](CHANGELOG.md)                               | Historial de versiones              |
| [`AGENTS.md`](AGENTS.md)                                     | Normas para agentes y colaboradores |
| [`docs/LOCAL_DEVELOPMENT.md`](docs/LOCAL_DEVELOPMENT.md)     | Setup local                         |
| [`docs/AUTH.md`](docs/AUTH.md)                               | Auth, seed, env, rutas protegidas   |
| [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md)               | Siete fases                         |
| [`docs/ISSUE_BACKLOG.md`](docs/ISSUE_BACKLOG.md)             | Backlog                             |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)               | Arquitectura                        |
| [`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md)           | Seguridad                           |
| [`docs/TEST_STRATEGY.md`](docs/TEST_STRATEGY.md)             | Pruebas                             |
| [`docs/DEPLOYMENT_STRATEGY.md`](docs/DEPLOYMENT_STRATEGY.md) | Despliegue                          |

## Cómo contribuir

1. Leer [`AGENTS.md`](AGENTS.md).
2. Trabajar desde una **issue** acordada.
3. Rama desde `development` (`feature/`, `docs/`, etc.).
4. Conventional Commits; PR a `development`.
5. Actualizar docs en la misma PR si cambia el diseño.

## Próximo paso

- Producto: **Fase 3 — Seguridad y RLS** empezando por [#35](https://github.com/AntonioZurano/LegalCaseMini/issues/35) (F3-01).
- Tras merge de este release a `main`: smoke local; luego tag `v0.2.0` solo con orden humana.
