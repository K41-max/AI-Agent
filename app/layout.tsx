import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Agent | Multi-Mode",
  description: "洗練されたマルチモードAIチャット",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="dark">
      <body className="h-screen overflow-hidden flex">{children}</body>
    </html>
  );
}
