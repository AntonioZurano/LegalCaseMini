# ADR-0001: Uso de Next.js App Router

## Estado

Aceptado

## Contexto

LegalCase Mini necesita una base web moderna, TypeScript-first, con buen soporte de despliegue en Vercel y separación clara entre renderizado en servidor y cliente para Auth y datos.

## Opciones consideradas

1. Next.js App Router
2. Next.js Pages Router
3. SPA pura (Vite + React Router)

## Decisión

Usar **Next.js con App Router** como framework de la aplicación.

## Consecuencias positivas

- Alineación con el stack objetivo del portfolio.
- Server Components y rutas server-friendly para sesión Supabase.
- Despliegue natural en Vercel.
- Ecosistema maduro (ESLint, TypeScript, tooling).

## Consecuencias negativas

- Curva de aprendizaje App Router / caching.
- Algunas librerías aún orientadas a cliente.

## Riesgos

- Mezclar indebidamente client/server y filtrar secretos.
- Complejidad prematura de patrones avanzados.

## Revisión futura

Reevaluar si el modelo de datos o Auth exige un BFF separado; documentar en nuevo ADR.
