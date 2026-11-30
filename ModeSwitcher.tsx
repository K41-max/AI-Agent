"use client";

export type UIMode = "chat" | "learn" | "security" | "research" | "image";

const LABELS: Record<UIMode, string> = {
  chat: "チャット",
  learn: "学習",
  security: "脆弱性診断",
  research: "ディープリサーチ",
  image: "画像生成",
};

export default function ModeSwitcher({
  mode,
  onChange,
}: {
  mode: UIMode;
  onChange: (m: UIMode) => void;
}) {
  return (
    <nav className="mode-switcher">
      {(Object.keys(LABELS) as UIMode[]).map((m) => (
        <button key={m} aria-pressed={mode === m} onClick={() => onChange(m)}>
          {LABELS[m]}
        </button>
      ))}
    </nav>
  );
}