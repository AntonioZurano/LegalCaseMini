# Flujo Git — LegalCase Mini

## Flujo obligatorio

```text
issue → rama → commits → pull request → revisión → merge
```

Flujo completo de entrega:

```text
issue
  ↓
rama creada desde development
  ↓
commits pequeños y descriptivos
  ↓
pull request pública hacia development
  ↓
validaciones automáticas y revisión humana
  ↓
merge en development
  ↓
pruebas integradas
  ↓
pull request de release hacia main
  ↓
validación de la versión desplegada
  ↓
merge en main
  ↓
tag y release estable
```

## Ramas

### `main`

Versiones estables, probadas, documentadas, desplegables.

**Prohibido:** desarrollar o commitear directamente; merge sin PR; usar como rama de pruebas; tags antes de validar; releases con errores críticos conocidos.

### `development`

Integración de desarrollos. Todo parte de aquí.

**Prohibido:** implementar features directamente; los cambios llegan por PR desde ramas de trabajo.

### Ramas de trabajo

```text
feature/<descripcion>
fix/<descripcion>
test/<descripcion>
docs/<descripcion>
refactor/<descripcion>
chore/<descripcion>
security/<descripcion>
release/<version>
```

Cada rama: una issue; desde `development`; alcance limitado; sin secretos; eliminada tras merge.

## Pull requests

- Trabajo → `development` (**squash merge**).
- Release → `main` (merge controlado con trazabilidad).
- Públicas, pequeñas, una issue, con pruebas y capturas si hay UI.
- Usar la plantilla [`.github/pull_request_template.md`](../.github/pull_request_template.md).

No merge automático si fallan tests/lint/types, hay conflictos, faltan migraciones, RLS sin verificar, secretos en diff, docs desactualizadas o AC incumplidos.

## Issues

Plantillas en [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/):

| Plantilla           | Uso                        |
| ------------------- | -------------------------- |
| `feature.yml`       | Funcionalidad (campos DoR) |
| `bug.yml`           | Defecto + regresión        |
| `security.yml`      | Seguridad / RLS / secretos |
| `documentation.yml` | Docs / ADR                 |

`config.yml` desactiva issues en blanco y enlaza a plan/`AGENTS.md`.

Cada issue debe cumplir Definition of Ready (`AGENTS.md`) antes de empezar trabajo.

## Commits

Conventional Commits: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `security`.

## Control humano

- **Issues por fase:** el agente propone; el humano aprueba la creación del lote de esa fase.
- **Merge, tags, releases, deploy producción:** solo con autorización humana.
- Agentes narran pasos (rama, commits, PR) para entorno controlado.
- Decisiones técnicas consultables en [`decisions/`](decisions/).

## Estado verificado del repositorio (F1-01)

Ramas remotas confirmadas:

| Rama          | Rol                                   |
| ------------- | ------------------------------------- |
| `main`        | Estable / releases                    |
| `development` | Integración (base de todo el trabajo) |

Norma operativa:

- No hay commits de producto directamente en `main` ni en `development`.
- Toda issue de trabajo abre una rama desde `development` y una PR hacia `development`.
- Solo PRs de release van a `main`.

## Protecciones de rama recomendadas

Objetivo: impedir pushes directos y forzar PR.

| Rama          | Regla recomendada                                                 |
| ------------- | ----------------------------------------------------------------- |
| `main`        | Require a pull request before merging; no force push; no deletion |
| `development` | Require a pull request before merging; no force push; no deletion |

Notas:

- CI (F1-06): job `Lint, typecheck and format` en [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).
- Required status checks del ruleset: añadir tras la primera ejecución exitosa del workflow (nombre del job arriba).
- Si la cuenta o el plan no permiten cierta API de protection, las normas de este documento y de [`AGENTS.md`](../AGENTS.md) siguen siendo **obligatorias** por proceso.
- El estado aplicado en GitHub debe anotarse aquí cuando se configure o cambie.

### Estado de aplicación (actualizar en la misma PR)

- [x] Protección aplicada en `main` vía GitHub
- [x] Protección aplicada en `development` vía GitHub
- [ ] Si no aplica: motivo documentado abajo

**Aplicado (F1-01):** Repository Ruleset [`Protect main and development`](https://github.com/AntonioZurano/LegalCaseMini/rules/20391958) — exige pull request; bloquea force-push y borrado de `main` y `development`.

**CI (F1-06):** workflow activo; required status checks en el ruleset pendientes de la primera ejecución verde (anotar aquí cuando se configuren).

## ADR relacionado

[`decisions/0004-use-development-as-integration-branch.md`](decisions/0004-use-development-as-integration-branch.md)
