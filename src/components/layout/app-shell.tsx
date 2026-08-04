import Link from "next/link";

const upcoming = [
  { label: "Clientes", note: "Pendiente — Fase 4" },
  { label: "Expedientes", note: "Pendiente — Fase 4" },
  { label: "Dashboard", note: "Pendiente — Fase 5" },
] as const;

export function AppHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          LegalCase Mini
        </Link>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Demo técnica · datos ficticios
        </p>
      </div>
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:px-6">
        <p>
          LegalCase Mini es una demostración pública. No es software jurídico
          certificado y no ofrece asesoramiento legal.
        </p>
        <p>
          No se utilizan datos reales de clientes, expedientes ni credenciales.
        </p>
      </div>
    </footer>
  );
}

export function UpcomingNav() {
  return (
    <nav aria-label="Módulos previstos" className="border-t border-border pt-6">
      <h2 className="text-sm font-medium text-foreground">Módulos previstos</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Aún no implementados. Se listan solo como roadmap visible.
      </p>
      <ul className="mt-4 space-y-2">
        {upcoming.map((item) => (
          <li
            key={item.label}
            className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
          >
            <span className="text-foreground">{item.label}</span>
            <span className="text-muted-foreground">{item.note}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
