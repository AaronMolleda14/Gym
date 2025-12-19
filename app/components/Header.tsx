import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className={styles.header}>
        <div className={styles.logo}>
            <Link href="/">
              <p>FenX Gym</p>
            </Link>
        </div>

        <div className={styles.menu}>
            <Link href="/services">
              <div>Servicios</div>
            </Link>
            
            <Link href="/find-us">
              <div>Encuentranos</div>
            </Link>
        </div>
    </div>
  );
}
