# ADR-0002: Uso de Supabase y PostgreSQL

## Estado

Aceptado

## Contexto

El proyecto debe demostrar PostgreSQL real, autenticación gestionada y capacidad multiempresa, con coste operativo bajo para una demo pública.

## Opciones consideradas

1. Supabase (PostgreSQL + Auth + client libraries)
2. PostgreSQL self-hosted + Auth.js / solución Auth propia
3. Firebase / otros BaaS no SQL

## Decisión

Usar **Supabase** sobre **PostgreSQL** para base de datos, Auth y acceso desde Next.js.

## Consecuencias positivas

- PostgreSQL estándar y migraciones reproducibles.
- Auth integrada.
- RLS nativo en la base de datos.
- Entorno local vía CLI.

## Consecuencias negativas

- Acoplamiento al ecosistema Supabase.
- Límites del plan free en demo.

## Riesgos

- Uso incorrecto de `service_role`.
- Divergencia local vs remoto si no se versionan migraciones.

## Revisión futura

Si se necesita independencia total del vendor, evaluar Postgres + Auth desacoplado (nuevo ADR).
