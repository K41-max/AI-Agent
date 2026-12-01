import { streamText, convertToModelMessages } from "ai";
import { nvidia } from "@/lib/nvidia";

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  // メッセージの中に画像が含まれているかチェック
  const hasImage = messages.some((m: any) => 
    m.parts?.some((p: any) => p.type === "file" && p.mediaType?.startsWith("image/"))
  );

  const modelId = "moonshotai/kimi-k3.1-pro";

  const result = streamText({
    model: nvidia.chat(modelId),
    messages: await convertToModelMessages(messages),
  });
  
  return result.toUIMessageStreamResponse();
}
