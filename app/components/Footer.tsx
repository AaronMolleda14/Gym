import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.sectionsContainer}>
        <div className={styles.section}>
          <h4>Información Legal</h4>
          <ul>
            <li>Aviso Legal</li>
            <li>Política de Privacidad</li>
            <li>Términos y Condiciones</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4>Redes Sociales</h4>
          <ul>
            <li>WhatsApp</li>
            <li>Instagram</li>
            <li>Facebook</li>
          </ul>
        </div>

        <div className={styles.copy}>
          <p>© 2025 FenX. Todos los derechos reservados.</p>
          <p>Algunas funcionalidades no están disponibles.</p>
          <p>Esta es una aplicación de demostración.</p>
        </div>
      </div>
    </footer>
  );
}
