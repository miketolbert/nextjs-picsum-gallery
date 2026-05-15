import type { PicsumImage } from "@/lib/picsum";
import { ImageCard } from "./ImageCard";
import styles from "./ImageGrid.module.css";

interface ImageGridProps {
  images: PicsumImage[];
}

export function ImageGrid({ images }: ImageGridProps) {
  return (
    <ul className={styles.grid}>
      {images.map((image) => (
        <li key={image.id}>
          <ImageCard image={image} />
        </li>
      ))}
    </ul>
  );
}
