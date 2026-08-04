# Estrategia de despliegue — LegalCase Mini

> **Estado:** planificada. **No hay producción definitiva en esta fase de documentación.**

## Entornos

| Entorno         | Propósito         | Notas                                   |
| --------------- | ----------------- | --------------------------------------- |
| Local           | Desarrollo        | Next.js + Supabase local                |
| Preview         | Revisión de PR    | Vercel preview (cuando se configure)    |
| Production demo | Evidencia pública | Vercel + Supabase demo; datos ficticios |

## Flujo previsto

```text
rama de trabajo
  ↓
PR a development
  ↓
CI
  ↓
preview opcional
  ↓
merge development
  ↓
release candidate
  ↓
PR a main
  ↓
despliegue estable
  ↓
validación humana
  ↓
tag
```

## Reglas

- No desplegar a producción desde ramas de trabajo.
- No publicar `service_role` ni secretos en el cliente.
- Tag solo tras validar la versión desplegada.
- Rollback: redeploy de tag anterior + nota en release; migraciones con estrategia de reversión documentada por cambio.

## Fase 1 (preparación)

- Crear proyecto Vercel vinculado al repo **sin** tratarlo como demo final hasta Fase 7.
- Workflows CI en `.github/workflows/` (lint/typecheck).

## Fase 7

- Demo pública, seed ficticio, validación, `v1.0.0` con OK humano.

## Referencias

- [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md)
- [`ROADMAP.md`](ROADMAP.md)
