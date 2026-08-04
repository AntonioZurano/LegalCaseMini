# GitHub Actions workflows

> **Estado:** CI básico **implementado** (`ci.yml`, F1-06).

## Activos

| Workflow           | Propósito                                                                         | Triggers                                        |
| ------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------- |
| [`ci.yml`](ci.yml) | `npm ci` → `npm run validate` (lint + typecheck + format:check) → `npm run build` | PR a `development`/`main`; push a `development` |

Runtime: **Node.js 22** (`actions/setup-node`).

## Norma de merge

No fusionar una PR si el job **Lint, typecheck and format** falla.

Permisos del workflow: solo `contents: read`. No imprime secretos.

## Próximos

| Workflow           | Propósito                        | Issue  |
| ------------------ | -------------------------------- | ------ |
| (opcional) preview | Coordinación con Vercel previews | Fase 7 |
| tests / e2e        | Cuando existan suites            | Fase 6 |

## Required status checks

Tras la primera ejecución exitosa en GitHub, conviene añadir el check del job CI al ruleset de `main`/`development` (F1-01). Nombre del job: `Lint, typecheck and format`.
