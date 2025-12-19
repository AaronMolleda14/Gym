import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.image}>
          <Image 
            src="https://images.unsplash.com/photo-1740895307943-7878df384db1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Gym hero background"
            fill
            priority
          />

        </div>
        <div className={styles.slogan}>
            <p>Atrévete a renacer</p>
        </div>
      </div>
    </div>
    
  );
}
