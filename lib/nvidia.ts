import { createOpenAI } from "@ai-sdk/openai";
import { MODEL_CHAINS, type Mode } from "./models";

export function modelChain(mode: Mode) {
  const apiKey = process.env.NVIDIA_API_KEY;

  // ビルド時の静的解析（ページデータ収集）では環境変数が無いため、
  // ビルドフェーズ以外でのみエラーを投げるようにする
  if (!apiKey && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("NVIDIA_API_KEY が未設定です。RenderのEnvironment変数を確認してください。");
  }

  const nvidia = createOpenAI({
    baseURL: "https://integrate.api.nvidia.com/v1",
    apiKey: apiKey || "dummy-key-for-build",
  });

  return MODEL_CHAINS[mode].map((m) => ({ ...m, model: nvidia(m.id) }));
}
