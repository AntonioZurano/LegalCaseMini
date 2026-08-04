# ADR-0003: Uso de RLS para aislamiento multiempresa

## Estado

Aceptado

## Contexto

LegalCase Mini es multi-organización. El aislamiento no puede depender de filtros del frontend. Se requiere evidencia verificable de que un usuario de una organización no accede a datos de otra.

## Opciones consideradas

1. Row Level Security en PostgreSQL (Supabase)
2. Filtrado solo en capa de aplicación (repositories)
3. Base de datos / esquema por tenant

## Decisión

Usar **Row Level Security (RLS)** como mecanismo principal de aislamiento tenant, complementado con Auth, validación y rutas protegidas.

## Consecuencias positivas

- Defensa en profundidad en la base de datos.
- Pruebas negativas claras.
- Alineado con buenas prácticas Supabase.

## Consecuencias negativas

- Políticas más complejas de mantener.
- Errores de `USING`/`WITH CHECK` pueden romper la app o abrir huecos.

## Riesgos

- Políticas incompletas en tablas nuevas.
- Tests que usan solo `service_role` y dan falso verde.

## Revisión futura

Tras Fase 3 y 4, revisar complejidad de políticas y helpers; documentar cambios en SECURITY_MODEL.
