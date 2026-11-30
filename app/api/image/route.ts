import { generateImage } from "ai";
import { nvidia } from "@/lib/nvidia";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const provider = process.env.IMAGE_PROVIDER ?? "nvidia";

  if (provider === "nvidia") {
    try {
      const { image } = await generateImage({
        model: nvidia.image("black-forest-labs/flux.1-schnell"), // 実在するか要確認
        prompt,
        aspectRatio: "16:9",
      });
      return Response.json({ image: image.base64 });
    } catch (e: any) {
      return Response.json(
        { error: `NVIDIA 画像生成が利用できません: ${e?.message ?? e}` },
        { status: 502 }
      );
    }
  }

  // provider === "replicate" などの分岐をここに追加
  return Response.json({ error: "画像生成プロバイダが未設定です" }, { status: 501 });
}