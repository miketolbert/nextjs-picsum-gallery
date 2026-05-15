import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Image not found</h1>
      <p>We couldn&apos;t find an image with that id.</p>
      <Link href="/">← Back to gallery</Link>
    </>
  );
}
