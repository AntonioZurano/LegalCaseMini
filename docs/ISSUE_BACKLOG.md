# Backlog inicial — LegalCase Mini

> **Estado:** propuesto en documentación.  
> **Creación en GitHub:** solo con **OK humano por fase**. No crear F1–F7 en masa.

## Política de control humano

1. Al iniciar una fase, revisar este lote con el responsable técnico.
2. Ajustar títulos, dependencias y prioridades si hace falta.
3. Crear labels/milestones si aún no existen.
4. Crear **solo** las issues de esa fase.
5. Cada issue → una rama desde `development` → PR → revisión humana → merge.

Comandos de ejemplo (no ejecutar sin aprobación): ver sección [Comandos preparados](#comandos-preparados).

## Etiquetas propuestas

```text
phase-1 phase-2 phase-3 phase-4 phase-5 phase-6 phase-7
feature bug security database frontend backend testing
documentation accessibility priority-high blocked ready
```

## Milestones propuestos

```text
Phase 1 — Foundation
Phase 2 — Supabase and Auth
Phase 3 — Security and RLS
Phase 4 — Domain MVP
Phase 5 — UX and Accessibility
Phase 6 — Quality
Phase 7 — Release
```

## Orden de ejecución

Las issues dentro de cada fase están en orden de dependencia recomendado.

---

# Milestone: Phase 1 — Foundation

**Labels comunes:** `phase-1`, `priority-high` (según issue).  
**OK humano requerido antes de crear en GitHub.**

## F1-01 — Initialize repository and branch strategy

### Objetivo

Confirmar y documentar la estrategia de ramas (`main`, `development`) y convenciones de trabajo en el repo ya inicializado.

### Contexto

La planificación crea la base Git; esta issue cierra la formalización para desarrollo de código.

### Alcance

- Verificar protecciones de rama (recomendadas).
- Documentar convenciones en README/GIT_WORKFLOW.
- Asegurar que `development` es la base de trabajo.

### Fuera de alcance

- Next.js app completa; CI compleja; features.

### Dependencias

- PR de planificación mergeada (o coordinada).

### Riesgos

- Trabajo accidental en `main`.

### Seguridad

- Sin secretos en rama/default.

### Criterios de aceptación

- [ ] `main` y `development` existen y están documentadas.
- [ ] Norma: sin commits directos de producto en `main`/`development`.
- [ ] Convención de nombres de rama publicada.

### Pruebas previstas

- [ ] Verificación manual de ramas remotas.

### Documentación

- [ ] `GIT_WORKFLOW.md` / README actualizados si cambia algo.

**Labels:** `phase-1`, `documentation`, `chore`, `ready`

---

## F1-02 — Configure Next.js and strict TypeScript

### Objetivo

Inicializar Next.js App Router con TypeScript estricto.

### Contexto

Base de la aplicación demostrativa.

### Alcance

- `create-next-app` (o equivalente) con App Router.
- `strict` en tsconfig.
- Estructura de carpetas inicial acordada.

### Fuera de alcance

- Auth, Supabase, UI de negocio.

### Dependencias

- F1-01.

### Riesgos

- Opciones por defecto demasiado permisivas.

### Seguridad

- No incluir secretos en el scaffold.

### Criterios de aceptación

- [ ] App arranca en local.
- [ ] TypeScript strict activo.
- [ ] Build de producción local OK.

### Pruebas previstas

- [ ] `tsc` / build sin errores.

### Documentación

- [ ] Scripts en README.

**Labels:** `phase-1`, `feature`, `frontend`, `priority-high`

---

## F1-03 — Configure Tailwind and shadcn/ui

### Objetivo

Preparar Tailwind CSS y shadcn/ui.

### Contexto

Sistema de UI del MVP.

### Alcance

- Tailwind configurado.
- shadcn/ui inicializado; al menos un componente de prueba.

### Fuera de alcance

- Diseño final del dashboard.

### Dependencias

- F1-02.

### Riesgos

- Inconsistencia de temas/tokens.

### Seguridad

- N/A relevante.

### Criterios de aceptación

- [ ] Tailwind aplica estilos.
- [ ] shadcn usable desde la estructura del proyecto.

### Pruebas previstas

- [ ] Smoke visual.

### Documentación

- [ ] Nota de cómo añadir componentes shadcn.

**Labels:** `phase-1`, `feature`, `frontend`

---

## F1-04 — Add linting formatting and validation scripts

### Objetivo

ESLint, Prettier y scripts npm de validación.

### Contexto

Calidad homogénea en PRs.

### Alcance

- ESLint + Prettier.
- Scripts: `lint`, `format`, `typecheck` (nombres finales a definir).

### Fuera de alcance

- CI (F1-06).

### Dependencias

- F1-02.

### Riesgos

- Conflictos de reglas ESLint/Prettier.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Scripts documentados y ejecutables.
- [ ] Formato reproducible.

### Pruebas previstas

- [ ] Ejecución local de scripts en CI futura.

### Documentación

- [ ] README scripts.

**Labels:** `phase-1`, `chore`, `frontend`

---

## F1-05 — Add GitHub issue and pull request templates

### Objetivo

Asegurar plantillas de issue/PR alineadas con DoR/DoD.

### Contexto

Pueden existir desde planificación; esta issue verifica/completa.

### Alcance

- Revisar `.github/ISSUE_TEMPLATE/*` y `pull_request_template.md`.
- Ajustar si falta checklist de seguridad/RLS.

### Fuera de alcance

- Workflows CI.

### Dependencias

- Ninguna dura (puede ir en paralelo tras F1-01).

### Riesgos

- Plantillas ignoradas por el equipo.

### Seguridad

- Checklist de secretos/RLS en PR.

### Criterios de aceptación

- [ ] Plantillas usables al crear issue/PR.
- [ ] Checklist incluye seguridad y pruebas.

### Pruebas previstas

- [ ] Crear issue/PR de prueba (o validación manual UI GitHub).

### Documentación

- [ ] Referencia en GIT_WORKFLOW.

**Labels:** `phase-1`, `documentation`

---

## F1-06 — Configure continuous integration

### Objetivo

GitHub Actions: lint y typecheck en PRs a `development`.

### Contexto

Validación automática antes de merge.

### Alcance

- Workflow CI básico.
- Bloqueo documental: no merge si falla CI.

### Fuera de alcance

- E2E Playwright (Fase 6); deploy automático a producción.

### Dependencias

- F1-04.

### Riesgos

- CI flaky; tiempos excesivos.

### Seguridad

- No imprimir secretos; permisos mínimos del workflow.

### Criterios de aceptación

- [ ] Workflow corre en PR.
- [ ] Falla si lint/typecheck fallan.

### Pruebas previstas

- [ ] PR de prueba que demuestre verde/rojo.

### Documentación

- [ ] DEPLOYMENT/TEST o README CI.

**Labels:** `phase-1`, `testing`, `priority-high`

---

## F1-07 — Create initial application shell

### Objetivo

Página inicial temporal / layout shell sin dominio.

### Contexto

Landing o shell que indique estado de demo/planificación→desarrollo.

### Alcance

- Ruta inicial clara.
- Mensaje de datos ficticios / no es software jurídico.
- Accesibilidad básica (landmarks, foco).

### Fuera de alcance

- Dashboard real.

### Dependencias

- F1-03.

### Riesgos

- Presentar features inexistentes.

### Seguridad

- Copy honest sobre estado del proyecto.

### Criterios de aceptación

- [ ] Página carga.
- [ ] No afirma funcionalidades no implementadas.
- [ ] Advertencia de datos ficticios visible.

### Pruebas previstas

- [ ] Smoke visual; chequeo a11y básico.

### Documentación

- [ ] Captura opcional en PR.

**Labels:** `phase-1`, `feature`, `frontend`, `accessibility`

---

## F1-08 — Document local development setup

### Objetivo

Documentar cómo clonar, instalar y arrancar.

### Contexto

Onboarding público.

### Alcance

- Prerequisites, comandos, troubleshooting mínimo.
- Separar implementado vs pendiente (Supabase aún no).

### Fuera de alcance

- Setup Supabase (Fase 2).

### Dependencias

- F1-02 … F1-07 en lo esencial.

### Riesgos

- Docs desactualizadas.

### Seguridad

- Solo `.env.example`.

### Criterios de aceptación

- [ ] Un colaborador nuevo puede seguir el README.
- [ ] Diferencia claro lo pendiente.

### Pruebas previstas

- [ ] Revisión humana del procedimiento.

### Documentación

- [ ] README + enlace a docs.

**Labels:** `phase-1`, `documentation`

---

# Milestone: Phase 2 — Supabase and Auth

**OK humano requerido antes de crear estas issues en GitHub.**

## F2-01 — Initialize local Supabase environment

### Objetivo

Supabase CLI y entorno local reproducible.

### Contexto

Base de datos y Auth locales.

### Alcance

- Init Supabase; config local; documentar comandos start/stop.

### Fuera de alcance

- Esquema de negocio completo.

### Dependencias

- Fase 1 done.

### Riesgos

- Docker/WSL frágil.

### Seguridad

- No commitear keys reales.

### Criterios de aceptación

- [ ] `supabase start` (o equivalente) documentado y funcional.
- [ ] `.env.example` actualizado.

### Pruebas previstas

- [ ] Arranque local verificado.

### Documentación

- [ ] Setup Supabase local.

**Labels:** `phase-2`, `database`, `backend`, `priority-high`

---

## F2-02 — Create profiles organizations and memberships

### Objetivo

Migraciones para `profiles`, `organizations`, `organization_members`.

### Contexto

Multiempresa base.

### Alcance

- Tablas, FKs, constraints, timestamps tz, UUID.
- Migración reversible o estrategia de rollback documentada.

### Fuera de alcance

- clients/cases; RLS completa (Fase 3).

### Dependencias

- F2-01.

### Riesgos

- Cardinalidades incorrectas.

### Seguridad

- Preparar columnas para RLS; no exponer service role.

### Criterios de aceptación

- [ ] Migración aplica desde cero.
- [ ] Relaciones documentadas en DATA_MODEL.

### Pruebas previstas

- [ ] Migración up en limpio.

### Documentación

- [ ] DATA_MODEL + ADR si cambia decisión.

**Labels:** `phase-2`, `database`, `feature`

---

## F2-03 — Configure authentication flow

### Objetivo

Login, logout y recuperación de contraseña; sin registro público.

### Contexto

Decisión: invite-only / seed.

### Alcance

- UI Auth mínima; integración Supabase Auth; deshabilitar signup público.

### Fuera de alcance

- OAuth social (salvo decisión futura vía ADR).

### Dependencias

- F2-02.

### Riesgos

- Signup abierto por defecto.

### Seguridad

- Cookies/sesión seguras; sin service_role en cliente.

### Criterios de aceptación

- [ ] Login/logout OK.
- [ ] Recuperación documentada/funcional.
- [ ] Registro público no disponible.

### Pruebas previstas

- [ ] Flujo manual; test básico si aplica.

### Documentación

- [ ] Auth setup.

**Labels:** `phase-2`, `feature`, `security`, `frontend`, `backend`

---

## F2-04 — Protect dashboard routes

### Objetivo

Proteger rutas de aplicación autenticada.

### Contexto

Middleware o patrón oficial Next.js + Supabase.

### Alcance

- Redirect a login; sesión requerida.

### Fuera de alcance

- Autorización fina por rol (Fase 3).

### Dependencias

- F2-03.

### Riesgos

- Rutas filtradas solo en cliente.

### Seguridad

- Protección server-side.

### Criterios de aceptación

- [ ] Sin sesión no se accede al dashboard.
- [ ] Con sesión se accede.

### Pruebas previstas

- [ ] Casos con/sin cookie de sesión.

### Documentación

- [ ] ARCHITECTURE rutas protegidas.

**Labels:** `phase-2`, `security`, `frontend`, `backend`

---

## F2-05 — Create fictional development seed

### Objetivo

Seed con ≥2 organizaciones y usuarios ficticios.

### Contexto

Base para pruebas RLS y demos.

### Alcance

- Datos 100% ficticios; documentar credenciales de demo **no productivas**.

### Fuera de alcance

- Datos de dominio completos (pueden ampliarse en F4).

### Dependencias

- F2-02, F2-03.

### Riesgos

- Usar datos reales por error.

### Seguridad

- Solo ficticios; no emails personales reales.

### Criterios de aceptación

- [ ] Seed reproducible.
- [ ] Dos orgs presentes.
- [ ] Documentado.

### Pruebas previstas

- [ ] Reset + seed.

### Documentación

- [ ] Cómo reseedar.

**Labels:** `phase-2`, `database`, `testing`

---

## F2-06 — Document Auth and environment setup

### Objetivo

Documentar Auth, env vars y invite-only.

### Contexto

Cierre documental Fase 2.

### Alcance

- Variables; flujos; limitaciones.

### Fuera de alcance

- RLS docs completas (F3-07).

### Dependencias

- F2-01…F2-05.

### Riesgos

- Docs que afirman RLS ya hecha.

### Seguridad

- Separar anon vs service_role.

### Criterios de aceptación

- [x] Docs revisadas; lo no hecho marcado.

### Pruebas previstas

- [x] Revisión humana.

### Documentación

- [x] README + SECURITY parcial.

**Labels:** `phase-2`, `documentation`

---

# Milestone: Phase 3 — Security and RLS

**OK humano concedido.** Issues en GitHub:

| ID    | Issue | Título                                        |
| ----- | ----: | --------------------------------------------- |
| F3-01 |   #35 | Define authorization model                    |
| F3-02 |   #36 | Enable RLS on tenant-owned tables             |
| F3-03 |   #37 | Implement membership helper functions         |
| F3-04 |   #38 | Add SELECT and INSERT policies                |
| F3-05 |   #39 | Add UPDATE and DELETE policies                |
| F3-06 |   #40 | Test cross-organization isolation             |
| F3-07 |   #41 | Document security model and threat boundaries |

**Gate a Fase 4:** F3-06.

## F3-01 — Define authorization model

### Objetivo

Cerrar modelo de roles y matriz de permisos (incluir pendientes de Assistant).

### Contexto

Roles: admin, lawyer, assistant.

### Alcance

- Matriz final documentada; ADR si hay cambios.

### Fuera de alcance

- Implementación SQL completa (siguientes issues).

### Dependencias

- Fase 2.

### Riesgos

- Ambigüedad de permisos Assistant.

### Seguridad

- Decisión explícita; nada silencioso.

### Criterios de aceptación

- [ ] Matriz sin “pendiente” no justificado o pendientes listados con dueño.
- [ ] SECURITY_MODEL actualizado.

### Pruebas previstas

- [ ] Revisión humana de matriz.

### Documentación

- [ ] SECURITY_MODEL + decisión.

**Labels:** `phase-3`, `security`, `documentation`, `priority-high`

---

## F3-02 — Enable RLS on tenant-owned tables

### Objetivo

Habilitar RLS en tablas multiempresa existentes.

### Contexto

Sin políticas útiles = denegación por defecto (verificar comportamiento).

### Alcance

- `ENABLE ROW LEVEL SECURITY`; migración.

### Fuera de alcance

- Políticas finales detalladas (F3-04/05).

### Dependencias

- F3-01, F2-02.

### Riesgos

- App rota hasta políticas; coordinar.

### Seguridad

- RLS on = obligatorio.

### Criterios de aceptación

- [ ] RLS enabled en tablas tenant.
- [ ] Documentado.

### Pruebas previstas

- [ ] Migración + verificación catálogo.

### Documentación

- [ ] SECURITY_MODEL.

**Labels:** `phase-3`, `security`, `database`

---

## F3-03 — Implement membership helper functions

### Objetivo

Funciones SQL auxiliares seguras (p. ej. `is_member_of`, rol actual).

### Contexto

Evitar duplicar lógica frágil en cada política.

### Alcance

- Funciones `SECURITY DEFINER` solo si necesarias y endurecidas; preferir patrones seguros documentados.

### Fuera de alcance

- UI de gestión de usuarios completa.

### Dependencias

- F3-02.

### Riesgos

- Privilege escalation vía definer mal hecho.

### Seguridad

- Revisar search_path y grants.

### Criterios de aceptación

- [ ] Helpers testeables.
- [ ] Documentados.

### Pruebas previstas

- [ ] Tests SQL/integración.

### Documentación

- [ ] SECURITY_MODEL.

**Labels:** `phase-3`, `security`, `database`, `priority-high`

---

## F3-04 — Add SELECT and INSERT policies

### Objetivo

Políticas de lectura e inserción por organización/rol.

### Contexto

Primera mitad de políticas.

### Alcance

- USING / WITH CHECK correctos.

### Fuera de alcance

- UPDATE/DELETE (F3-05).

### Dependencias

- F3-03.

### Riesgos

- INSERT en org ajena.

### Seguridad

- WITH CHECK obligatorio en INSERT.

### Criterios de aceptación

- [ ] SELECT/INSERT alineados a matriz.
- [ ] Docs de cada política.

### Pruebas previstas

- [ ] Casos positivos/negativos.

### Documentación

- [ ] Políticas documentadas.

**Labels:** `phase-3`, `security`, `database`

---

## F3-05 — Add UPDATE and DELETE policies

### Objetivo

Políticas de actualización y borrado.

### Contexto

Cierre de DML.

### Alcance

- UPDATE/DELETE por rol; soft-delete si se decide.

### Fuera de alcance

- Cascadas de dominio F4.

### Dependencias

- F3-04.

### Riesgos

- DELETE cross-tenant.

### Seguridad

- USING + WITH CHECK en UPDATE.

### Criterios de aceptación

- [ ] Matriz cubierta para UPDATE/DELETE.
- [ ] Docs.

### Pruebas previstas

- [ ] Negativos cross-org.

### Documentación

- [ ] SECURITY_MODEL.

**Labels:** `phase-3`, `security`, `database`

---

## F3-06 — Test cross-organization isolation

### Objetivo

Demostrar con pruebas que org A no accede a org B.

### Contexto

**Gate de Fase 4.**

### Alcance

- Suite integración RLS; dos orgs del seed.

### Fuera de alcance

- E2E UI completo.

### Dependencias

- F3-04, F3-05, F2-05.

### Riesgos

- Tests que usan service_role y dan falso verde.

### Seguridad

- Tests como usuario autenticado de cada org.

### Criterios de aceptación

- [ ] Fallan intentos cross-org.
- [ ] Pasan accesos legítimos.
- [ ] Gate documentado como superado.

### Pruebas previstas

- [ ] Suite automatizada en CI si es viable.

### Documentación

- [ ] Evidencia en PR + TEST_STRATEGY.

**Labels:** `phase-3`, `security`, `testing`, `priority-high`

---

## F3-07 — Document security model and threat boundaries

### Objetivo

Documentar amenazas, límites del MVP y claves.

### Contexto

Cierre Fase 3.

### Alcance

- Threat model breve; lo implementado vs limitaciones.

### Fuera de alcance

- Certificaciones.

### Dependencias

- F3-06.

### Riesgos

- Overclaim de seguridad.

### Seguridad

- Honestidad documental.

### Criterios de aceptación

- [ ] SECURITY_MODEL refleja realidad verificada.
- [ ] Límites explícitos.

### Pruebas previstas

- [ ] Revisión humana.

### Documentación

- [ ] SECURITY_MODEL + ADR si aplica.

**Labels:** `phase-3`, `documentation`, `security`

---

# Milestone: Phase 4 — Domain MVP

**OK humano requerido. Solo tras gate F3-06.**

## F4-01 — Create clients database schema

### Objetivo

Migración `clients` con RLS preparada/activada.

### Alcance

Campos mínimos ficticios; FK a organization; activo/inactivo.

### Fuera de alcance

UI; documentos adjuntos.

### Dependencias

- Gate Fase 3.

### Riesgos

- PII real en seeds.

### Seguridad

- RLS desde migración.

### Criterios de aceptación

- [ ] Migración + RLS on.
- [ ] DATA_MODEL actualizado.

### Pruebas previstas

- [ ] Migración limpia.

### Documentación

- [ ] DATA_MODEL.

**Labels:** `phase-4`, `database`, `feature`

---

## F4-02 — Implement clients list and search

### Objetivo

Listado y búsqueda de clientes de la org del usuario.

### Alcance

UI listado + search; estados vacío/carga/error.

### Fuera de alcance

Export CSV; IA.

### Dependencias

- F4-01.

### Riesgos

- Fuga cross-tenant vía query incorrecta.

### Seguridad

- Solo cliente Supabase con RLS.

### Criterios de aceptación

- [ ] Solo clientes de la org.
- [ ] Búsqueda básica funciona.

### Pruebas previstas

- [ ] Componente/integración mínima.

### Documentación

- [ ] Rutas en ARCHITECTURE.

**Labels:** `phase-4`, `frontend`, `feature`

---

## F4-03 — Implement client create and edit forms

### Objetivo

Alta y edición validados (Zod + RHF cuando estén).

### Alcance

Create/edit; validación; mensajes accesibles.

### Fuera de alcance

Merge de duplicados avanzado.

### Dependencias

- F4-02.

### Riesgos

- Validación solo UI.

### Seguridad

- Validar server/actions + RLS.

### Criterios de aceptación

- [ ] Create/edit OK.
- [ ] Errores de validación claros.

### Pruebas previstas

- [ ] Unit validation; form test.

### Documentación

- [ ] Campos documentados.

**Labels:** `phase-4`, `frontend`, `feature`

---

## F4-04 — Create cases database schema

### Objetivo

Migración `cases`; referencia única por organización.

### Alcance

Estado, prioridad, responsable, cliente FK; unique (org, reference).

### Fuera de alcance

UI.

### Dependencias

- F4-01 (cliente FK).

### Riesgos

- Unique global incorrecto.

### Seguridad

- RLS.

### Criterios de aceptación

- [ ] Unique por org.
- [ ] RLS on.

### Pruebas previstas

- [ ] Constraint test.

### Documentación

- [ ] DATA_MODEL.

**Labels:** `phase-4`, `database`, `feature`

---

## F4-05 — Implement cases list filters and pagination

### Objetivo

Listado con filtros y paginación.

### Alcance

Filtros estado/prioridad; paginación.

### Fuera de alcance

Kanban avanzado.

### Dependencias

- F4-04.

### Riesgos

- Performance sin índices.

### Seguridad

- RLS.

### Criterios de aceptación

- [ ] Filtros/paginación OK dentro de org.

### Pruebas previstas

- [ ] Smoke + test filtro.

### Documentación

- [ ] Notas UI.

**Labels:** `phase-4`, `frontend`, `feature`

---

## F4-06 — Implement case create and edit forms

### Objetivo

Alta/edición de expedientes.

### Alcance

Formularios validados; asignación cliente/responsable.

### Fuera de alcance

Plantillas jurídicas.

### Dependencias

- F4-05, F4-03.

### Riesgos

- Asignar cliente de otra org.

### Seguridad

- WITH CHECK + validación.

### Criterios de aceptación

- [ ] Create/edit OK solo dentro de org.

### Pruebas previstas

- [ ] Validation + negativo cross-org si aplica.

### Documentación

- [ ] Campos.

**Labels:** `phase-4`, `frontend`, `feature`

---

## F4-07 — Implement case detail page

### Objetivo

Detalle de expediente.

### Alcance

Cabecera + enlaces a actuaciones/vencimientos (pueden ser placeholders hasta F4-08/09).

### Fuera de alcance

Timeline avanzado.

### Dependencias

- F4-06.

### Riesgos

- IDOR si se confía en UUID sin RLS.

### Seguridad

- RLS demuestra denegación.

### Criterios de aceptación

- [ ] Detalle visible solo si pertenece a org.
- [ ] 404/forbidden coherente.

### Pruebas previstas

- [ ] Acceso negado cross-org.

### Documentación

- [ ] Rutas.

**Labels:** `phase-4`, `frontend`, `feature`, `security`

---

## F4-08 — Add case activities

### Objetivo

Esquema + UI actuaciones cronológicas.

### Alcance

Alta, listado, tipo, notas, creador.

### Fuera de alcance

Adjuntos.

### Dependencias

- F4-07.

### Riesgos

- Actividad huérfana.

### Seguridad

- RLS vía case/org.

### Criterios de aceptación

- [ ] CRUD mínimo de actuaciones en contexto de case.
- [ ] Orden cronológico.

### Pruebas previstas

- [ ] Integración básica.

### Documentación

- [ ] DATA_MODEL.

**Labels:** `phase-4`, `feature`, `database`, `frontend`

---

## F4-09 — Add case deadlines

### Objetivo

Vencimientos: alta, edición, completar, cancelar, responsable, orden fecha.

### Alcance

Tabla + UI en case.

### Fuera de alcance

Calendario externo; notificaciones email.

### Dependencias

- F4-07.

### Riesgos

- Timezone incorrecto.

### Seguridad

- RLS.

### Criterios de aceptación

- [ ] Estados completar/cancelar.
- [ ] Orden por fecha.

### Pruebas previstas

- [ ] Unit + UI smoke.

### Documentación

- [ ] DATA_MODEL.

**Labels:** `phase-4`, `feature`, `database`, `frontend`

---

## F4-10 — Verify domain RLS policies

### Objetivo

Verificar RLS de clients/cases/activities/deadlines.

### Alcance

Suite aislamiento dominio; regresiones.

### Fuera de alcance

E2E completo (Fase 6).

### Dependencias

- F4-01…F4-09.

### Riesgos

- Políticas olvidadas en tablas nuevas.

### Seguridad

- Gate de calidad de dominio.

### Criterios de aceptación

- [ ] Cross-org denegado en todas las tablas de dominio.
- [ ] Evidencia en CI/PR.

### Pruebas previstas

- [ ] Integration suite.

### Documentación

- [ ] SECURITY_MODEL actualizado.

**Labels:** `phase-4`, `security`, `testing`, `priority-high`

---

# Milestone: Phase 5 — UX and Accessibility

**OK humano requerido.**

## F5-01 — Create responsive application layout

### Objetivo

Layout responsive con navegación principal.

### Alcance

Nav, shell, breakpoints.

### Fuera de alcance

Marketing site.

### Dependencias

- Fase 4 básica.

### Riesgos

- Nav inaccesible en móvil.

### Seguridad

- No filtrar por ocultar links solamente.

### Criterios de aceptación

- [ ] Usable en móvil/desktop.
- [ ] Landmarks correctos.

### Pruebas previstas

- [ ] Revisión manual responsive.

### Documentación

- [ ] Capturas PR.

**Labels:** `phase-5`, `frontend`, `accessibility`, `feature`

---

## F5-02 — Implement dashboard summary

### Objetivo

Dashboard mínimo: abiertos, alta prioridad, vencimientos próximos, actividad reciente, por estado.

### Alcance

Widgets/resúmenes con datos ficticios reales del tenant.

### Fuera de alcance

BI avanzado.

### Dependencias

- F5-01, datos F4.

### Riesgos

- Queries costosas.

### Seguridad

- Agregaciones bajo RLS.

### Criterios de aceptación

- [ ] Cinco bloques mínimos visibles con datos de la org.

### Pruebas previstas

- [ ] Smoke; test de query isolation si aplica.

### Documentación

- [ ] Descripción dashboard.

**Labels:** `phase-5`, `frontend`, `feature`

---

## F5-03 — Add loading empty and error states

### Objetivo

Estados de carga, vacío y error coherentes.

### Alcance

Patrones reutilizables.

### Fuera de alcance

Design system completo externo.

### Dependencias

- F5-01.

### Riesgos

- Errores que filtran internals.

### Seguridad

- Mensajes seguros.

### Criterios de aceptación

- [ ] Listados clave tienen los tres estados.

### Pruebas previstas

- [ ] Component tests.

### Documentación

- [ ] Guía breve UI states.

**Labels:** `phase-5`, `frontend`, `feature`

---

## F5-04 — Improve form accessibility

### Objetivo

Labels, errores asociados, foco, contraste en formularios.

### Alcance

Forms de clientes/cases/auth.

### Fuera de alcance

i18n completa.

### Dependencias

- Forms F2/F4.

### Riesgos

- Errores no anunciados a SR.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Inputs con label.
- [ ] Errores vinculados (`aria-describedby` o equivalente).

### Pruebas previstas

- [ ] Checklist a11y; RTL queries por label.

### Documentación

- [ ] Notas a11y.

**Labels:** `phase-5`, `accessibility`, `frontend`

---

## F5-05 — Add responsive tables and mobile views

### Objetivo

Tablas usables en móvil (card/list alternativa).

### Alcance

Clients/cases tables.

### Fuera de alcance

Virtualización extrema.

### Dependencias

- F5-01, listados F4.

### Riesgos

- Pérdida de acciones en móvil.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Flujos principales usables en viewport estrecho.

### Pruebas previstas

- [ ] Revisión manual.

### Documentación

- [ ] Capturas.

**Labels:** `phase-5`, `frontend`, `accessibility`

---

## F5-06 — Perform keyboard and focus review

### Objetivo

Navegación por teclado y foco visible.

### Alcance

Flujos principales.

### Fuera de alcance

Auditoría WCAG formal certificada.

### Dependencias

- F5-01…F5-05.

### Riesgos

- Modales atrapan foco mal.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Checklist teclado documentado y pasado o con issues abiertas.

### Pruebas previstas

- [ ] Pasada manual documentada.

### Documentación

- [ ] Resultado en PR/docs.

**Labels:** `phase-5`, `accessibility`, `testing`

---

## F5-07 — Run accessibility audit

### Objetivo

Auditoría a11y básica (herramienta + manual).

### Alcance

Páginas clave; registrar hallazgos.

### Fuera de alcance

Certificación legal.

### Dependencias

- F5-06.

### Riesgos

- Ignorar críticos.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Informe de hallazgos.
- [ ] Críticos resueltos o aceptados por humano.

### Pruebas previstas

- [ ] axe o equivalente + manual.

### Documentación

- [ ] Informe en docs o issue.

**Labels:** `phase-5`, `accessibility`, `testing`

---

# Milestone: Phase 6 — Quality

**OK humano requerido.**

## F6-01 — Configure Vitest and Testing Library

### Objetivo

Harness unit/component.

### Alcance

Vitest + RTL + scripts CI.

### Fuera de alcance

E2E.

### Dependencias

- Fase 1 tooling.

### Riesgos

- Config lenta.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] `npm test` (o equiv.) ejecuta.

### Pruebas previstas

- [ ] Smoke test de ejemplo.

### Documentación

- [ ] TEST_STRATEGY.

**Labels:** `phase-6`, `testing`

---

## F6-02 — Add domain validation tests

### Objetivo

Tests unitarios de schemas Zod/dominio.

### Alcance

Validaciones clientes/cases/deadlines.

### Fuera de alcance

UI.

### Dependencias

- F6-01, forms F4.

### Riesgos

- Tests triviales.

### Seguridad

- Casos límite maliciosos de input.

### Criterios de aceptación

- [ ] Casos válidos/inválidos cubiertos para schemas clave.

### Pruebas previstas

- [ ] Suite unit.

### Documentación

- [ ] N/A mínima.

**Labels:** `phase-6`, `testing`

---

## F6-03 — Add form component tests

### Objetivo

RTL en formularios clave.

### Alcance

Create client/case forms.

### Fuera de alcance

E2E.

### Dependencias

- F6-01.

### Riesgos

- Overmocking.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Submit y errores testeados.

### Pruebas previstas

- [ ] RTL.

### Documentación

- [ ] N/A.

**Labels:** `phase-6`, `testing`, `frontend`

---

## F6-04 — Add RLS integration tests

### Objetivo

Integración Auth+RLS en CI o script local documentado.

### Alcance

Policies core + dominio.

### Fuera de alcance

E2E browser.

### Dependencias

- F3-06, F4-10.

### Riesgos

- Dependencia de service_role en tests mal usada.

### Seguridad

- Patrón de test seguro documentado.

### Criterios de aceptación

- [ ] Suite estable documentada.

### Pruebas previstas

- [ ] Integration.

### Documentación

- [ ] Cómo ejecutar.

**Labels:** `phase-6`, `testing`, `security`, `priority-high`

---

## F6-05 — Add tenant isolation regression tests

### Objetivo

Regresiones permanentes de aislamiento.

### Alcance

Casos que deben romper el build si alguien debilita RLS.

### Fuera de alcance

Perf testing.

### Dependencias

- F6-04.

### Riesgos

- Falso sentido de seguridad.

### Seguridad

- Crítico.

### Criterios de aceptación

- [ ] Regresiones en CI o gate documentado.

### Pruebas previstas

- [ ] Negativos cross-org.

### Documentación

- [ ] TEST_STRATEGY.

**Labels:** `phase-6`, `testing`, `security`, `priority-high`

---

## F6-06 — Configure Playwright

### Objetivo

Harness E2E.

### Alcance

Playwright + config + script.

### Fuera de alcance

Suite completa.

### Dependencias

- App ejecutable.

### Riesgos

- Flakes en CI.

### Seguridad

- Credenciales demo solo en secrets CI.

### Criterios de aceptación

- [ ] Playwright corre localmente.

### Pruebas previstas

- [ ] Spec vacío o smoke.

### Documentación

- [ ] Cómo correr E2E.

**Labels:** `phase-6`, `testing`

---

## F6-07 — Add primary end-to-end flow

### Objetivo

E2E del flujo principal documentado en el plan.

### Alcance

login → cliente → expediente → actuación → vencimiento → completar → logout.

### Fuera de alcance

Todos los edge cases.

### Dependencias

- F6-06, dominio F4.

### Riesgos

- Flaky selectors.

### Seguridad

- Datos ficticios.

### Criterios de aceptación

- [ ] Flujo verde de forma reproducible.

### Pruebas previstas

- [ ] Playwright spec.

### Documentación

- [ ] Evidencia en PR.

**Labels:** `phase-6`, `testing`, `priority-high`

---

## F6-08 — Add security and dependency checks

### Objetivo

Auditoría dependencias y secretos.

### Alcance

`npm audit` (o equiv.), secret scanning documental/CI.

### Fuera de alcance

Pentest externo.

### Dependencias

- CI F1-06.

### Riesgos

- Alert fatigue.

### Seguridad

- Alto.

### Criterios de aceptación

- [ ] Check documentado; críticos conocidos listados.

### Pruebas previstas

- [ ] Pipeline o script.

### Documentación

- [ ] Resultado y excepciones.

**Labels:** `phase-6`, `security`, `testing`

---

## F6-09 — Create release candidate checklist

### Objetivo

Checklist RC antes de Fase 7.

### Alcance

Lista verificable (tests, docs, seguridad, a11y).

### Fuera de alcance

Publicar release.

### Dependencias

- F6-01…F6-08.

### Riesgos

- Checklist decorativo.

### Seguridad

- Incluir RLS y secretos.

### Criterios de aceptación

- [ ] Checklist en docs.
- [ ] Firma/OK humano para pasar a F7.

### Pruebas previstas

- [ ] Revisión humana.

### Documentación

- [ ] Checklist file o sección ROADMAP.

**Labels:** `phase-6`, `documentation`, `testing`

---

# Milestone: Phase 7 — Release

**OK humano requerido en cada issue sensible (deploy, tag, 1.0.0).**

## F7-01 — Prepare Supabase demo environment

### Objetivo

Proyecto Supabase de demostración con seed ficticio.

### Alcance

Env demo; migraciones; seed.

### Fuera de alcance

Multi-region HA.

### Dependencias

- Fase 6 RC.

### Riesgos

- Secretos en docs.

### Seguridad

- Solo keys públicas en cliente; service en secrets.

### Criterios de aceptación

- [ ] Demo DB seedable.
- [ ] Vars documentadas sin valores secretos.

### Pruebas previstas

- [ ] Smoke Auth demo.

### Documentación

- [ ] DEPLOYMENT_STRATEGY.

**Labels:** `phase-7`, `database`, `security`

---

## F7-02 — Deploy application preview to Vercel

### Objetivo

Preview/demo en Vercel.

### Alcance

Proyecto Vercel vinculado; preview PRs opcional; demo env.

### Fuera de alcance

Dominio custom obligatorio.

### Dependencias

- F7-01.

### Riesgos

- Env mal configuradas.

### Seguridad

- Env vars en Vercel secrets.

### Criterios de aceptación

- [ ] URL demo accesible.
- [ ] Sin secretos en frontend bundle indebidos.

### Pruebas previstas

- [ ] Smoke URL.

### Documentación

- [ ] URL en README (cuando exista).

**Labels:** `phase-7`, `feature`, `priority-high`

---

## F7-03 — Complete project README

### Objetivo

README final honesto y profesional.

### Alcance

Setup, demo, stack, seguridad, límites.

### Fuera de alcance

Marketing engañoso.

### Dependencias

- F7-02 parcialmente.

### Riesgos

- Overclaim.

### Seguridad

- Advertencias claras.

### Criterios de aceptación

- [ ] Separación implementado vs no.
- [ ] Enlaces docs OK.

### Pruebas previstas

- [ ] Revisión humana.

### Documentación

- [ ] README.

**Labels:** `phase-7`, `documentation`

---

## F7-04 — Add architecture and data model diagrams

### Objetivo

Diagramas arquitectura y ER.

### Alcance

Mermaid o imágenes generadas versionadas.

### Fuera de alcance

Animaciones.

### Dependencias

- Modelo estable.

### Riesgos

- Diagramas desactualizados.

### Seguridad

- N/A.

### Criterios de aceptación

- [ ] Diagramas en docs.
- [ ] Coherentes con migraciones.

### Pruebas previstas

- [ ] Render Mermaid.

### Documentación

- [ ] ARCHITECTURE + DATA_MODEL.

**Labels:** `phase-7`, `documentation`

---

## F7-05 — Document RLS policies and SQL examples

### Objetivo

Documentar políticas y SQL destacado.

### Alcance

Ejemplos de aislamiento; cómo probar.

### Fuera de alcance

Exponer vulnerabilidades explotables sin contexto educativo cuidadoso.

### Dependencias

- F3/F4 RLS.

### Riesgos

- Docs != realidad.

### Seguridad

- Alinear con migraciones.

### Criterios de aceptación

- [ ] Cada política clave documentada.
- [ ] Ejemplo cross-org.

### Pruebas previstas

- [ ] Revisión vs SQL.

### Documentación

- [ ] SECURITY_MODEL.

**Labels:** `phase-7`, `documentation`, `security`

---

## F7-06 — Add screenshots and demo walkthrough

### Objetivo

Capturas y walkthrough de demo.

### Alcance

Flujo principal ilustrado; datos ficticios visibles.

### Fuera de alcance

Vídeo obligatorio.

### Dependencias

- F7-02.

### Riesgos

- Capturas con datos sensibles (evitar).

### Seguridad

- Solo ficticios.

### Criterios de aceptación

- [ ] Capturas en repo/docs.
- [ ] Walkthrough paso a paso.

### Pruebas previstas

- [ ] Revisión humana.

### Documentación

- [ ] docs/demo o README.

**Labels:** `phase-7`, `documentation`

---

## F7-07 — Run final security accessibility and performance audit

### Objetivo

Auditoría final pre-release.

### Alcance

Seguridad, a11y, performance básica.

### Fuera de alcance

Pentest externo pagado.

### Dependencias

- Demo desplegada.

### Riesgos

- Ignorar hallazgos.

### Seguridad

- Crítico.

### Criterios de aceptación

- [ ] Informe.
- [ ] Bloqueantes resueltos o waiver humano.

### Pruebas previstas

- [ ] Checklists.

### Documentación

- [ ] Informe.

**Labels:** `phase-7`, `security`, `accessibility`, `testing`, `priority-high`

---

## F7-08 — Prepare release candidate

### Objetivo

PR release hacia `main` candidata.

### Alcance

Branch `release/x.y.z` o PR development→main; notes.

### Fuera de alcance

Tag final.

### Dependencias

- F7-07.

### Riesgos

- Merge prematuro.

### Seguridad

- Checklist RC firmado.

### Criterios de aceptación

- [ ] PR a `main` abierta.
- [ ] Sin merge automático agente.

### Pruebas previstas

- [ ] CI verde.

### Documentación

- [ ] Release notes draft.

**Labels:** `phase-7`, `documentation`, `priority-high`

---

## F7-09 — Validate production deployment

### Objetivo

Validar versión desplegada desde `main` (tras merge humano).

### Alcance

Smoke Auth+flujo; RLS spot-check.

### Fuera de alcance

Tag.

### Dependencias

- Merge RC humano.

### Riesgos

- Validar preview en vez de prod.

### Seguridad

- Spot-check aislamiento.

### Criterios de aceptación

- [ ] Checklist validación firmado por humano.

### Pruebas previstas

- [ ] Smoke prod.

### Documentación

- [ ] Evidencia.

**Labels:** `phase-7`, `testing`, `security`, `priority-high`

---

## F7-10 — Publish version 1.0.0

### Objetivo

Tag `v1.0.0` y GitHub Release tras validación.

### Alcance

Tag + release notes + changelog.

### Fuera de alcance

Post-MVP features.

### Dependencias

- F7-09 OK humano.

### Riesgos

- Tag con bugs críticos conocidos.

### Seguridad

- No publicar secrets en release assets.

### Criterios de aceptación

- [ ] Tag en `main`.
- [ ] Release pública.
- [ ] Autorización humana explícita registrada.

### Pruebas previstas

- [ ] Verificación tag/release.

### Documentación

- [ ] CHANGELOG.

**Labels:** `phase-7`, `documentation`, `priority-high`

---

## Comandos preparados

> **No ejecutar el bloque completo sin OK humano.** Crear labels/milestones una vez; issues **por fase**.

### Labels

```bash
# Ejemplo — revisar antes de ejecutar
for l in phase-1 phase-2 phase-3 phase-4 phase-5 phase-6 phase-7 \
  feature bug security database frontend backend testing \
  documentation accessibility priority-high blocked ready; do
  gh label create "$l" --force
done
```

### Milestones

```bash
gh api repos/{owner}/{repo}/milestones -f title='Phase 1 — Foundation'
gh api repos/{owner}/{repo}/milestones -f title='Phase 2 — Supabase and Auth'
gh api repos/{owner}/{repo}/milestones -f title='Phase 3 — Security and RLS'
gh api repos/{owner}/{repo}/milestones -f title='Phase 4 — Domain MVP'
gh api repos/{owner}/{repo}/milestones -f title='Phase 5 — UX and Accessibility'
gh api repos/{owner}/{repo}/milestones -f title='Phase 6 — Quality'
gh api repos/{owner}/{repo}/milestones -f title='Phase 7 — Release'
```

### Issues de una fase (plantilla)

```bash
# Tras OK humano para Phase N — crear de una en una o por script revisado
gh issue create --title "F1-01 — Initialize repository and branch strategy" \
  --label "phase-1,documentation,chore,ready" \
  --milestone "Phase 1 — Foundation" \
  --body-file path/to/body.md
```

### Conteos

| Fase      | Issues |
| --------- | ------ |
| 1         | 8      |
| 2         | 6      |
| 3         | 7      |
| 4         | 10     |
| 5         | 7      |
| 6         | 9      |
| 7         | 10     |
| **Total** | **57** |

Más 1 issue de planificación (esta entrega).
