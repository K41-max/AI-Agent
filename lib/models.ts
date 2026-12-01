export const MODEL_CHAINS = {
  chat: [
    { id: "mistralai/mistral-large-4-1t-a52b", label: "Kimi K3.1 Pro", supportsTools: true },
  ],
  vision: [
    { id: "mistralai/mistral-large-4-1t-a52b", label: "Kimi K3.1 Pro", supportsTools: true },
  ],
  learn: [
    { id: "mistralai/mistral-large-4-1t-a52b", label: "Kimi K3.1 Pro", supportsTools: true },
  ],
  security: [
    { id: "moonshotai/kimi-k3.1-pro", label: "Kimi K3.1 Pro", supportsTools: true },
  ],
  research: [
    { id: "mistralai/mistral-large-4-1t-a52b", label: "Kimi K3.1 Pro", supportsTools: true },
  ],
} satisfies Record<string, ModelEntry[]>;
