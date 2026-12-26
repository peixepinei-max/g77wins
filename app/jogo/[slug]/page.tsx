"use client";
import Link from "next/link";
import { porSlug } from "@/lib/jogos";

export default function JogoPage({ params }: { params: { slug: string } }) {
  const jogo = porSlug(params.slug);

  if (!jogo) {
    return (
      <main className="min-h-screen bg-black text-white grid place-items-center">
        <p className="text-sm text-gray-400">Jogo não encontrado.</p>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-black text-gray-100">
      <header className="bg-black/90 border-b border-yellow-600/40 px-3 h-12 flex items-center gap-3 shrink-0">
        <Link href="/cassino" className="text-gray-300 text-xl px-1">←</Link>
        <p className="text-sm font-bold truncate flex-1">{jogo.nome}</p>
        <a href={jogo.embed} target="_blank" rel="noreferrer" className="text-[11px] text-yellow-400">
          abrir fora
        </a>
      </header>

      {jogo.embed ? (
        <iframe
          src={jogo.embed}
          title={jogo.nome}
          allow="fullscreen; autoplay; clipboard-write; gyroscope"
          className="flex-1 w-full border-0 bg-black"
        />
      ) : (
        <div className="flex-1 grid place-items-center text-center p-6">
          <p className="text-gray-400 text-sm">
            {jogo.nome} ainda não tem demo embed disponível.
          </p>
        </div>
      )}
    </main>
  );
}
