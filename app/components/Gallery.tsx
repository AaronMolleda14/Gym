"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Gallery.module.css";

interface GalleryProps {
  images: string[];
}

export default function Gallery({ images }: GalleryProps) {
  const [index, setIndex] = useState<number>(0);
  const [zoom, setZoom] = useState<boolean>(false);

  const prev = () => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className={styles.galleryContainer}>
        <div className={styles.thumbs}>
          {images.map((img, i) => (
            <div key={i} className={styles.thumbWrapper}>
              <Image
                src={img}
                alt={`Imagen ${i}`}
                width={80}
                height={60}
                className={`${styles.thumb} ${i === index ? styles.active : ""}`}
                onClick={() => setIndex(i)}
              />
            </div>
          ))}
        </div>

        <div className={styles.viewer}>
          <button className={styles.navBtn} onClick={prev}>
            ◀
          </button>

          <Image 
            src={images[index]}
            alt={`Imagen ${index}`}
            width={800}
            height={600}
            className={styles.mainImage}
            onClick={() => setZoom(true)}
          />

          <button className={styles.navBtn} onClick={next}>
            ▶
          </button>
        </div>
        
        {zoom && (
          <div className={styles.overlay} onClick={() => setZoom(false)}>
            <Image 
              src={images[index]}
              alt="Zoom"
              width={1600}
              height={1200}
              className={styles.zoomedImage}
            />
          </div>
        )}
    </div>
  );
}
