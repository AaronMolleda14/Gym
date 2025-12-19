import Image from "next/image";
import styles from "./MembershipCard.module.css";

interface Membership {
  name: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}

interface MembershipCardProps {
  membership: Membership;
}

export default function MembershipCard({ membership }: MembershipCardProps) {
  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image
          src={membership.image}
          alt={membership.name}
          width={800}
          height={400}
          style={{ objectFit: "cover" }}
        />
      </div>
      
      <div className={styles.content}>
        <h1 className={styles.title}>{membership.name}</h1>

        <p className={styles.description}>
          {membership.description}
        </p>

        <h3 className={styles.sectionTitle}>Beneficios</h3>
        <ul className={styles.featuresList}>
          {membership.features.map((feature, index) => (
            <li key={index} className={styles.featureItem}>{feature}</li>
          ))}
        </ul>

        <h2 className={styles.price}>
          {membership.price}
          <span className={styles.priceLabel}>por mes</span>
        </h2>
      </div>
    </div>
  );
}

