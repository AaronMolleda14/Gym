// app/components/Memberships.tsx
import Image from "next/image";
import Link from "next/link";
import styles from "./Memberships.module.css";
import { memberships } from "@/app/data/memberships";
import { slugify } from "@/app/utils/slugify";

export default function Memberships() {

  return (
    <div className={styles.memberships}>
      {memberships.map((m, index) => (
        <div className={styles.container} key={index}>
          <div className={styles.image}>
            <Image src={m.image} alt={m.name} width={300} height={200} objectFit="cover"/>
          </div>
          <div className={styles.details}>
            <h3>{m.name}</h3>
            <p>{m.description}</p>
            <ul className={styles.list}>
              {m.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
          <div className={styles.price}>{m.price}</div>
          <Link className={styles.button} href={`/memberships/${slugify(m.name)}`}>Ver detalles</Link>
        </div>
      ))}
    </div>
  );
}
