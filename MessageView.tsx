"use client";

export function MessageView({ message }: { message: any }) {
  return (
    <div className="message">
      <strong>{message.role}</strong>
      {message.parts?.map((part: any, i: number) => {
        if (part.type === "text") return <span key={i}>{part.text}</span>;
        if (typeof part.type === "string" && part.type.startsWith("tool-")) {
          const detail = part.output ?? part.input ?? "";
          return (
            <pre key={i}>
              {`[${part.type}] ${typeof detail === "string" ? detail : JSON.stringify(detail)}`}
            </pre>
          );
        }
        return null;
      })}
    </div>
  );
}