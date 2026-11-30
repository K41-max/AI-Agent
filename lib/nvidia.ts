import { createOpenAI } from "@ai-sdk/openai";
import { MODEL_CHAINS, type Mode } from "./models";

function requireKey(): string {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) {
    throw new Error("NVIDIA_API_KEY が未設定です。環境変数を設定してください。");
  }
  return key;
}

export const nvidia = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: requireKey(),
});

export function modelChain(mode: Mode) {
  return MODEL_CHAINS[mode].map((m) => ({ ...m, model: nvidia(m.id) }));
}
