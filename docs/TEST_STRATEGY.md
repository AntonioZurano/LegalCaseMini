# Estrategia de pruebas — LegalCase Mini

> **Estado:** estrategia **planificada**. No afirmar cobertura inexistente.

## Pirámide

```text
        E2E (pocos, flujo principal)
       /                            \
  Integración (Auth, DB, RLS)
 /                                    \
Unitarias (validaciones, utils, componentes)
```

## Qué probar

- Lógica de validación (Zod/dominio).
- Componentes de formulario clave.
- Políticas RLS (positivas y negativas).
- Aislamiento cross-organización (regresión permanente).
- Un E2E del flujo principal.
- Regresión por cada bugfixado.

## Qué no probar (MVP)

- Cobertura del 100% por vanidad.
- Proveedores externos completos con mocks frágiles innecesarios.
- Diseño visual pixel-perfect automatizado (salvo acuerdo).
- Certificaciones legales.

## Fixtures y seeds

- 100% ficticios.
- Al menos dos organizaciones para RLS.
- Credenciales de demo documentadas sin ser secretos de producción.

## RLS e integración

- Ejecutar como usuarios autenticados de cada org (no solo `service_role`).
- Cubrir SELECT/INSERT/UPDATE/DELETE relevantes.
- Gate Fase 3: aislamiento demostrado antes de dominio.

## Componentes

- React Testing Library: interacciones por rol/accesibilidad.
- Estados loading/empty/error cuando sean críticos.

## E2E (Playwright)

```text
login → crear cliente → crear expediente → actuación
  → vencimiento → completar → logout
```

## CI y bloqueo de merge

Bloquear merge a `development` si:

- falla lint;
- falla TypeScript;
- fallan tests unit/integration configurados;
- fallan E2E cuando estén en el pipeline;
- hay secretos detectados (cuando el check exista).

## Regresiones

Cada defecto de seguridad o aislamiento debe añadir prueba que falle si reaparece.

## Referencias

- Issues Fase 6 en [`ISSUE_BACKLOG.md`](ISSUE_BACKLOG.md).
- Seguridad: [`SECURITY_MODEL.md`](SECURITY_MODEL.md).
