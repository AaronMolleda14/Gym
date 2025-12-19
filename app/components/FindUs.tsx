import Image from "next/image";
import styles from "./FindUs.module.css";

interface FindUsProps {
  image: string;
  address: string;
}

export default function FindUs({ image, address }: FindUsProps) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Visita nuestras instalaciones</h1>
      
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt="Ubicación del gimnasio"
          width={1200}
          height={600}
          style={{ objectFit: "cover" }}
        />
      </div>
      
      <div className={styles.addressCard}>
        <div className={styles.addressIcon}>📍</div>
        <div className={styles.addressContent}>
          <h2 className={styles.addressTitle}>Dirección</h2>
          <p className={styles.address}>{address}</p>
        </div>
      </div>
    </div>
  );
}

