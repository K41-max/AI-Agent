import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { modelChain } from "@/lib/nvidia";
import { learnTools } from "@/lib/tools/learn";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const entry = modelChain("learn")[0];
  const result = streamText({
    model: entry.model,
    system: "あなたは科目別の学習コーチです。問題生成・採点・弱点分析のツールを使ってください。",
    messages: await convertToModelMessages(messages),
    tools: learnTools,
    stopWhen: stepCountIs(6),
  });
  return result.toUIMessageStreamResponse();
}