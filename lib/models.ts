export type ModelEntry = { id: string; label: string; supportsTools: boolean };

export const MODEL_CHAINS = {
  chat: [
    { id: "nvidia/llama-3.3-nemotron-super-49b-v1", label: "Nemotron Super", supportsTools: true },
    { id: "moonshotai/kimi-k2-instruct", label: "Kimi K2", supportsTools: true },
    { id: "openai/gpt-oss-20b", label: "GPT-OSS 20B", supportsTools: true },
  ],
  vision: [
    { id: "nvidia/nemotron-nano-12b-v2-vl", label: "Nemotron VL", supportsTools: false },
    { id: "meta/muse-glimmer-30b", label: "Muse Glimmer", supportsTools: true },
  ],
  learn: [
    { id: "qwen/qwen3-coder-480b-a35b-instruct", label: "Qwen3 Coder 480B", supportsTools: true },
    { id: "nvidia/llama-3.3-nemotron-super-49b-v1", label: "Nemotron Super", supportsTools: true },
    { id: "openai/gpt-oss-20b", label: "GPT-OSS 20B", supportsTools: true },
  ],
  security: [
    { id: "qwen/qwen3-coder-480b-a35b-instruct", label: "Qwen3 Coder 480B", supportsTools: true },
    { id: "moonshotai/kimi-k2-instruct", label: "Kimi K2", supportsTools: true },
  ],
  research: [
    { id: "moonshotai/kimi-k2-instruct", label: "Kimi K2", supportsTools: true },
    { id: "nvidia/llama-3.3-nemotron-super-49b-v1", label: "Nemotron Super", supportsTools: true },
  ],
} satisfies Record<string, ModelEntry[]>;

export type Mode = keyof typeof MODEL_CHAINS;