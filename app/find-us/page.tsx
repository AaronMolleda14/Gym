import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import FindUs from "@/app/components/FindUs";
import styles from "./page.module.css";

export default function EncuentranosPage() {
  const gymImage = "https://images.unsplash.com/photo-1586449480537-3a22cf98b04c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const gymAddress = "Av. Principal 123, Ciudad, País";

  return (
    <main className={styles.main}>
      <Header />
      <FindUs image={gymImage} address={gymAddress} />
      <Footer />
    </main>
  );
}

