import { getAllServices } from "@/app/utils/getServices";
import ServiceCard from "./ServiceCard";
import styles from "./Services.module.css";

export default function Services() {
  const services = getAllServices();

  return (
    <div className={styles.services}>
      <h1 className={styles.mainTitle}>Nuestros Servicios</h1>
      <p className={styles.subtitle}>
        Descubre todos los servicios disponibles en FenX Gym
      </p>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </div>
  );
}
