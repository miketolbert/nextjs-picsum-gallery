import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getImageById } from "@/lib/picsum";
import styles from "./page.module.css";

const DISPLAY_WIDTH = 800;

export default async function ImageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const image = await getImageById(id);
  if (!image) notFound();

  const displayHeight = Math.round((DISPLAY_WIDTH * image.height) / image.width);

  return (
    <>
      <Link href="/" className={styles.back}>
        ← Back to gallery
      </Link>
      <h1 className={styles.author}>{image.author}</h1>
      <Image
        src={`https://picsum.photos/id/${image.id}/${DISPLAY_WIDTH}/${displayHeight}`}
        alt={`Photo by ${image.author}`}
        width={DISPLAY_WIDTH}
        height={displayHeight}
        className={styles.image}
        priority
      />
      <p className={styles.meta}>
        <a href={image.url} target="_blank" rel="noreferrer">
          View on Unsplash ↗
        </a>
      </p>
    </>
  );
}
