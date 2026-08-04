import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <main className="flex max-w-xl flex-col gap-4">
        <p className="text-sm uppercase tracking-wide text-muted-foreground">
          LegalCase Mini
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Base técnica en construcción
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          Aplicación de demostración. Aún no hay módulos de negocio ni
          autenticación. Todos los datos futuros serán ficticios.
        </p>
        <p className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
          No es software jurídico certificado. No sustituye un sistema
          profesional de gestión procesal.
        </p>
        <div className="pt-2">
          <Button type="button" variant="outline">
            Tailwind + shadcn/ui listos
          </Button>
        </div>
      </main>
    </div>
  );
}
