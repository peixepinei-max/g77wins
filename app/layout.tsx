import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "G77Wins — Cassino Online",
  description: "Slots, crash e cassino ao vivo. Bônus de boas-vindas."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
