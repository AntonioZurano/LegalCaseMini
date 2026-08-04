# Desarrollo local — LegalCase Mini

Guía para clonar, instalar y arrancar el proyecto en local tras **Fase 1 — Foundation**.

## Requisitos

| Herramienta | Versión                                    |
| ----------- | ------------------------------------------ |
| Node.js     | **22+** (`engines.node` en `package.json`) |
| npm         | el incluido con Node 22                    |
| Git         | 2.x                                        |
| Sistema     | Linux / macOS / WSL2                       |

Comprobar:

```bash
node -v   # debe ser v22.x o superior
npm -v
git -v
```

Si tienes Node 20 u otra versión inferior, usa un version manager (`nvm`, `fnm`, `asdf`) e instala Node 22.

## Clonar y arrancar

```bash
git clone https://github.com/AntonioZurano/LegalCaseMini.git
cd LegalCaseMini
git checkout development
npm install
cp .env.example .env.local   # opcional en Fase 1; no hay vars obligatorias aún
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Debes ver el shell con avisos de demo y datos ficticios.

## Scripts

| Script                 | Descripción                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Servidor de desarrollo Next.js   |
| `npm run build`        | Build de producción              |
| `npm run start`        | Servir el build (`build` previo) |
| `npm run lint`         | ESLint                           |
| `npm run typecheck`    | TypeScript estricto              |
| `npm run format`       | Prettier (escribe)               |
| `npm run format:check` | Prettier (solo comprueba)        |
| `npm run validate`     | lint + typecheck + format:check  |

Antes de abrir una PR:

```bash
npm run validate
npm run build
```

CI en GitHub ejecuta lo mismo (más `build`) en PRs a `development` / `main`.

## Variables de entorno

Plantilla: [`.env.example`](../.env.example).

En **Fase 1** no hay variables obligatorias para arrancar la app.  
**Fase 2+** añadirá claves de Supabase (solo las públicas en cliente; nunca `service_role` en el browser).

Reglas:

- No commitear `.env`, `.env.local` ni secretos.
- No pegar tokens reales en issues, PRs o docs.

## Estructura relevante (Fase 1)

```text
src/app/                 App Router (layout + home)
src/components/layout/   Shell (header, footer, nav prevista)
src/components/ui/       shadcn/ui
src/lib/                 Utilidades
.github/workflows/ci.yml CI (Node 22)
docs/                    Plan, arquitectura, seguridad, backlog
AGENTS.md                Normas para agentes y colaboradores
```

## Qué está implementado vs pendiente

### Implementado (Fase 1 en `development`)

- Next.js App Router + TypeScript estricto
- Tailwind CSS v4 + shadcn/ui
- ESLint, Prettier, script `validate`
- CI GitHub Actions
- Shell accesible (skip link, landmarks, foco)
- Docs de planificación, ADR, plantillas issue/PR
- Ramas `main` / `development` + ruleset de protección

### Pendiente (no afirmar como hecho)

- Supabase local / remoto, Auth, migraciones
- RLS y roles
- Clientes, expedientes, actuaciones, vencimientos
- Dashboard de negocio
- Vitest / Playwright
- Despliegue demo en Vercel (Fase 7)
- Release / tag `v0.1.0` en `main` (solo cuando se ordene y valide)

## Troubleshooting

### `engine` / Node version

Error de engines o fallos raros de tooling: actualiza a Node 22+.

### Puerto 3000 ocupado

```bash
npx next dev -p 3001
```

### `npm ci` falla en CI pero no en local

Asegura que `package-lock.json` está commiteado y sincronizado tras `npm install`.

### Estilos / shadcn

Tras `npm install`, no hace falta paso extra. Para añadir componentes:

```bash
npx shadcn@latest add <component>
```

### WSL2 lento o paths raros

Trabaja dentro del filesystem Linux (`~/...`), no desde `/mnt/c/...` si puedes evitarlo.

## Relacionado

- [`../README.md`](../README.md)
- [`ARCHITECTURE.md`](ARCHITECTURE.md)
- [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md)
- [`DEPLOYMENT_STRATEGY.md`](DEPLOYMENT_STRATEGY.md)
- [`../AGENTS.md`](../AGENTS.md)
