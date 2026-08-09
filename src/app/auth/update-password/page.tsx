import type { Metadata } from "next";

import { UpdatePasswordForm } from "@/app/auth/update-password/update-password-form";

export const metadata: Metadata = {
  title: "Nueva contraseña",
};

export default function UpdatePasswordPage() {
  return (
    <main
      id="contenido-principal"
      tabIndex={-1}
      className="mx-auto w-full max-w-md flex-1 px-4 py-10 sm:px-6 sm:py-14"
    >
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Nueva contraseña
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Elige una contraseña de al menos 8 caracteres (cuenta de demo ficticia).
      </p>

      <UpdatePasswordForm />
    </main>
  );
}
