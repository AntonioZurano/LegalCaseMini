# Modelo de datos — LegalCase Mini

> **Estado:** modelo **conceptual preliminar**. Puede evolucionar mediante ADR y migraciones.  
> **No implementado** todavía en PostgreSQL.

## Entidades previstas

```text
profiles
organizations
organization_members
clients
cases
case_activities
deadlines
```

## Relaciones

```text
organization
  ├── members (organization_members → profiles)
  ├── clients
  └── cases
       ├── activities (case_activities)
       └── deadlines
```

## Diagrama Mermaid preliminar

```mermaid
erDiagram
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
  }

  profiles {
    uuid id PK
    text full_name
    timestamptz created_at
  }

  organization_members {
    uuid id PK
    uuid organization_id FK
    uuid profile_id FK
    text role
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

## Reglas previstas

- Nombres `snake_case`.
- UUID como identificadores primarios cuando corresponda.
- `timestamptz` para fechas.
- Referencia de expediente **única por organización** (`unique (organization_id, reference)`).
- Seeds y fixtures **ficticios**.
- Toda tabla tenant-owned con **RLS** desde su introducción.

## Fuera del modelo MVP

Documentos, facturación, LexNET, mensajería, IA jurídica, almacenamiento de archivos reales.

## Evolución

Cambios de cardinalidad o entidades nuevas → issue + migración + actualización de este archivo + ADR si la decisión es estructural.
