# LegalCase Mini

Aplicación web **pública de demostración** para la gestión básica de clientes, expedientes, actuaciones y vencimientos de un pequeño despacho de abogados.

> **Estado actual: Fase 1 — Foundation completada en `development`.**  
> Hay aplicación ejecutable (shell + tooling + CI). **No hay Auth, Supabase ni módulos de negocio.**  
> Release a `main` / tag `v0.1.0`: solo cuando se ordene y valide manualmente.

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

Requisitos: **Node.js 22+** y npm.

```bash
git clone https://github.com/AntonioZurano/LegalCaseMini.git
cd LegalCaseMini
git checkout development
npm install
npm run dev
```

Guía completa (prerequisites, scripts, troubleshooting, implementado vs pendiente):  
[`docs/LOCAL_DEVELOPMENT.md`](docs/LOCAL_DEVELOPMENT.md)

Plantilla de entorno: [`.env.example`](.env.example) (sin secretos; vars de Supabase pendientes de Fase 2).

### Scripts

| Script                 | Descripción                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Servidor de desarrollo          |
| `npm run build`        | Build de producción             |
| `npm run start`        | Servir build                    |
| `npm run lint`         | ESLint                          |
| `npm run typecheck`    | TypeScript estricto             |
| `npm run format`       | Prettier (escribe)              |
| `npm run format:check` | Prettier (comprueba)            |
| `npm run validate`     | lint + typecheck + format:check |

CI: [`.github/workflows/ci.yml`](.github/workflows/ci.yml) — **no mergear si falla**.

## Implementado vs pendiente

### Implementado (Fase 1)

- Next.js App Router, TypeScript estricto, Tailwind v4, shadcn/ui
- Shell accesible con avisos de demo / datos ficticios
- ESLint, Prettier, `validate`
- GitHub Actions (Node 22)
- Plantillas issue/PR, docs de plan/ADR, protecciones de rama

### Pendiente

- Fase 2: Supabase, Auth, seeds ficticios
- Fase 3: RLS y aislamiento multiempresa (gate)
- Fases 4–7: dominio, UX, calidad, demo Vercel, `1.0.0`
- PR de release `development` → `main` y tag `v0.1.0` (bajo orden humana)

## Stack

```text
Implementado: Next.js · React · TypeScript · Tailwind · shadcn/ui · GitHub Actions
Previsto:     Supabase · PostgreSQL · Auth · RLS · Zod · RHF · Vitest · Playwright · Vercel
```

Detalle: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) · ADR: [`docs/decisions/`](docs/decisions/).

## Fases

| Fase | Nombre                      | Estado                      |
| ---- | --------------------------- | --------------------------- |
| 1    | Base técnica y repositorio  | Completada en `development` |
| 2    | Supabase, PostgreSQL y Auth | Pendiente                   |
| 3    | Seguridad y RLS             | Pendiente                   |
| 4    | Dominio de negocio          | Pendiente                   |
| 5    | UX y accesibilidad          | Pendiente                   |
| 6    | Calidad y pruebas           | Pendiente                   |
| 7    | Presentación y release      | Pendiente                   |

Plan: [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).  
Roadmap: [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Seguridad

Aislamiento multiempresa vía Auth + RLS está **planificado** (Fases 2–3), no implementado aún.  
Gate: no iniciar dominio (Fase 4) sin pruebas cross-org. Ver [`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md).

## Flujo Git

```text
issue → rama desde development → commits → PR a development → revisión → merge
```

Releases solo desde `main` tras validación. [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) · [`AGENTS.md`](AGENTS.md).

## Documentación

| Documento                                                    | Contenido                           |
| ------------------------------------------------------------ | ----------------------------------- |
| [`AGENTS.md`](AGENTS.md)                                     | Normas para agentes y colaboradores |
| [`docs/LOCAL_DEVELOPMENT.md`](docs/LOCAL_DEVELOPMENT.md)     | Setup local                         |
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

Tras validar Fase 1 (y cuando se ordene): PR de release `development` → `main` para `v0.1.0`.  
Siguiente fase de producto: **Fase 2 — Supabase y Auth** (lote de issues con OK humano).
