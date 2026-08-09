# Desarrollo local — LegalCase Mini

Guía para clonar, instalar y arrancar el proyecto en local.  
**Fase 1 — Foundation** completada; **Fase 2** añade Supabase local (desde F2-01).

## Requisitos

| Herramienta    | Versión / notas                                       |
| -------------- | ----------------------------------------------------- |
| Node.js        | **22.x** (ver `.nvmrc` / `engines` en `package.json`) |
| npm            | el incluido con Node 22                               |
| Git            | 2.x                                                   |
| Docker Desktop | para `supabase start` (Fase 2+)                       |
| Supabase CLI   | vía `npm install` (devDependency)                     |
| Sistema        | Linux / macOS / WSL2                                  |

Comprobar:

```bash
node -v   # debe ser v22.x (p. ej. v22.23.2)
npm -v
git -v
docker -v # requerido para Supabase local
```

### Activar Node 22 (obligatorio)

El repo fija la major **22** en `.nvmrc` / `.node-version` y `package.json` → `engines.node: ">=22.0.0 <23"`.  
`.npmrc` tiene `engine-strict=true`: `npm install` / `npm ci` **fallan** si no usas Node 22.

Con **nvm** (recomendado en WSL):

```bash
cd ~/proyectos/LegalCaseMini
nvm install    # lee .nvmrc → instala/usa la última 22.x estable disponible
nvm use        # activa la versión del .nvmrc en esta shell
nvm alias default 22   # opcional: default global de nvm
node -v        # debe mostrar v22.x
```

Con **fnm** / **asdf**: respetan `.node-version` / `.nvmrc` al entrar en el directorio (si están configurados).

Si tienes Node 20 u otra major, no uses el Node del sistema: cambia con el version manager de arriba.

### WSL2 + Docker

Para Supabase local en WSL2:

1. Instala [Docker Desktop](https://docs.docker.com/desktop/) en Windows.
2. Activa **Settings → Resources → WSL integration** para tu distro.
3. Comprueba `docker ps` dentro de WSL antes de `npm run supabase:start`.

## Clonar y arrancar

```bash
git clone https://github.com/AntonioZurano/LegalCaseMini.git
cd LegalCaseMini
git checkout development
npm install
cp .env.example .env.local
npm run dev
```

El servidor de desarrollo escucha en el **puerto 3001** (`PORT` / `NEXT_PUBLIC_APP_URL` en `.env.local`, y `next dev --port 3001` en `package.json`).

Abre [http://localhost:3001](http://localhost:3001). Debes ver el shell con avisos de demo y datos ficticios.

### Supabase local (Fase 2+)

Con Docker en marcha:

```bash
npm run supabase:start    # primera vez descarga imágenes; puede tardar varios minutos
npm run supabase:status   # vista legible
npx supabase status -o env  # API_URL + ANON_KEY (JWT) para .env.local
```

Variables típicas en `.env.local` (valores por defecto del CLI local):

```env
PORT=3001
NEXT_PUBLIC_APP_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<ANON_KEY de `npx supabase status -o env`>
```

La tabla bonita del CLI puede mostrar **Publishable** / **Secret**; Next.js necesita el JWT **`ANON_KEY`**.

Parar el stack local:

```bash
npm run supabase:stop
```

La configuración versionada está en [`supabase/config.toml`](../supabase/config.toml). Migraciones en `supabase/migrations/`.

Tras clonar o cambiar migraciones / seed:

```bash
npm run db:reset   # aplica migraciones + seed ficticio; destruye datos locales
```

Credenciales demo: ver [`AUTH.md`](AUTH.md) (sección Seed F2-05).

## Scripts

| Script                    | Descripción                                      |
| ------------------------- | ------------------------------------------------ |
| `npm run dev`             | Servidor de desarrollo Next.js (**puerto 3001**) |
| `npm run build`           | Build de producción                              |
| `npm run start`           | Servir el build (`build` previo)                 |
| `npm run lint`            | ESLint                                           |
| `npm run typecheck`       | TypeScript estricto                              |
| `npm run format`          | Prettier (escribe)                               |
| `npm run format:check`    | Prettier (solo comprueba)                        |
| `npm run validate`        | lint + typecheck + format:check                  |
| `npm run supabase:start`  | Arranca stack Supabase local (Docker)            |
| `npm run supabase:stop`   | Para stack Supabase local                        |
| `npm run supabase:status` | URLs y claves del entorno local                  |
| `npm run db:reset`        | Reset DB local (migraciones + seed ficticio)     |

Antes de abrir una PR:

```bash
npm run validate
npm run build
```

CI en GitHub ejecuta lo mismo (más `build`) en PRs a `development` / `main`.

## Variables de entorno

Plantilla: [`.env.example`](../.env.example).

En **Fase 1** no hay variables obligatorias para arrancar la app Next.js.  
**Fase 2+** usa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (solo claves públicas en cliente; nunca `service_role` en el browser). Obtén los valores con `npx supabase status -o env` tras `supabase:start`.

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
supabase/                Config CLI, migraciones, seed (Fase 2+)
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
- Release `v0.1.0` en `main` (Fase 1)

### Implementado (Fase 2 — en curso)

- Supabase CLI como devDependency + `supabase init`
- Scripts `supabase:start` / `stop` / `status`
- Plantilla `.env.example` con vars Supabase locales
- Migración base: `profiles`, `organizations`, `organization_members` (RLS on, políticas en Fase 3)
- Auth invite-only: login, logout, recuperación (ver [`AUTH.md`](AUTH.md))
- Dashboard protegido en `/dashboard` (proxy + server check)
- Seed ficticio ≥2 organizaciones y 4 usuarios demo (`npm run db:reset`)
- Docs Auth / env (F2-06): anon vs service_role, invite-only, seed

### Pendiente (no afirmar como hecho)

- Políticas RLS y pruebas cross-org (Fase 3)
- Dominio de negocio (Fase 4+)
- Release `v0.2.0` en `main` (orden humana)
- RLS y roles (políticas)
- Clientes, expedientes, actuaciones, vencimientos
- Dashboard de negocio
- Vitest / Playwright
- Despliegue demo en Vercel (Fase 7)
- Release / tag `v0.2.0` (solo al cerrar Fase 2 con validación humana)

## Troubleshooting

### `engine` / Node version / `EBADENGINE`

El proyecto **exige Node 22.x**. Si ves `EBADENGINE` o `engine-strict`:

```bash
cd ~/proyectos/LegalCaseMini
nvm install && nvm use
node -v   # v22.x
```

Cierra y reabre la terminal (o Cursor) para que `npm run dev` use el Node nuevo. CI ya corre en Node 22.

### Puerto por defecto (3001)

El proyecto usa **3001** de forma estándar (`PORT=3001` en `.env.local`, `npm run dev` → `next dev --port 3001`).

Si 3001 está ocupado, cambia el puerto en `.env.local` **y** en el script `dev` de `package.json`, y alinea `NEXT_PUBLIC_APP_URL` + redirects de Supabase (`supabase/config.toml`).

```bash
# ejemplo puntual (no olvides actualizar .env.local / APP_URL)
npx next dev -p 3002
```

### Nombre del archivo de entorno

Usa **`.env.local`** (convención Next.js). Un archivo llamado `.local.env` **no** se carga automáticamente.

### `npm ci` falla en CI pero no en local

Asegura que `package-lock.json` está commiteado y sincronizado tras `npm install`.

### Estilos / shadcn

Tras `npm install`, no hace falta paso extra. Para añadir componentes:

```bash
npx shadcn@latest add <component>
```

### WSL2 lento o paths raros

Trabaja dentro del filesystem Linux (`~/...`), no desde `/mnt/c/...` si puedes evitarlo.

### `supabase start` falla (Docker)

- Comprueba `docker ps` en WSL.
- En Docker Desktop, habilita integración WSL para tu distro.
- Reinicia Docker Desktop tras cambios de red o VPN.

### `supabase status` sin anon key

Usa `npx supabase status -o env` y copia `ANON_KEY` (no confundir con Publishable/Secret de la tabla). Si no hay claves, arranca con `npm run supabase:start` y espera a que los servicios estén healthy.

## Relacionado

- [`../README.md`](../README.md)
- [`AUTH.md`](AUTH.md)
- [`ARCHITECTURE.md`](ARCHITECTURE.md)
- [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md)
- [`DEPLOYMENT_STRATEGY.md`](DEPLOYMENT_STRATEGY.md)
- [`../AGENTS.md`](../AGENTS.md)
