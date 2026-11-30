"use client";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageView } from "./MessageView";

export default function LearnPanel() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent/learn" }),
  });

  return (
    <div className="panel">
      <p style={{ color: "var(--muted)", margin: 0 }}>
        科目名と目的（例：「数学II の微分、予想問題を3問」）を入力してください。
      </p>
      {messages.map((m) => (
        <MessageView key={m.id} message={m} />
      ))}
      <form
        className="input-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="科目・範囲・希望する形式" />
        <button disabled={status === "streaming" || status === "submitted"}>送信</button>
      </form>
    </div>
  );
}