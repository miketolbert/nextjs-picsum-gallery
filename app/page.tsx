import { getImages } from "@/lib/picsum";
import { ImageGrid } from "@/components/ImageGrid";
import styles from "./page.module.css";

export default async function HomePage() {
  const images = await getImages();
  return (
    <>
      <h1 className={styles.title}>Gallery</h1>
      <p className={styles.subtitle}>Click an image to view its author.</p>
      <ImageGrid images={images} />
    </>
  );
}
