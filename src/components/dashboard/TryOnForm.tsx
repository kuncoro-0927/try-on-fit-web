"use client";
import { useState } from "react";
import { resize } from "@/lib/resize";

const SLOTS = [
  ["shirt", "Baju"],
  ["pants", "Celana"],
  ["shoes", "Sepatu"],
] as const;

export default function TryOnForm() {
  const [files, setFiles] = useState<Record<string, File>>({});
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function pick(key: string, file?: File) {
    if (!file) return;
    setFiles((f) => ({ ...f, [key]: file }));
    setPreviews((p) => ({ ...p, [key]: URL.createObjectURL(file) }));
  }

  async function generate() {
    setLoading(true);
    setError("");
    try {
      const body = new FormData();
      for (const [key] of SLOTS)
        body.append(key, await resize(files[key]), `${key}.jpg`);
      const res = await fetch("/api/tryon", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>TryOnFit</h1>
      <p>Pilih baju, celana, dan sepatu, lalu lihat jadi satu outfit.</p>
      <div className="studio">
        <div className="rack">
          {SLOTS.map(([key, label]) => (
            <label key={key} className="slot">
              {previews[key] ? (
                <img src={previews[key]} alt={label} />
              ) : (
                <span>Upload {label.toLowerCase()}</span>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => pick(key, e.target.files?.[0])}
              />
            </label>
          ))}
          <button
            onClick={generate}
            disabled={loading || SLOTS.some(([k]) => !files[k])}
          >
            {loading ? "Membuat outfit..." : "Buat outfit"}
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
        <div className="mirror">
          {result ? (
            <img src={result} alt="Hasil outfit" />
          ) : (
            <span>Hasil muncul di sini</span>
          )}
        </div>
      </div>
    </main>
  );
}
