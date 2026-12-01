import { streamText, convertToModelMessages } from "ai";
import { nvidia } from "@/lib/nvidia";

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  // メッセージの中に画像が含まれているかチェック
  const hasImage = messages.some((m: any) => 
    m.parts?.some((p: any) => p.type === "file" && p.mediaType?.startsWith("image/"))
  );

  // 画像があれば Vision モデル、なければ通常のテキストモデル
  const modelId = hasImage 
    ? "nvidia/nemotron-nano-12b-v2-vl" 
    : "qwen/qwen3-coder-480b-a35b-instruct";

  const result = streamText({
    model: nvidia.chat(modelId),
    messages: await convertToModelMessages(messages),
  });
  
  return result.toUIMessageStreamResponse();
}
