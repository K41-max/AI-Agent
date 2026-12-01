import { createOpenAI } from "@ai-sdk/openai";
import { MODEL_CHAINS, type Mode } from "./models";

const apiKey = process.env.NVIDIA_API_KEY;

if (!apiKey && process.env.NEXT_PHASE !== "phase-production-build") {
  throw new Error("NVIDIA_API_KEY が未設定です。RenderのEnvironment変数を確認してください。");
}

// 画像生成などで使うベースクライアントをエクスポート
export const nvidia = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: apiKey || "dummy-key-for-build",
});

// モデルチェーンを返す関数
export function modelChain(mode: Mode) {
  return MODEL_CHAINS[mode].map((m) => ({ ...m, model: nvidia.chat(m.id) }));
}
