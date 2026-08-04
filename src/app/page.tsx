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
          Fase 1 · Foundation
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          LegalCase Mini
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Aplicación web de demostración para evidenciar arquitectura, seguridad
          multiempresa y calidad técnica. La base (Next.js, TypeScript,
          Tailwind, shadcn/ui y CI) está en marcha.
        </p>
      </div>

      <aside
        className="mt-8 max-w-2xl border border-border bg-muted/40 px-4 py-4 text-sm leading-relaxed text-foreground"
        aria-label="Aviso sobre datos y alcance"
      >
        <p className="font-medium">Datos ficticios y alcance limitado</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>No hay autenticación ni módulos de negocio todavía.</li>
          <li>
            Cualquier dato de demo futuro será ficticio (sin DNI, teléfonos ni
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
