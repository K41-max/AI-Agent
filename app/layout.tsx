import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My AI Site",
  description: "マルチモード AI チャット",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}