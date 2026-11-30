"use client";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageView } from "./MessageView";

export default function ChatPanel() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  return (
    <div className="panel">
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
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="メッセージを入力" />
        <button disabled={status === "streaming" || status === "submitted"}>送信</button>
      </form>
    </div>
  );
}