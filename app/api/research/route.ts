import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { modelChain } from "@/lib/nvidia";
import { researchTools } from "@/lib/tools/research";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const entry = modelChain("research")[0];
  const result = streamText({
    model: entry.model,
    system: "あなたは調査アナリストです。searchWeb ツールを使い、複数ソースを横断して根拠付きで回答してください。",
    messages: await convertToModelMessages(messages),
    tools: researchTools,
    stopWhen: stepCountIs(8),
  });
  return result.toUIMessageStreamResponse();
}