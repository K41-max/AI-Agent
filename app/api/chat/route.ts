import { streamText, convertToModelMessages } from "ai";
import { modelChain } from "@/lib/nvidia";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const chain = modelChain("chat");

  for (const entry of chain) {
    try {
      const result = streamText({
        model: entry.model,
        messages: await convertToModelMessages(messages),
      });
      return result.toUIMessageStreamResponse();
    } catch (e: any) {
      if (e?.statusCode === 429) continue; // 次のモデルへ
      throw e;
    }
  }
  return new Response("All models rate-limited", { status: 429 });
}