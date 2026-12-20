import { createHash } from "crypto";
import { IMAGE_DATA } from "@/images-data";

// Cached server image API: base64 data server-only module me hai, browser ko
// sirf JPEG bytes milte hain (HTML/JS halka, Lighthouse Performance fix).
// Supabase Storage bucket ready hai lekin upload blocked tha; storage
// migration baad me jab upload route available ho.
export const runtime = "nodejs";

const VALID = /^img-(0[1-9]|1[0-4])\.jpg$/;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (!VALID.test(name) || !IMAGE_DATA[name]) {
    return new Response("Not found", { status: 404 });
  }
  const bytes = Buffer.from(IMAGE_DATA[name], "base64");
  const etag = `"${createHash("sha256").update(bytes).digest("hex").slice(0, 32)}"`;
  const headers = {
    "Content-Type": "image/jpeg",
    "Content-Length": String(bytes.length),
    "Cache-Control": "public, max-age=31536000, immutable",
    ETag: etag,
  };
  if (req.headers.get("if-none-match") === etag) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(new Uint8Array(bytes), { status: 200, headers });
}
