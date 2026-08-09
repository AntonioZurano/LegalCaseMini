# Autenticación — LegalCase Mini

> **Estado (F2-03):** login, logout y recuperación de contraseña implementados en local.  
> **Registro público:** deshabilitado (invite-only / seed).  
> **Rutas protegidas de dashboard:** F2-04.  
> **RLS / roles:** Fase 3.

## Modelo

| Capacidad            | Comportamiento                                               |
| -------------------- | ------------------------------------------------------------ |
| Login                | Email + contraseña (`/login`)                                |
| Logout               | Server action desde el header                                |
| Recuperación         | `/forgot-password` → Mailpit local → `/auth/update-password` |
| Signup público       | **No** (`enable_signup = false` en `supabase/config.toml`)   |
| Creación de usuarios | Seed (F2-05) o Studio / Admin API (solo local/demo)          |

Solo se usa la clave **anon** en cliente y servidor Next.js. Nunca `service_role` en el browser.

## Variables de entorno

Ver [`.env.example`](../.env.example).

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

## Crear un usuario de prueba (hasta F2-05)

Con signup deshabilitado, crea el usuario en **Studio** ([http://127.0.0.1:54323](http://127.0.0.1:54323) → Authentication → Users → Add user) con email/contraseña **ficticios**.

Opcional: inserta la fila correspondiente en `public.profiles` (mismo `id` que `auth.users`) para F2-02+. El login Auth no exige profile todavía.

Tras cambiar `config.toml` (p. ej. `enable_signup`):

```bash
npx supabase stop
npx supabase start
```

## Código relevante

```text
src/lib/supabase/     client, server, middleware helper, env
src/proxy.ts           refresco de sesión (cookies; Next.js 16 proxy)
src/app/login/         UI login
src/app/forgot-password/
src/app/auth/          actions, callback, update-password
supabase/config.toml   enable_signup = false
```

## Fuera de alcance aquí

- Protección de `/dashboard` (F2-04).
- Seed multi-org (F2-05).
- Políticas RLS (Fase 3).
- OAuth social.
