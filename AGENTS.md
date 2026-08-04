# AGENTS.md — LegalCase Mini

Documento obligatorio para Cursor, Claude Code, Codex y cualquier agente o colaborador que intervenga en este repositorio.

**Antes de modificar código o documentación:** lee este archivo y el plan vigente en [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md). Las decisiones técnicas se consultan en [`docs/decisions/`](docs/decisions/).

---

## 1. Misión del proyecto

LegalCase Mini es una aplicación web **pública de demostración** para la gestión básica de:

- organizaciones o despachos;
- usuarios;
- clientes;
- expedientes;
- actuaciones;
- vencimientos.

Debe quedar claro que:

- **no** es software jurídico certificado;
- **no** sustituye un sistema profesional de gestión procesal;
- **no** contiene asesoramiento jurídico;
- utiliza **exclusivamente datos ficticios**;
- su objetivo principal es demostrar **arquitectura, seguridad y calidad técnica** (React, Next.js App Router, TypeScript, PostgreSQL, Supabase Auth, RLS, Tailwind, shadcn/ui, pruebas, Git público, Vercel).

Todos los datos serán ficticios. El proyecto no contendrá información real de abogados, clientes, procedimientos, documentos, DNI, direcciones, teléfonos ni expedientes.

---

## 2. Stack oficial

Stack previsto (no afirmar como implementado hasta que exista en el repositorio y esté verificado):

```text
Next.js
React
TypeScript
Supabase
PostgreSQL
Supabase Auth
Row Level Security
Tailwind CSS
shadcn/ui
Zod
React Hook Form
Vitest
React Testing Library
Playwright
GitHub Actions
Vercel
```

No se podrán introducir nuevas dependencias importantes sin:

1. justificar la necesidad;
2. valorar alternativas;
3. documentar el impacto;
4. relacionar el cambio con una issue;
5. actualizar la documentación.

---

## 3. Filosofía de desarrollo

### Comprender antes de modificar

Antes de cambiar código:

- localizar el flujo afectado;
- identificar las dependencias;
- revisar los tipos;
- revisar las políticas RLS;
- comprobar las pruebas existentes;
- entender la causa del problema;
- evitar cambios especulativos.

### Alcance limitado

Cada issue debe resolver un objetivo concreto.

No se deben mezclar:

- refactorizaciones;
- nuevas funcionalidades;
- cambios visuales;
- actualizaciones de dependencias;
- cambios de esquema;

salvo que sean imprescindibles para el mismo objetivo y estén documentados.

### Diagnóstico antes del parche

Ante un fallo:

1. reproducirlo;
2. identificar las condiciones;
3. localizar la capa responsable;
4. formular hipótesis;
5. obtener evidencia;
6. confirmar la causa raíz;
7. aplicar la corrección mínima;
8. añadir una prueba de regresión;
9. revisar efectos secundarios.

No aplicar correcciones sin comprender por qué funcionan.

### IA como acelerador, no como muleta

Los agentes pueden ayudar a:

- explorar alternativas;
- generar esqueletos;
- proponer pruebas;
- revisar documentación;
- detectar errores;
- preparar consultas;
- analizar diffs.

Los agentes **no** pueden sustituir:

- el diseño del modelo de datos;
- la decisión sobre cardinalidades;
- el diseño de RLS;
- la autorización;
- la revisión de seguridad;
- la validación de consultas SQL;
- la revisión humana;
- la decisión de merge;
- la creación de versiones;
- la publicación en producción.

Nunca se debe aceptar código generado que no se entienda.

### Entorno controlado y trazabilidad humana

- Cada cambio parte de una **issue** aprobada o creada con OK humano.
- La creación de issues de producto por fase requiere **interacción humana planificada**: el agente propone el lote de la fase, el humano revisa y autoriza la creación en GitHub.
- El agente debe **narrar los pasos** que ejecuta (qué crea, qué rama, qué commit, qué PR).
- Las decisiones técnicas deben quedar siempre consultables en ADR (`docs/decisions/`) y documentación viva.
- No se crean en masa todas las issues del backlog sin revisión por fase.

### Producción protegida

Está prohibido:

- desplegar directamente desde una rama de trabajo;
- modificar producción para probar una hipótesis;
- usar datos reales en desarrollo;
- saltarse una migración;
- crear una versión sin pruebas;
- publicar claves privilegiadas;
- ejecutar cambios destructivos sin rollback.

### Privacidad desde el diseño

No utilizar:

- nombres reales;
- DNI;
- expedientes reales;
- teléfonos reales;
- direcciones reales;
- documentos jurídicos reales;
- credenciales reales;
- correos personales;
- tokens;
- service role keys.

Todos los fixtures y seeds deben ser ficticios.

### Seguridad por capas

La seguridad no puede depender de ocultar botones en el frontend.

Debe aplicarse en:

- autenticación;
- autorización;
- validación;
- RLS;
- consultas;
- rutas protegidas;
- variables de entorno;
- gestión de errores;
- auditoría;
- despliegue.

### Diferenciar lo implementado de lo propuesto

La documentación debe separar claramente:

- funcionalidades implementadas;
- limitaciones actuales;
- mejoras recomendadas;
- roadmap futuro.

No inventar características ni afirmar que una mejora está terminada antes de verificarla.

### Calidad sobre cantidad

Una funcionalidad pequeña, probada y documentada tiene más valor que varias pantallas incompletas.

### Documentación viva

Cuando cambie:

- el esquema;
- la arquitectura;
- las variables de entorno;
- la seguridad;
- los comandos;
- las rutas;
- el flujo de usuario;

debe actualizarse la documentación en la misma PR.

---

## 4. Flujo Git obligatorio

```text
issue → rama → commits → pull request → revisión → merge
```

Flujo completo:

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

Reglas:

- `development` es la rama de **integración**.
- `main` es la rama de **versión estable** (probada, documentada, desplegable).
- Prohibidos commits directos en `main` y en `development` para trabajo de producto.
- Cada rama de trabajo corresponde a **una** issue.
- Pruebas y revisión del diff antes del merge.
- Eliminar ramas fusionadas.
- Releases y tags **únicamente** desde `main`, tras validación humana.
- Pull requests de trabajo → `development`: **squash merge**.
- Pull requests de release → `main`: merge controlado con trazabilidad.
- Versionado: Semantic Versioning.

Convenciones de rama:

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

Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`, `ci:`, `security:`).

---

## 5. Reglas de base de datos

- Todas las modificaciones mediante migraciones versionadas.
- Prohibido modificar producción manualmente sin migración.
- Seeds ficticios únicamente.
- Claves foráneas, restricciones e índices justificados.
- Nombres en `snake_case`.
- Timestamps con zona horaria.
- UUID cuando corresponda.
- Pruebas de integridad.
- Rollback o estrategia de reversión documentada.
- El esquema debe poder reconstruirse desde cero.

---

## 6. Reglas de Supabase y RLS

- RLS habilitado en todas las tablas expuestas.
- Ninguna tabla multiempresa puede depender solo de filtros del frontend.
- Pruebas con **dos organizaciones** diferentes.
- Políticas separadas para `SELECT`, `INSERT`, `UPDATE` y `DELETE` cuando corresponda.
- Revisión de `USING` y `WITH CHECK`.
- Prohibición de exponer `service_role`.
- Prohibición de utilizar claves privilegiadas en componentes cliente.
- Documentación de cada política.
- Índices para columnas utilizadas por RLS cuando sean necesarios.
- Comprobación explícita de aislamiento entre despachos.
- **Gate crítico:** no iniciar dominio de negocio (Fase 4) sin demostrar aislamiento cross-org con pruebas.

---

## 7. Reglas de React y TypeScript

- TypeScript estricto; evitar `any`.
- Props tipadas; tipos de dominio.
- Separación entre componentes y acceso a datos.
- Manejo de estados de carga, error, vacío y éxito.
- Formularios validados (Zod + React Hook Form cuando estén introducidos).
- Componentes pequeños; hooks con responsabilidad clara.
- Claves estables en listas; accesibilidad.
- No duplicar estado derivable; evitar efectos innecesarios.

---

## 8. Reglas de pruebas

- Unitarias para lógica aislada.
- Integración para base de datos, Auth y RLS.
- Pruebas de componentes.
- Al menos una prueba E2E del flujo principal.
- Prueba de regresión por cada error corregido.
- No afirmar cobertura inexistente.
- Pruebas reproducibles; datos ficticios.
- Pruebas negativas de autorización.

---

## 9. Definition of Ready

Una issue está lista cuando tiene:

- objetivo;
- contexto;
- alcance;
- fuera de alcance;
- criterios de aceptación;
- riesgos;
- dependencias;
- pruebas previstas;
- impacto en seguridad;
- impacto en documentación.

Además, en este proyecto: la issue de una fase solo se crea en GitHub tras **revisión humana** del lote propuesto para esa fase.

---

## 10. Definition of Done

Una issue está finalizada cuando:

- cumple criterios de aceptación;
- tiene código revisado;
- pasa lint;
- pasa TypeScript;
- pasan las pruebas;
- no contiene secretos;
- se han comprobado permisos;
- se ha revisado RLS (si aplica);
- se ha actualizado la documentación;
- existe PR;
- la PR está revisada;
- se ha realizado merge;
- se ha eliminado la rama.

---

## 11. Versionado y releases

- Semantic Versioning.
- Changelog y release notes.
- Tag **después** de validar la versión estable.
- `main` como única fuente de releases.
- Rollback documentado.
- No subir versión por una tarea incompleta.
- No crear tag únicamente porque se haya cerrado una issue.
- Agentes **no** crean tags ni releases sin autorización humana explícita.

Propuesta de roadmap (no crear estos tags todavía):

```text
v0.1.0  Base técnica
v0.2.0  Supabase y autenticación
v0.3.0  Seguridad y RLS
v0.4.0  Clientes y expedientes
v0.5.0  Actuaciones y vencimientos
v0.6.0  Dashboard y UX
v0.9.0  Release candidate
v1.0.0  MVP estable
```

---

## 12. Prohibiciones para agentes

Los agentes no pueden:

- hacer merge sin autorización humana;
- borrar datos;
- modificar `main` directamente;
- publicar secretos;
- desactivar RLS;
- usar `service_role` en cliente;
- inventar funcionalidades;
- omitir pruebas;
- crear tags;
- crear releases;
- desplegar a producción;
- actualizar dependencias importantes fuera de alcance;
- ocultar errores de TypeScript con `any`;
- saltarse hooks de Git o CI;
- usar datos reales;
- crear en masa todas las issues de todas las fases sin OK humano por fase;
- presentar trabajo planificado como implementado.

---

## Consulta rápida de decisiones

| Tema             | Dónde consultarlo                                            |
| ---------------- | ------------------------------------------------------------ |
| Plan por fases   | [`docs/PROJECT_PLAN.md`](docs/PROJECT_PLAN.md)               |
| Backlog e issues | [`docs/ISSUE_BACKLOG.md`](docs/ISSUE_BACKLOG.md)             |
| Arquitectura     | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)               |
| Modelo de datos  | [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md)                   |
| Seguridad y RLS  | [`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md)           |
| Flujo Git        | [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md)               |
| Pruebas          | [`docs/TEST_STRATEGY.md`](docs/TEST_STRATEGY.md)             |
| Despliegue       | [`docs/DEPLOYMENT_STRATEGY.md`](docs/DEPLOYMENT_STRATEGY.md) |
| ADR              | [`docs/decisions/`](docs/decisions/)                         |
