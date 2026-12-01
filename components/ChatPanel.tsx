"use client";
import { useState, useRef } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Send, ImagePlus, X } from "lucide-react";
import { MessageView } from "./MessageView";

export default function ChatPanel() {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !files) return;
    
    // AI SDK v6: files を渡すと自動で Base64 / FileUIPart に変換されます
    sendMessage({ text: input || "この画像について説明してください", files: files || undefined });
    
    setInput("");
    setFiles(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto p-4">
      <div className="flex-1 overflow-y-auto space-y-6 pb-24">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-muted space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
              <ImagePlus size={32} />
            </div>
            <p>画像を送信したり、質問を入力してください</p>
          </div>
        )}
        {messages.map((m) => (
          <MessageView key={m.id} message={m} />
        ))}
      </div>

      <div className="fixed bottom-0 left-64 right-0 p-4 bg-gradient-to-t from-[#0a0b0f] to-transparent">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative bg-[#16181d] border border-border rounded-2xl p-2 shadow-lg flex flex-col gap-2">
          {files && (
            <div className="flex items-center gap-2 px-2 pt-2">
              <div className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-md flex items-center gap-1">
                <ImagePlus size={12} /> 画像が添付されました
                <button type="button" onClick={() => setFiles(null)} className="hover:text-white ml-1"><X size={12}/></button>
              </div>
            </div>
          )}
          <div className="flex items-end gap-2 px-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-muted hover:text-foreground transition-colors"
            >
              <ImagePlus size={20} />
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={(e) => setFiles(e.target.files)}
              className="hidden"
            />
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="メッセージを入力..."
              className="flex-1 bg-transparent border-none outline-none resize-none max-h-32 py-2 text-sm placeholder:text-muted"
              rows={1}
            />
            <button
              type="submit"
              disabled={status === "streaming" || status === "submitted" || (!input.trim() && !files)}
              className="p-2 bg-accent hover:bg-accent/80 text-white rounded-xl disabled:opacity-50 transition-all"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
