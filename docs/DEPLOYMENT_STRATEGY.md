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
- **CI implementado:** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) ejecuta `validate` + `build` en PRs a `development`/`main` y en push a `development`.
- No mergear si CI falla. Detalle: [`.github/workflows/README.md`](../.github/workflows/README.md).

## Fase 7

- Demo pública, seed ficticio, validación, `v1.0.0` con OK humano.

## Referencias

- [`GIT_WORKFLOW.md`](GIT_WORKFLOW.md)
- [`ROADMAP.md`](ROADMAP.md)
