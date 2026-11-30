"use client";
import { useState } from "react";

export default function ImagePanel() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setImage(null);
    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "生成に失敗しました");
      setImage(data.image);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="panel">
      <p style={{ color: "var(--muted)", margin: 0 }}>
        NVIDIA 無料枠に画像生成エンドポイントが無い場合は、別プロバイダ設定時にのみ動作します（`/api/image` の分岐を参照）。
      </p>
      <form className="input-row" onSubmit={submit}>
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="画像のプロンプト" />
        <button disabled={loading}>{loading ? "生成中..." : "生成"}</button>
      </form>
      {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
      {image && (
        // base64 は data URL 前提。URL の場合は <img src={image} /> のまま使える
        <img src={image.startsWith("data:") ? image : `data:image/png;base64,${image}`} alt={prompt} style={{ maxWidth: "100%", borderRadius: 8 }} />
      )}
    </div>
  );
}