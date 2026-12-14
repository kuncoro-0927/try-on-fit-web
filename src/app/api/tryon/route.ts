import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const maxDuration = 60;

const PARTS = ["shirt", "pants", "shoes"] as const;
const PROMPT =
  "Full body fashion photo of one mannequin wearing the shirt from image 0, " +
  "the pants from image 1 and the shoes from image 2. Keep the exact colors, " +
  "patterns and logos. Front view, head to toe, plain light studio background.";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const input = await req.formData();
  const form = new FormData();
  form.append("prompt", PROMPT);
  form.append("width", "768");
  form.append("height", "1024");

  for (const [i, name] of PARTS.entries()) {
    const file = input.get(name);
    if (!(file instanceof File) || !file.type.startsWith("image/"))
      return fail("Upload baju, celana, dan sepatu.", 400);
    if (file.size > 1_000_000) return fail("Gambar terlalu besar.", 413);
    form.append(`input_image_${i}`, file, `${name}.jpg`);
  }

  const { CF_ACCOUNT_ID, CF_API_TOKEN, CF_MODEL, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/${CF_MODEL}`,
    { method: "POST", headers: { Authorization: `Bearer ${CF_API_TOKEN}` }, body: form }
  );
  const json = await res.json().catch(() => null);
  const base64 = json?.result?.image;
  if (!res.ok || !base64) {
    console.error("Cloudflare AI:", res.status, json?.errors);
    return fail("AI gagal membuat gambar. Coba lagi.", 502);
  }

  const supabase = createClient(SUPABASE_URL!, SUPABASE_SERVICE_ROLE_KEY!);
  const bytes = Buffer.from(base64, "base64");
  const isPng = bytes[0] === 0x89;
  const id = crypto.randomUUID();
  const path = `results/${id}.${isPng ? "png" : "jpg"}`;
  const bucket = supabase.storage.from("tryon");

  const up = await bucket.upload(path, bytes, { contentType: isPng ? "image/png" : "image/jpeg" });
  if (up.error) return fail("Gagal menyimpan hasil.", 500);
  const db = await supabase.from("outfits").insert({ id, result_path: path });
  if (db.error) console.error(db.error);

  const signed = await bucket.createSignedUrl(path, 3600);
  if (signed.error) return fail("Gagal membuat link hasil.", 500);
  return Response.json({ url: signed.data.signedUrl });
}