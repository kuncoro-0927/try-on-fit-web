// Perkecil gambar input ke bawah 512x512
export async function resize(file: File): Promise<Blob> {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 511 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // PNG transparan jadi putih
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((ok, no) =>
    canvas.toBlob(
      (b) => (b ? ok(b) : no(new Error("resize"))),
      "image/jpeg",
      0.9,
    ),
  );
}
