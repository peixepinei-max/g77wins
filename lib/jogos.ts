"use client";
import { use } from "react";
import Link from "next/link";
import { porSlug } from "@/lib/jogos";

export default function JogoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const jogo = porSlug(slug);

  if (!jogo) {
    return (
      <main className="min-h-screen bg-black text-white grid place-items-center">
        <p>Jogo não encontrado.</p>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-black text-gray-100">
      <header className="bg-black/90 border-b border-yellow-600/40 px-3 h-12 flex items-center gap-3 shrink-0">
        <Link href="/cassino" className="text-gray-300 text-xl px-1">←</Link>
        <p className="text-sm font-bold truncate flex-1">{jogo.nome}</p>
      </header>

      {jogo.embed ? (
        <iframe
          src={jogo.embed}
          title={jogo.nome}
          allow="fullscreen; autoplay; clipboard-write; gyroscope"
          className="flex-1 w-full border-0"
        />
      ) : (
        <div className="flex-1 grid place-items-center text-center p-6">
          <p className="text-gray-400 text-sm">
            {jogo.nome} ainda não tem demo embed. Em breve.
          </p>
        </div>
      )}
    </main>
  );
}
