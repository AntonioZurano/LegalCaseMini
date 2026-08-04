# Roadmap de versiones — LegalCase Mini

> **Estado:** propuesta. **No crear tags ni releases** hasta validar cada hito en `main`.

Versionado: [Semantic Versioning](https://semver.org/).

| Versión  | Alcance previsto                            | Fase        | Notas                                                                           |
| -------- | ------------------------------------------- | ----------- | ------------------------------------------------------------------------------- |
| `v0.1.0` | Base técnica (Next.js, tooling, CI, shell)  | 1           | Contenido listo en `development`; tag solo tras PR a `main` ordenada y validada |
| `v0.2.0` | Supabase, PostgreSQL y autenticación        | 2           | Pendiente                                                                       |
| `v0.3.0` | Seguridad y RLS (aislamiento multiempresa)  | 3           | Pendiente                                                                       |
| `v0.4.0` | Clientes y expedientes                      | 4 (parcial) | Pendiente                                                                       |
| `v0.5.0` | Actuaciones y vencimientos                  | 4 (parcial) | Pendiente                                                                       |
| `v0.6.0` | Dashboard y UX / accesibilidad              | 5           | Pendiente                                                                       |
| `v0.9.0` | Release candidate (calidad, E2E, auditoría) | 6–7         | Pendiente                                                                       |
| `v1.0.0` | MVP estable desplegado y validado           | 7           | Pendiente                                                                       |

## Reglas

- Tag solo después de validar la versión en el entorno de demostración o producción.
- `main` es la única fuente de releases.
- No subir versión por una issue incompleta.
- Changelog y release notes en cada release estable.
- Rollback documentado en [`DEPLOYMENT_STRATEGY.md`](DEPLOYMENT_STRATEGY.md).

## Consulta

Plan detallado: [`PROJECT_PLAN.md`](PROJECT_PLAN.md).  
Decisiones: [`decisions/`](decisions/).
