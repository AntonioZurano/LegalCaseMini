# Plan de proyecto — LegalCase Mini

> **Estado del documento:** planificación vigente.  
> **Fase 1:** completada; `v0.1.0` en `main`.  
> **Fase 2:** completada (F2-01…F2-06); release `0.2.0` → `main` (tag `v0.2.0` tras validación humana).  
> **Fase 3:** issues creadas en GitHub (#35–#41); RLS/políticas **no** implementadas.  
> **Dominio:** no iniciado (gate F3-06).  
> Norma de agentes: [`../AGENTS.md`](../AGENTS.md).

Este plan divide la entrega en **siete fases** incrementales, verificables y trazables en GitHub.

## Principios

- Incremental, verificable y públicamente trazable.
- Flujo: `issue → rama → commits → PR → revisión → merge`.
- Issues de cada fase: creación en GitHub **solo tras OK humano** del lote de esa fase.
- Decisiones técnicas consultables en [`decisions/`](decisions/).
- No presentar lo planificado como implementado.

## Vista de fases

```mermaid
flowchart LR
  F1[Fase1 Foundation]
  F2[Fase2 Supabase Auth]
  F3[Fase3 RLS]
  F4[Fase4 Dominio]
  F5[Fase5 UX]
  F6[Fase6 Calidad]
  F7[Fase7 Release]
  F1 --> F2 --> F3 --> F4 --> F5 --> F6 --> F7
```

**Gate crítico:** Fase 3 → Fase 4 solo si las pruebas demuestran aislamiento cross-organización.

---

## Fase 1 — Base técnica y repositorio

### Estado

**Completada.** Issues F1-01 … F1-08. Tag `v0.1.0` en `main`.

### Objetivo

Crear una base moderna, reproducible y preparada para trabajo colaborativo público.

### Alcance

- Inicializar Next.js con App Router.
- TypeScript estricto, Tailwind, ESLint, Prettier, shadcn/ui.
- Estructura de carpetas.
- Confirmar ramas `main` / `development`.
- GitHub Actions (lint, typecheck; tests cuando existan).
- Plantillas de issues y PR (si aún no están).
- `.env.example`, `.gitignore`.
- Página inicial temporal / application shell.
- Preparar Vercel sin producción definitiva.
- Comprobaciones de accesibilidad básicas.
- Primera PR pública de código de base (además de la PR de planificación).

### Fuera de alcance

- Supabase, Auth, esquema de negocio, RLS, dominio, despliegue productivo definitivo.

### Entregables

- Proyecto ejecutable localmente.
- Scripts de desarrollo y validación.
- CI básica.
- Documentación de setup local.
- Estructura preparada para Fase 2.

### Issues propuestas

`F1-01` … `F1-08` (ver [`ISSUE_BACKLOG.md`](ISSUE_BACKLOG.md)).

### Dependencias

- Repositorio GitHub público.
- Planificación mergeada en `development`.

### Riesgos

- Configuración inconsistente de tooling.
- Secretos accidentales en el repo.
- CI frágil sin scripts claros.

### Criterios de aceptación

- [ ] `npm run dev` (o equivalente) arranca la app.
- [ ] TypeScript estricto activo.
- [ ] Lint y format configurados y documentados.
- [ ] CI ejecuta al menos lint/typecheck en PR.
- [ ] `.env.example` sin secretos reales.
- [ ] Documentación de setup local actualizada.
- [ ] Cambios llegan por PR a `development`.

### Pruebas

- Build local correcto.
- Lint/typecheck en CI.
- Smoke visual de la página inicial.

### Impacto en seguridad

- `.gitignore` y ausencia de secretos.
- Variables solo vía `.env.example` documentado.

### Documentación requerida

- README (setup).
- Actualizar ARCHITECTURE si cambia estructura de carpetas.

### Condición para pasar a Fase 2

Base ejecutable, CI verde en PR de foundation, docs de setup revisadas, merge en `development`.

### Workflows a crear en Fase 1

Documentados aquí; YAML funcional en issue `F1-06`:

- `ci.yml`: install, lint, typecheck (y test cuando existan).
- Opcional posterior: `preview` vinculado a Vercel.

---

## Fase 2 — Supabase, PostgreSQL y autenticación

### Estado

**Completada** (issues F2-01 … F2-06, #21–#26).  
Versión de paquete / changelog `0.2.0` en este release a `main`.  
Tag GitHub `v0.2.0`: **solo tras smoke humano** (agentes no crean el tag sin orden).

### Objetivo

Crear la infraestructura de datos y autenticación reproducible.

### Alcance

- Supabase CLI y entorno local.
- Migraciones: `profiles`, `organizations`, `organization_members`.
- Supabase Auth: login, logout, recuperación de contraseña.
- Rutas protegidas del dashboard.
- Seed ficticio.
- Documentar variables de entorno.
- **Sin registro público** (invite-only / seed) — decisión de arranque; ver seguridad y ADR.

### Fuera de alcance

- Tablas de clientes/expedientes (Fase 4).
- Políticas RLS completas de dominio (Fase 3, pueden solaparse en membership).
- UI completa de negocio.

### Entregables

- Auth funcional en local.
- Esquema reproducible vía migraciones.
- Seed ficticio.
- Rutas protegidas.

### Issues propuestas

`F2-01` … `F2-06`.

### Dependencias

- Fase 1 completada.

### Riesgos

- Desalineación local vs remoto Supabase.
- Filtrado de claves en cliente.
- Registro accidentalmente abierto.

### Criterios de aceptación

- [x] Migraciones aplican desde cero.
- [x] Login/logout/recuperación funcionan con usuarios seed.
- [x] Rutas de dashboard exigen sesión.
- [x] No hay registro público habilitado (o está explícitamente deshabilitado y documentado).
- [x] `.env.example` actualizado.

### Pruebas

- Flujo Auth manual y/o automatizado básico.
- Seed reproducible.

### Impacto en seguridad

- Solo anon key en cliente; nunca `service_role` en browser.
- Sesión y cookies según patrón oficial Supabase + Next.js.

### Documentación requerida

- Setup Supabase local.
- Variables de entorno.
- Decisión invite-only.

### Condición para pasar a Fase 3

Auth y esquema de membresía estables; seed con al menos dos organizaciones ficticias disponible o planificado para pruebas RLS.

---

## Fase 3 — Seguridad, autorización y RLS

### Estado

**Issues en GitHub (lote OK humano):** F3-01…F3-07 → [#35](https://github.com/AntonioZurano/LegalCaseMini/issues/35)–[#41](https://github.com/AntonioZurano/LegalCaseMini/issues/41).  
Milestone: _Phase 3 — Security and RLS_.  
Implementación y políticas RLS: **pendientes** (no afirmar como hechas).

### Objetivo

Garantizar el aislamiento de datos entre despachos.

### Alcance

- RLS en tablas tenant-owned.
- Roles: `admin`, `lawyer`, `assistant`.
- Funciones auxiliares de membresía seguras.
- Políticas SELECT/INSERT/UPDATE/DELETE.
- Pruebas con dos organizaciones.
- Documentar amenazas y límites.
- Revisar claves públicas/privadas.

### Fuera de alcance

- CRUD completo de clientes/expedientes (Fase 4), salvo tablas mínimas de prueba si se acuerda.

### Entregables

- Políticas documentadas.
- Suite de pruebas de aislamiento.
- Modelo de autorización documentado (matriz de permisos cerrada donde aún haya pendientes).

### Issues

| ID    | GitHub | Título                                        |
| ----- | -----: | --------------------------------------------- |
| F3-01 |    #35 | Define authorization model                    |
| F3-02 |    #36 | Enable RLS on tenant-owned tables             |
| F3-03 |    #37 | Implement membership helper functions         |
| F3-04 |    #38 | Add SELECT and INSERT policies                |
| F3-05 |    #39 | Add UPDATE and DELETE policies                |
| F3-06 |    #40 | Test cross-organization isolation (gate)      |
| F3-07 |    #41 | Document security model and threat boundaries |

### Dependencias

- Fase 2.

### Riesgos

- Políticas incompletas (`USING` vs `WITH CHECK`).
- Bypass vía `service_role`.
- Falsa sensación de seguridad por UI.

### Criterios de aceptación

- [ ] RLS habilitado en tablas expuestas multiempresa.
- [ ] Usuario org A no lee/escribe datos org B (probado).
- [ ] Roles documentados; pendientes de Assistant resueltos o explícitos.
- [ ] Sin `service_role` en cliente.

### Pruebas

- Integración RLS positivas y negativas.
- Dos organizaciones ficticias.

### Impacto en seguridad

- Máximo de esta fase: aislamiento es el entregable principal.

### Documentación requerida

- [`SECURITY_MODEL.md`](SECURITY_MODEL.md) actualizado a “implementado” solo lo verificado.
- Documentar cada política.

### Condición para pasar a Fase 4 (GATE)

**Obligatorio:** pruebas que demuestren aislamiento cross-organización. Sin esto, no se inicia dominio.

---

## Fase 4 — Dominio de negocio

### Objetivo

Implementar las funcionalidades principales del MVP.

### Alcance

**Clientes:** listado, alta, edición, consulta, búsqueda, activo/inactivo.  
**Expedientes:** listado, alta, edición, consulta, referencia única por despacho, estado, prioridad, responsable, cliente.  
**Actuaciones:** alta, listado cronológico, tipo, notas, creador.  
**Vencimientos:** alta, edición, completar, cancelar, responsable, orden por fecha.

### Fuera de alcance

- Documentos, IA, facturación, LexNET, WhatsApp, datos reales, funcionalidades jurídicas avanzadas.

### Entregables

- Módulos CRUD anteriores con validación y RLS de dominio verificada.

### Issues propuestas

`F4-01` … `F4-10`.

### Dependencias

- Gate Fase 3 superado.

### Riesgos

- Filtrado solo en UI.
- Referencias duplicadas entre orgs mal modeladas.
- Alcance creeping.

### Criterios de aceptación

- [ ] Flujos CRUD operativos por módulo.
- [ ] Referencia de expediente única por organización.
- [ ] RLS de dominio verificada (`F4-10`).
- [ ] Solo datos ficticios.

### Pruebas

- Validaciones, componentes de formulario, RLS de dominio.

### Impacto en seguridad

- Nuevas tablas siempre con RLS desde la migración.

### Documentación requerida

- DATA_MODEL actualizado.
- Migraciones documentadas.

### Condición para pasar a Fase 5

MVP de dominio usable y aislado; `F4-10` cerrada.

---

## Fase 5 — Experiencia de usuario y accesibilidad

### Objetivo

Interfaz clara, accesible, responsive y profesional.

### Alcance

- Layout, dashboard (abiertos, alta prioridad, vencimientos próximos, actividad reciente, por estado).
- Estados vacíos, skeletons, carga, errores, confirmaciones.
- Responsive, formularios accesibles, teclado, foco, contraste.
- Tablas, filtros, paginación, badges.

### Fuera de alcance

- Rediseño de marca definitivo no acordado; features de dominio nuevas.

### Entregables

- Shell UX coherente + dashboard mínimo + mejoras a11y auditables.

### Issues propuestas

`F5-01` … `F5-07`.

### Dependencias

- Fase 4 (datos reales de UI).

### Riesgos

- Accesibilidad cosmética sin teclado/foco.
- Dashboard con consultas ineficientes.

### Criterios de aceptación

- [ ] Dashboard muestra métricas mínimas acordadas.
- [ ] Responsive usable en móvil.
- [ ] Revisión de teclado/foco documentada.
- [ ] Auditoría a11y básica sin bloqueantes críticos abiertos sin plan.

### Pruebas

- Componentes de estados; checklist a11y; capturas en PR visuales.

### Impacto en seguridad

- No filtrar datos en cliente sin RLS; errores sin filtrar secretos.

### Documentación requerida

- Capturas / notas de UX en docs o PR.

### Condición para pasar a Fase 6

UX mínima aceptable y hallazgos a11y críticos resueltos o aceptados por humano.

---

## Fase 6 — Calidad, pruebas y seguridad operacional

### Objetivo

Evidencias técnicas verificables de calidad.

### Alcance

- Vitest, Testing Library, Playwright.
- Validaciones, componentes, integración RLS, E2E principal.
- Análisis de dependencias, secretos, build, logs seguros, regresiones.
- Checklist release candidate.

### Flujo E2E mínimo

```text
login → crear cliente → crear expediente → actuación → vencimiento
  → completar vencimiento → logout
```

### Fuera de alcance

- Release `1.0.0` (Fase 7).

### Entregables

- Suites verdes en CI; E2E del flujo principal; checklist RC.

### Issues propuestas

`F6-01` … `F6-09`.

### Dependencias

- Fases 3–5.

### Riesgos

- E2E flaky; falsa cobertura; secretos en logs de CI.

### Criterios de aceptación

- [ ] Unit + integration + E2E mínimo verdes.
- [ ] Regresiones de aislamiento presentes.
- [ ] Checklist RC documentado.

### Pruebas

- Todo el alcance de esta fase.

### Impacto en seguridad

- Checks de dependencias y secretos.

### Documentación requerida

- TEST_STRATEGY actualizado a lo implementado.

### Condición para pasar a Fase 7

Calidad verificable; RC checklist listo; humano autoriza candidata.

---

## Fase 7 — Presentación, despliegue y release

### Objetivo

Convertir el proyecto en evidencia profesional pública.

### Alcance

- Vercel + Supabase demo + seed ficticio.
- README final, diagramas, RLS examples, capturas, walkthrough.
- Auditoría final, RC, validación producción, `1.0.0`.

### Fuera de alcance

- Features post-MVP.

### Entregables

- Demo pública estable; release `1.0.0` tras validación humana.

### Issues propuestas

`F7-01` … `F7-10`.

### Dependencias

- Fase 6.

### Riesgos

- Publicar secretos; datos no ficticios; tag prematuro.

### Criterios de aceptación

- [ ] Demo desplegada y validada manualmente.
- [ ] Docs y diagramas coherentes con lo implementado.
- [ ] Release `1.0.0` solo tras OK humano post-validación.

### Pruebas

- Smoke producción; checklist seguridad/a11y/performance.

### Impacto en seguridad

- Revisión final de claves, RLS y headers.

### Documentación requerida

- README final, changelog, release notes.

### Condición de cierre del MVP

Tag `v1.0.0` en `main` tras validación de la versión desplegada. **Agentes no publican el release sin autorización explícita.**

---

## Control humano por fase (issues)

Para cada fase:

1. El agente (o el responsable) propone el lote de issues desde [`ISSUE_BACKLOG.md`](ISSUE_BACKLOG.md).
2. El humano revisa títulos, dependencias y prioridades.
3. Solo entonces se crean en GitHub (labels + milestone de esa fase).
4. Cada issue → una rama desde `development` → PR.

No crear en masa F1–F7 sin este control.
