# ADR-0004: Uso de `development` como rama de integración y `main` como estable

## Estado

Aceptado

## Contexto

El proyecto debe ser públicamente trazable (issues, PRs, releases) y evitar que `main` contenga trabajo a medias o no verificado.

## Opciones consideradas

1. `main` + `development` + ramas de trabajo (trunk de integración en development)
2. Trunk-based solo sobre `main` con feature flags
3. GitFlow completo con `release/*` largas siempre

## Decisión

- **`development`**: integración continua de PRs de trabajo (squash merge).
- **`main`**: solo versiones estables vía PR de release, tras validación.
- Tags y GitHub Releases únicamente desde `main` tras OK humano.

## Consecuencias positivas

- `main` siempre desplegable/demostrable.
- Historial público claro.
- Releases controladas.

## Consecuencias negativas

- Un paso extra (release PR) frente a trunk-based puro.
- Posible divergencia si `development` se atrasa en merge a `main`.

## Riesgos

- Commits directos si no hay branch protection (mitigar con reglas GitHub).
- Tags prematuros (prohibido a agentes).

## Revisión futura

Cuando exista CI madura y demo estable, valorar branch protection obligatoria y environments de Vercel.
