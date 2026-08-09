import Link from "next/link";

import { signOut } from "@/app/auth/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { cn } from "@/lib/utils";

const upcoming = [
  { label: "Clientes", note: "Pendiente — Fase 4" },
  { label: "Expedientes", note: "Pendiente — Fase 4" },
  { label: "Dashboard UX", note: "Pendiente — Fase 5" },
] as const;

async function getSessionEmail(): Promise<string | null> {
  if (!hasSupabaseEnv()) {
    return null;
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user?.email ?? null;
  } catch {
    return null;
  }
}

export async function AppHeader() {
  const email = await getSessionEmail();

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          LegalCase Mini
        </Link>
        <div className="flex items-center gap-3">
          <p className="hidden text-xs text-muted-foreground sm:block sm:text-sm">
            Demo técnica · datos ficticios
          </p>
          {email ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "hidden sm:inline-flex",
                )}
              >
                Dashboard
              </Link>
              <span className="max-w-[10rem] truncate text-xs text-muted-foreground sm:max-w-xs sm:text-sm">
                {email}
              </span>
              <form action={signOut}>
                <Button type="submit" variant="outline" size="sm">
                  Salir
                </Button>
              </form>
            </div>
          ) : (
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Entrar
            </Link>
          )}
        </div>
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
