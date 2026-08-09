# Modelo de datos — LegalCase Mini

> **Estado:** parcialmente implementado.  
> **Implementado (F2-02):** `profiles`, `organizations`, `organization_members`.  
> **Pendiente:** `clients`, `cases`, `case_activities`, `deadlines` (Fase 4).  
> RLS de acceso: habilitado sin políticas → Fase 3.

## Entidades

```text
profiles                 ✅ implementado
organizations            ✅ implementado
organization_members     ✅ implementado
clients                  ⏳ Fase 4
cases                    ⏳ Fase 4
case_activities          ⏳ Fase 4
deadlines                ⏳ Fase 4
```

## Relaciones

```text
organization
  ├── members (organization_members → profiles)
  ├── clients          (pendiente)
  └── cases            (pendiente)
       ├── activities
       └── deadlines
```

## Diagrama (actual + previsto)

```mermaid
erDiagram
  auth_users ||--|| profiles : "1:1"
  organizations ||--o{ organization_members : has
  profiles ||--o{ organization_members : has
  organizations ||--o{ clients : owns
  organizations ||--o{ cases : owns
  clients ||--o{ cases : related
  cases ||--o{ case_activities : has
  cases ||--o{ deadlines : has
  profiles ||--o{ case_activities : creates
  profiles ||--o{ deadlines : assigned

  organizations {
    uuid id PK
    text name
    timestamptz created_at
    timestamptz updated_at
  }

  profiles {
    uuid id PK "FK auth.users"
    text full_name
    timestamptz created_at
    timestamptz updated_at
  }

  organization_members {
    uuid id PK
    uuid organization_id FK
    uuid profile_id FK
    text role "admin|lawyer|assistant"
    timestamptz created_at
    timestamptz updated_at
  }

  clients {
    uuid id PK
    uuid organization_id FK
    text display_name
    boolean is_active
  }

  cases {
    uuid id PK
    uuid organization_id FK
    uuid client_id FK
    text reference
    text status
    text priority
  }

  case_activities {
    uuid id PK
    uuid case_id FK
    uuid created_by FK
    text activity_type
    text notes
  }

  deadlines {
    uuid id PK
    uuid case_id FK
    uuid assignee_id FK
    timestamptz due_at
    text status
  }
```

## Tablas implementadas (F2-02)

Migración: `supabase/migrations/20260807191112_create_profiles_organizations_memberships.sql`

| Tabla                  | Notas                                                                       |
| ---------------------- | --------------------------------------------------------------------------- |
| `profiles`             | PK = `auth.users.id` (ON DELETE CASCADE). `full_name` obligatorio.          |
| `organizations`        | Tenant; UUID `gen_random_uuid()`.                                           |
| `organization_members` | Unique `(organization_id, profile_id)`. Role: `admin`/`lawyer`/`assistant`. |

También:

- `timestamptz` + trigger `set_updated_at` en las tres tablas.
- Índices en FKs y `role` (preparación RLS).
- **RLS habilitado** en las tres tablas; **sin políticas** todavía (deny-by-default para `authenticated`/`anon`). Políticas en Fase 3.
- Grants a `authenticated` preparados; el acceso efectivo requiere políticas RLS.

### Reversión

- Desarrollo local: `npm run supabase:stop` no basta; usar `npx supabase db reset` para reconstruir desde migraciones (destruye datos locales).
- Revertir esta migración: nueva migración que haga `drop table` en orden `organization_members` → `organizations` / `profiles`, y `drop function public.set_updated_at` si ya no se usa. No editar migraciones ya aplicadas en entornos compartidos.

## Seeds

Seed local F2-05 (`supabase/seed.sql`): dos organizaciones ficticias y cuatro usuarios con roles `admin` / `lawyer` / `assistant`. Ver [`AUTH.md`](AUTH.md).

## Reglas

- Nombres `snake_case`.
- UUID como identificadores primarios cuando corresponda.
- `timestamptz` para fechas.
- Referencia de expediente **única por organización** (`unique (organization_id, reference)`) — al introducir `cases`.
- Seeds y fixtures **ficticios**.
- Toda tabla tenant-owned con **RLS** desde su introducción.

## Fuera del modelo MVP

Documentos, facturación, LexNET, mensajería, IA jurídica, almacenamiento de archivos reales.

## Evolución

Cambios de cardinalidad o entidades nuevas → issue + migración + actualización de este archivo + ADR si la decisión es estructural.
