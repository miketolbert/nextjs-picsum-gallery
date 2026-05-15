import Image from "next/image";
import Link from "next/link";
import type { PicsumImage } from "@/lib/picsum";
import styles from "./ImageCard.module.css";

interface ImageCardProps {
  image: PicsumImage;
}

export function ImageCard({ image }: ImageCardProps) {
  return (
    <Link href={`/images/${image.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={`https://picsum.photos/id/${image.id}/400/300`}
          alt={`Photo by ${image.author}`}
          width={400}
          height={300}
          className={styles.image}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <p className={styles.author}>{image.author}</p>
    </Link>
  );
}
