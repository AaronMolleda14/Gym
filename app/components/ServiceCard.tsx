import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: {
    name: string;
    description: string;
  };
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>{service.name}</h2>
        <p className={styles.description}>{service.description}</p>
      </div>
    </div>
  );
}

