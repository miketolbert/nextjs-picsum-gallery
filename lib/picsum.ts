// API shape — UI-only state (favorites, loading flags, etc.) belongs in a separate type.
export interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

const BASE = "https://picsum.photos/v2/list";
const DEFAULT_LIMIT = 30;

export async function getImages(limit = DEFAULT_LIMIT): Promise<PicsumImage[]> {
  const res = await fetch(`${BASE}?limit=${limit}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`Picsum list failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getImageById(id: string): Promise<PicsumImage | null> {
  const images = await getImages();
  return images.find((img) => img.id === id) ?? null;
}
