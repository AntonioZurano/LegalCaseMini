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

No merge automático si fallan tests/lint/types, hay conflictos, faltan migraciones, RLS sin verificar, secretos en diff, docs desactualizadas o AC incumplidos.

## Commits

Conventional Commits: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `security`.

## Control humano

- **Issues por fase:** el agente propone; el humano aprueba la creación del lote de esa fase.
- **Merge, tags, releases, deploy producción:** solo con autorización humana.
- Agentes narran pasos (rama, commits, PR) para entorno controlado.
- Decisiones técnicas consultables en [`decisions/`](decisions/).

## ADR relacionado

[`decisions/0004-use-development-as-integration-branch.md`](decisions/0004-use-development-as-integration-branch.md)
