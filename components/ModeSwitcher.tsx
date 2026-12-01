"use client";
import { MessageSquare, GraduationCap, ShieldAlert, Search, Image as ImageIcon } from "lucide-react";
import { clsx } from "clsx";

export type UIMode = "chat" | "learn" | "security" | "research" | "image";

const MODES = [
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "learn", label: "Learn", icon: GraduationCap },
  { id: "security", label: "Strix Scan", icon: ShieldAlert },
  { id: "research", label: "Research", icon: Search },
  { id: "image", label: "Image Gen", icon: ImageIcon },
] as const;

export default function ModeSwitcher({
  mode,
  onChange,
}: {
  mode: UIMode;
  onChange: (m: UIMode) => void;
}) {
  return (
    <nav className="w-64 border-r border-border bg-[#0f1115] flex flex-col p-4 gap-2 h-full z-20">
      <div className="flex items-center gap-3 px-2 py-4 mb-4">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-white">A</div>
        <span className="font-semibold text-lg tracking-wide">AI Agent</span>
      </div>
      {MODES.map((m) => {
        const Icon = m.icon;
        return (
          <button
            key={m.id}
            onClick={() => onChange(m.id)}
            className={clsx(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              mode === m.id
                ? "bg-accent/15 text-accent"
                : "text-muted hover:bg-white/5 hover:text-foreground"
            )}
          >
            <Icon size={18} />
            {m.label}
          </button>
        );
      })}
    </nav>
  );
}
