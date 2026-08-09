# Modelo de seguridad — LegalCase Mini

> **Estado:** diseño planificado + implementación parcial documentada abajo.  
> Marcar como implementado solo lo verificado con pruebas.

## Objetivos

- Aislamiento de datos entre organizaciones (despachos).
- Autenticación fiable vía Supabase Auth.
- Autorización por roles + RLS.
- Sin datos reales; privacidad desde el diseño.
- Defensa en profundidad (no solo UI).

## Pilares

| Pilar                        | Enfoque previsto                                                 |
| ---------------------------- | ---------------------------------------------------------------- |
| Aislamiento por organización | Cada fila tenant lleva `organization_id`; RLS filtra             |
| Auth                         | Supabase Auth; **sin registro público** (invite-only / seed)     |
| RLS                          | Habilitado en tablas base F2-02; **políticas pendientes Fase 3** |
| Roles                        | `admin`, `lawyer`, `assistant` en `organization_members`         |
| Validación                   | Zod / validación server-side además de UI                        |
| Secretos                     | `.env` local no versionado; `.env.example` sin valores secretos  |
| Claves                       | `anon` en cliente; `service_role` nunca en browser               |
| Rutas protegidas             | Middleware / server checks de sesión                             |
| Datos ficticios              | Seeds y demos                                                    |
| Pruebas negativas            | Cross-org denial obligatorio (Fase 3 gate)                       |

## Estado de implementación (parcial)

| Capacidad                                     | Estado                                      |
| --------------------------------------------- | ------------------------------------------- |
| Tablas `profiles` / `organizations` / members | Implementado (migración F2-02)              |
| RLS enabled en esas tablas                    | Implementado (sin políticas = deny default) |
| Políticas SELECT/INSERT/UPDATE/DELETE         | Pendiente Fase 3                            |
| Auth login / invite-only                      | Implementado F2-03 (signup público off)     |
| Protección rutas dashboard                    | Pendiente F2-04                             |
| Pruebas cross-org                             | Pendiente Fase 3 (gate)                     |

## Matriz de permisos inicial

| Acción                | Admin | Lawyer |                        Assistant |
| --------------------- | ----: | -----: | -------------------------------: |
| Consultar clientes    |    Sí |     Sí |                               Sí |
| Crear clientes        |    Sí |     Sí |                    **Pendiente** |
| Editar clientes       |    Sí |     Sí |                    **Pendiente** |
| Crear expedientes     |    Sí |     Sí |                               No |
| Editar expedientes    |    Sí |     Sí | Limitado (**detalle pendiente**) |
| Gestionar usuarios    |    Sí |     No |                               No |
| Consultar actuaciones |    Sí |     Sí |                               Sí |
| Crear actuaciones     |    Sí |     Sí |                               Sí |

Los permisos **Pendiente** se cerrarán en la issue `F3-01` con decisión explícita y ADR si aplica. No inventar en silencio.

## Amenazas consideradas (MVP)

- Acceso cross-tenant por IDOR / olvido de filtro.
- Uso accidental de `service_role` en cliente.
- Signup público no deseado.
- Filtrado de secretos en logs, PRs o README.
- Confiar solo en ocultar botones.

## Limitaciones del MVP

- No es un sistema de cumplimiento normativo certificado.
- No incluye auditoría forense completa.
- No incluye MFA obligatoria (evaluación futura).
- Alcance de roles limitado a tres roles.

## Gate

No iniciar Fase 4 sin pruebas que demuestren aislamiento entre dos organizaciones ficticias.

## Referencias

- ADR RLS: [`decisions/0003-use-rls-for-tenant-isolation.md`](decisions/0003-use-rls-for-tenant-isolation.md)
- Plan: [`PROJECT_PLAN.md`](PROJECT_PLAN.md)
