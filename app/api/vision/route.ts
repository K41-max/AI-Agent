import { streamText, convertToModelMessages } from "ai";
import { modelChain } from "@/lib/nvidia";

export async function POST(req: Request) {
  const { messages } = await req.json(); // image_url を含むマルチモーダルメッセージ
  const entry = modelChain("vision")[0];
  const result = streamText({
    model: entry.model,
    messages: await convertToModelMessages(messages),
  });
  return result.toUIMessageStreamResponse();
}