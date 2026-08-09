# Autenticación — LegalCase Mini

> **Estado (F2-06):** Auth + dashboard + seed + **docs Auth/env cerradas**.  
> **Registro público:** deshabilitado (invite-only / seed).  
> **RLS con políticas / aislamiento cross-org:** **no implementado** (Fase 3).

## Checklist F2-06

- [x] Invite-only documentado (`enable_signup` global off; email provider on para login).
- [x] Variables `.env.example`: `anon` vs `service_role` separados.
- [x] Seed y credenciales ficticias documentadas (solo local).
- [x] Rutas protegidas documentadas.
- [x] README / SECURITY dejan claro que **RLS políticas ≠ hechas**.
- [x] `service_role` nunca en cliente.

## Modelo

| Capacidad            | Comportamiento                                                         |
| -------------------- | ---------------------------------------------------------------------- |
| Login                | Email + contraseña (`/login`) → redirect a `/dashboard`                |
| Logout               | Server action desde el header                                          |
| Recuperación         | `/forgot-password` → Mailpit local → `/auth/update-password`           |
| Rutas protegidas     | `/dashboard` (proxy + check en página); sin sesión → `/login`          |
| Signup público       | **No** (`[auth] enable_signup = false`; email provider on para login)  |
| Creación de usuarios | Seed F2-05 (`npm run db:reset`) o Studio / Admin API (solo local/demo) |

Solo se usa la clave **anon** en cliente y servidor Next.js. Nunca `service_role` en el browser.

## Variables de entorno

Ver [`.env.example`](../.env.example).

| Variable                        | Pública | Uso                                             |
| ------------------------------- | ------: | ----------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      |      Sí | API Supabase                                    |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` |      Sí | JWT anon (RLS aplica)                           |
| `NEXT_PUBLIC_APP_URL`           |      Sí | Origen para redirects de recuperación           |
| `SUPABASE_SERVICE_ROLE_KEY`     |      No | Opcional/local scripts; **nunca** en el browser |

```bash
npm run supabase:start
npx supabase status -o env   # API_URL + ANON_KEY → .env.local
```

`NEXT_PUBLIC_APP_URL` debe coincidir con el origen del navegador. Por defecto local: **`http://localhost:3001`** (`PORT=3001` en `.env.local`).

## Flujo de recuperación (local)

1. Arranca Supabase y la app (`npm run supabase:start`, `npm run dev`).
2. En `/forgot-password` introduce el correo de un usuario existente.
3. Abre Mailpit: [http://127.0.0.1:54324](http://127.0.0.1:54324).
4. Sigue el enlace → callback intercambia el código → `/auth/update-password`.

## Seed de desarrollo (F2-05)

Reproducible con:

```bash
npm run db:reset   # migraciones + supabase/seed.sql (destruye datos locales)
```

### Credenciales ficticias (solo local)

Contraseña compartida de seed (no productiva): `LcmLocalSeed_7kQ9mN2p`

| Email                       | Rol en org | Organización        |
| --------------------------- | ---------- | ------------------- |
| `admin.norte@example.com`   | admin      | Despacho Norte Demo |
| `abogado.norte@example.com` | lawyer     | Despacho Norte Demo |
| `admin.sur@example.com`     | admin      | Despacho Sur Demo   |
| `asistente.sur@example.com` | assistant  | Despacho Sur Demo   |

Dos organizaciones garantizan material para pruebas RLS (Fase 3).  
El seed inserta `auth.users` + `auth.identities` + `profiles` + `organization_members` vía SQL local (no usar este patrón en producción remota).

El usuario manual `demo.abogado@example.com` (si lo creaste a mano) **desaparece** tras `db:reset`; usa las cuentas de la tabla.

## Rutas protegidas (F2-04)

| Ruta         | Acceso                                     |
| ------------ | ------------------------------------------ |
| `/dashboard` | Requiere sesión (proxy + server component) |
| `/login`     | Público; si hay sesión → `/dashboard`      |

Implementación:

1. `src/proxy.ts` → `updateSession` en `src/lib/supabase/middleware.ts` comprueba `getUser()` y redirige.
2. `src/app/dashboard/page.tsx` vuelve a comprobar sesión (defensa en profundidad).
3. No es autorización por rol (eso es Fase 3 / RLS).

Probar:

```bash
# Sin sesión (ventana privada):
open http://localhost:3001/dashboard
# → debe ir a /login?next=/dashboard

# Con sesión:
# login → /dashboard visible; header muestra enlace Dashboard
```

## Crear un usuario extra (opcional, hasta ampliar seed)

Además del seed F2-05, puedes crear usuarios solo vía Admin (local) o Studio.  
Usa **correo ficticio** y una **contraseña aleatoria**.

### Opción A — desde el prompt (recomendado)

En WSL, dentro del repo, con Supabase en marcha:

```bash
cd ~/proyectos/LegalCaseMini
npm run supabase:status   # comprueba que está running
```

1. Genera una contraseña aleatoria y **guárdala** en tu gestor (no la commits ni la pegues en issues/PRs):

```bash
DEMO_PASSWORD="$(openssl rand -base64 24 | tr -d '/+=' | head -c 24)"
echo "Guarda esta contraseña ahora: ${DEMO_PASSWORD}"
```

2. Crea el usuario (email ficticio, confirmado; signup público sigue desactivado).  
   **Sin `jq`** — usa Python (incluido en WSL):

```bash
eval "$(npx supabase status -o env)"

# Reutiliza DEMO_PASSWORD de la misma shell (paso 1), o asígnala antes:
# DEMO_PASSWORD='tu-clave-aleatoria-guardada'

python3 -c 'import json,os; print(json.dumps({"email":"demo.abogado@example.com","password":os.environ["DEMO_PASSWORD"],"email_confirm":True,"user_metadata":{"full_name":"Demo Abogado"}}))' \
| curl -sS -X POST "${API_URL}/auth/v1/admin/users" \
  -H "apikey: ${SERVICE_ROLE_KEY}" \
  -H "Authorization: Bearer ${SERVICE_ROLE_KEY}" \
  -H "Content-Type: application/json" \
  -d @-
```

Debes ver un JSON con `"id"` y `"email"`. Si sale `bad_json`, `DEMO_PASSWORD` no está definida en esa shell.

3. Login en http://localhost:3001/login:

- correo: `demo.abogado@example.com`
- contraseña: la que imprimió el paso 1 (la de tu gestor)

Opcional — fila en `profiles` (mismo UUID que el `"id"` del JSON):

```bash
USER_ID="<pega-aqui-el-id-del-json>"

docker exec -i supabase_db_LegalCaseMini psql -U postgres -c \
  "insert into public.profiles (id, full_name) values ('${USER_ID}', 'Demo Abogado')
   on conflict (id) do nothing;"
```

### Borrar un usuario demo local

```bash
eval "$(npx supabase status -o env)"
USER_ID="<uuid-del-usuario>"

curl -sS -X DELETE "${API_URL}/auth/v1/admin/users/${USER_ID}" \
  -H "apikey: ${SERVICE_ROLE_KEY}" \
  -H "Authorization: Bearer ${SERVICE_ROLE_KEY}"

docker exec -i supabase_db_LegalCaseMini psql -U postgres -c \
  "delete from public.profiles where id = '${USER_ID}';"
```

### Opción B — Studio

Studio: [http://127.0.0.1:54323](http://127.0.0.1:54323) → Authentication → Users → Add user.  
Genera la contraseña con `openssl rand...` (arriba); no uses contraseñas de ejemplo de documentación pública.

Tras cambiar `config.toml` (p. ej. `enable_signup`):

```bash
npx supabase stop
npx supabase start
```

## Código relevante

```text
src/lib/supabase/     client, server, middleware helper, env
src/proxy.ts           refresco de sesión + protección `/dashboard`
src/app/dashboard/     área autenticada (stub F2-04)
src/app/login/         UI login
src/app/forgot-password/
src/app/auth/          actions, callback, update-password
supabase/config.toml   enable_signup = false (global); email provider on
```

## Fuera de alcance aquí

- Políticas RLS / roles (Fase 3).
- OAuth social.
- Release `v0.2.0` (orden humana).
