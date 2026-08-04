import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.eyebrow}>LegalCase Mini</p>
        <h1 className={styles.title}>Base técnica en construcción</h1>
        <p className={styles.lead}>
          Aplicación de demostración. Aún no hay módulos de negocio ni
          autenticación. Todos los datos futuros serán ficticios.
        </p>
        <p className={styles.note}>
          No es software jurídico certificado. No sustituye un sistema
          profesional de gestión procesal.
        </p>
      </main>
    </div>
  );
}
