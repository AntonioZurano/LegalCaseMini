import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/app/forgot-password/forgot-password-form";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
};

export default function ForgotPasswordPage() {
  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto w-full max-w-md flex-1 px-4 py-10 sm:px-6 sm:py-14"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Recuperar contraseña
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Te enviaremos un enlace si el correo existe. En desarrollo local los
        correos aparecen en Mailpit (
        <a
          href="http://127.0.0.1:54324"
          className="underline-offset-4 hover:underline"
        >
          http://127.0.0.1:54324
        </a>
        ).
      </p>

      <ForgotPasswordForm />
    </main>
  );
}
