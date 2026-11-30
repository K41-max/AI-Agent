"use client";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageView } from "./MessageView";

export default function ResearchPanel() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/research" }),
  });

  return (
    <div className="panel">
      <p style={{ color: "var(--muted)", margin: 0 }}>
        調査テーマを入力すると、Web 検索を繰り返して根拠付きで整理します。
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
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="調べたいテーマ" />
        <button disabled={status === "streaming" || status === "submitted"}>調査</button>
      </form>
    </div>
  );
}