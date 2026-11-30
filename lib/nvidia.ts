import { createOpenAI } from "@ai-sdk/openai";
import { MODEL_CHAINS, type Mode } from "./models";

export const nvidia = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_API_KEY!,
});

/** 429 時にチェーンを順に試す薄いラッパー（streamText / generateText 呼び出し側で使用） */
export function modelChain(mode: Mode) {
  return MODEL_CHAINS[mode].map((m) => ({
    ...m,
    model: nvidia(m.id),
  }));
}