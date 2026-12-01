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
    <main>
      <ModeSwitcher mode={mode} onChange={setMode} />
      {mode === "chat" && <ChatPanel />}
      {mode === "learn" && <LearnPanel />}
      {mode === "security" && <SecurityPanel />}
      {mode === "research" && <ResearchPanel />}
      {mode === "image" && <ImagePanel />}
    </main>
  );
}
