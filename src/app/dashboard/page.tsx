import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Authenticated area stub (F2-04). Business modules arrive in later phases.
 * Proxy already redirects anonymous users; this is defense in depth.
 */
export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14"
    >
      <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Área autenticada · Fase 2
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
        Dashboard
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Sesión activa como{" "}
        <span className="font-medium text-foreground">{user.email}</span>. Esta
        ruta está protegida en el servidor (`src/proxy.ts`). Los módulos de
        negocio (clientes, expedientes) llegan en fases posteriores.
      </p>

      <aside
        className="mt-8 max-w-2xl border border-border bg-muted/40 px-4 py-4 text-sm text-muted-foreground"
        aria-label="Alcance del dashboard"
      >
        <p className="font-medium text-foreground">Demo · datos ficticios</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Sin sesión: redirect a `/login` (proxy + página).</li>
          <li>Autorización por rol / RLS: Fase 3.</li>
          <li>Contenido de negocio: Fase 4+.</li>
        </ul>
      </aside>

      <p className="mt-8">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
