import { UpcomingNav } from "@/components/layout/app-shell";

export default function Home() {
  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Fase 2 · Supabase y Auth
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          LegalCase Mini
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Aplicación web de demostración para evidenciar arquitectura, seguridad
          multiempresa y calidad técnica. Auth es invite-only (sin registro
          público); el aislamiento RLS llega en Fase 3.
        </p>
      </div>

      <aside
        className="mt-8 max-w-2xl border border-border bg-muted/40 px-4 py-4 text-sm leading-relaxed text-foreground"
        aria-label="Aviso sobre datos y alcance"
      >
        <p className="font-medium">Datos ficticios y alcance limitado</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            Login en{" "}
            <a href="/login" className="underline-offset-4 hover:underline">
              /login
            </a>
            ; dashboard protegido en{" "}
            <a href="/dashboard" className="underline-offset-4 hover:underline">
              /dashboard
            </a>{" "}
            (sin sesión → redirect).
          </li>
          <li>
            Cualquier dato de demo será ficticio (sin DNI, teléfonos ni
            expedientes reales).
          </li>
          <li>
            No es software jurídico certificado ni sustituye un sistema
            profesional de gestión procesal.
          </li>
        </ul>
      </aside>

      <div className="mt-10 max-w-2xl">
        <UpcomingNav />
      </div>
    </main>
  );
}
