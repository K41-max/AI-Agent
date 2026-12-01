"use client";
import { useState } from "react";
import ModeSwitcher, { type UIMode } from "@/components/ModeSwitcher";
import ChatPanel from "@/components/ChatPanel";
import LearnPanel from "@/components/LearnPanel";
import SecurityPanel from "@/components/SecurityPanel";
import ResearchPanel from "@/components/ResearchPanel";
import ImagePanel from "@/components/ImagePanel";

export default function Home() {
  const [mode, setMode] = useState<UIMode>("chat");
  return (
    <div className="flex w-full h-full">
      <ModeSwitcher mode={mode} onChange={setMode} />
      <main className="flex-1 flex flex-col h-full bg-[#0a0b0f] relative overflow-hidden">
        {/* 背景のグラデーション装飾 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex-1 overflow-y-auto z-10">
          {mode === "chat" && <ChatPanel />}
          {mode === "learn" && <LearnPanel />}
          {mode === "security" && <SecurityPanel />}
          {mode === "research" && <ResearchPanel />}
          {mode === "image" && <ImagePanel />}
        </div>
      </main>
    </div>
  );
}
