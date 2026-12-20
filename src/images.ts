// Client-safe tiny resolver (performance fix: Lighthouse Performance 24).
// Asli JPEG bytes server-only src/images-data.ts me hain aur cached route
// /api/images/[name] se milte hain — HTML/JS me base64 nahi aata.
// Supabase Storage bucket product-images ready hai lekin upload policy-denied
// tha (0 files, storage URL 400), isliye storage par point NAHI karte.
// Storage migration baad me jab upload route available ho.
export const FALLBACK_IMAGE = "/api/images/img-01.jpg";
export function resolveImage(src?: string | null): string {
  if (!src) return FALLBACK_IMAGE;
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("data:")) return src;
  const m = src.match(/img-(\d{2})\.jpg$/);
  if (m) return `/api/images/img-${m[1]}.jpg`;
  return src;
}
