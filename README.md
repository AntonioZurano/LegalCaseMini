# LegalCase Mini

Aplicación web **pública de demostración** para la gestión básica de clientes, expedientes, actuaciones y vencimientos de un pequeño despacho de abogados.

> **Estado actual: Fase 1 — Foundation (en curso).**  
> La planificación está en `development`. **Aún no hay aplicación ejecutable ni funcionalidades de negocio implementadas.** El trabajo de producto parte siempre de `development` mediante issue → rama → PR.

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

## Stack previsto

```text
Next.js · React · TypeScript · Supabase · PostgreSQL
Supabase Auth · Row Level Security · Tailwind CSS · shadcn/ui
Zod · React Hook Form · Vitest · React Testing Library
Playwright · GitHub Actions · Vercel
```

El detalle y las decisiones están en [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) y [`docs/decisions/`](docs/decisions/).

## Fases de entrega

| Fase | Nombre                      | Objetivo breve                                   |
| ---- | --------------------------- | ------------------------------------------------ |
| 1    | Base técnica y repositorio  | Next.js, tooling, CI, shell                      |
| 2    | Supabase, PostgreSQL y Auth | Esquema base, login, rutas protegidas            |
| 3    | Seguridad y RLS             | Aislamiento multiempresa demonstrable            |
| 4    | Dominio de negocio          | Clientes, expedientes, actuaciones, vencimientos |
| 5    | UX y accesibilidad          | Dashboard, estados, a11y                         |
| 6    | Calidad y pruebas           | Vitest, RLS tests, Playwright E2E                |
| 7    | Presentación y release      | Vercel demo, docs finales, `1.0.0`               |

Plan completo: [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md).  
Roadmap de versiones (propuesto, sin tags aún): [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Arquitectura preliminar (planificada)

```text
Browser → Next.js → Supabase client/server → Auth → PostgreSQL → RLS
```

Detalle: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Seguridad (planificada)

Aislamiento por organización mediante Supabase Auth + Row Level Security. La seguridad no dependerá de ocultar UI. Ver [`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md).

**Gate crítico:** no se inicia el dominio de negocio (Fase 4) sin pruebas que demuestren que un usuario de una organización no puede acceder a datos de otra.

## Flujo Git obligatorio

```text
issue → rama desde development → commits → PR a development → revisión → merge
```

Releases solo desde `main` tras validación. Normas: [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) y [`AGENTS.md`](AGENTS.md).

### Entorno controlado

- Issues de cada fase: **creación con OK humano** (no creación masiva automática).
- Merges, tags, releases y despliegue a producción: **solo con autorización humana**.
- Decisiones técnicas: siempre consultables en [`docs/decisions/`](docs/decisions/).

## Documentación

| Documento                                                    | Contenido                                        |
| ------------------------------------------------------------ | ------------------------------------------------ |
| [`AGENTS.md`](AGENTS.md)                                     | Normas obligatorias para agentes y colaboradores |
| [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md)               | Plan en siete fases                              |
| [`docs/ISSUE_BACKLOG.md`](docs/ISSUE_BACKLOG.md)             | Backlog inicial                                  |
| [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md)                   | Modelo conceptual                                |
| [`docs/TEST_STRATEGY.md`](docs/TEST_STRATEGY.md)             | Estrategia de pruebas                            |
| [`docs/DEPLOYMENT_STRATEGY.md`](docs/DEPLOYMENT_STRATEGY.md) | Local / preview / demo                           |

## Desarrollo local (Fase 1 — parcial)

Requisitos: Node.js 20+ y npm.

```bash
git clone https://github.com/AntonioZurano/LegalCaseMini.git
cd LegalCaseMini
git checkout development
npm install
npm run dev
```

Scripts:

| Script                 | Descripción                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Servidor de desarrollo               |
| `npm run build`        | Build de producción                  |
| `npm run start`        | Servir build                         |
| `npm run lint`         | ESLint                               |
| `npm run typecheck`    | TypeScript estricto (`tsc --noEmit`) |
| `npm run format`       | Formatear con Prettier               |
| `npm run format:check` | Comprobar formato sin escribir       |
| `npm run validate`     | lint + typecheck + format:check      |

UI: Tailwind CSS v4 + shadcn/ui (componente de prueba: `Button`).

Añadir componentes shadcn:

```bash
npx shadcn@latest add <component>
```

Formato: Prettier (`prettier.config.mjs`) + `eslint-config-prettier` para evitar conflictos con ESLint.

CI: GitHub Actions [`.github/workflows/ci.yml`](.github/workflows/ci.yml) ejecuta `validate` + `build` en PRs. **No mergear si CI falla.**

Pendiente (issues posteriores de Fase 1): shell UI definitivo, setup documentado completo. Supabase aún no está configurado.

## Cómo contribuir

1. Leer [`AGENTS.md`](AGENTS.md) y la Definition of Ready / Done.
2. Trabajar solo desde una **issue** acordada.
3. Crear rama desde `development` con el prefijo correcto (`feature/`, `docs/`, etc.).
4. Commits Conventional Commits, PR pública hacia `development`.
5. No mezclar alcances; actualizar documentación en la misma PR cuando cambie el diseño.

## Próximo paso

Continuar Fase 1: **F1-03** (Tailwind + shadcn/ui) tras merge de F1-02.
