"use client";
import { useEffect, useState } from "react";
import { jogos } from "@/lib/jogos";

export default function JogoPage() {
  const [jogo, setJogo] = useState<any>(null);

  useEffect(() => {
    const slug = window.location.pathname.split("/").filter(Boolean).pop();
    setJogo(jogos.find((j) => j.slug === slug) ?? null);
  }, []);

  if (!jogo) {
    return (
      <main className="min-h-screen bg-black text-white grid place-items-center">
        <p className="text-sm text-gray-400">Carregando…</p>
      </main>
    );
  }

  return (
    <main className="fixed inset-0 flex flex-col bg-black text-gray-100">
      <header className="bg-black/90 border-b border-yellow-600/40 px-3 h-12 flex items-center gap-3 shrink-0">
        <a href="/cassino" className="text-gray-300 text-xl px-1">←</a>
        <p className="text-sm font-bold truncate flex-1">{jogo.nome}</p>
        <a href={jogo.embed} target="_blank" rel="noreferrer" className="text-xs text-yellow-400">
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
