import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "@/app/login/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión",
};

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

function safeNextPath(next: string | undefined): string {
  if (next && next.startsWith("/") && !next.startsWith("//")) {
    return next;
  }
  return "/dashboard";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);

  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto w-full max-w-md flex-1 px-4 py-10 sm:px-6 sm:py-14"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Iniciar sesión
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Acceso invite-only: no hay registro público. Tras el login irás al
        dashboard (ruta protegida).
      </p>

      <LoginForm nextPath={nextPath} />

      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Link
          href="/"
          className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Volver al inicio
        </Link>
      </p>
    </main>
  );
}
