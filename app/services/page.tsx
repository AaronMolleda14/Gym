import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Services from "@/app/components/Services";
import styles from "./page.module.css";

export default function ServicesPage() {
  return (
    <main className={styles.main}>
      <Header />
      <Services />
      <Footer />
    </main>
  );
}

