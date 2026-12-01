"use client";
import { clsx } from "clsx";

export function MessageView({ message }: { message: any }) {
  const isUser = message.role === "user";

  return (
    <div className={clsx("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div
        className={clsx(
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm",
          isUser ? "bg-accent text-white rounded-tr-sm" : "bg-[#16181d] border border-border rounded-tl-sm"
        )}
      >
        {message.parts?.map((part: any, i: number) => {
          if (part.type === "text") return <div key={i} className="whitespace-pre-wrap leading-relaxed">{part.text}</div>;
          if (part.type === "file" && part.mediaType?.startsWith("image/")) {
            return (
              <img key={i} src={part.url} alt="attachment" className="max-w-full rounded-lg mt-2 border border-white/10" />
            );
          }
          if (typeof part.type === "string" && part.type.startsWith("tool-")) {
            return (
              <pre key={i} className="mt-2 bg-black/50 p-2 rounded-md text-xs text-green-400 overflow-x-auto font-mono">
                {`[${part.type}] ${JSON.stringify(part.output ?? part.input)}`}
              </pre>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
