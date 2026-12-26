"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { porSlug } from "@/lib/jogos";

export default function JogoPage() {
  const { slug } = useParams<{ slug: string }>();
  const jogo = porSlug(slug);
  const [falhou, setFalhou] = useState(false);

  if (!jogo) {
    return (
      <main className="p-6 text-center">
        <p className="mb-3">Jogo não encontrado.</p>
        <Link href="/cassino" className="text-yellow-400">Voltar ao cassino</Link>
      </main>
    );
  }

  const url = jogo.embed && jogo.embed.length > 0 ? jogo.embed : "https://m.icgxzz3el.com";
  const busca = "https://www.google.com/search?q=" + encodeURIComponent(jogo.nome + " " + jogo.provider);

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700 px-3 h-14 flex items-center gap-2">
        <Link href="/cassino" className="text-gray-400">←</Link>
        <h1 className="font-bold text-sm truncate">{jogo.nome}</h1>
      </header>

      <div className="px-3 pt-4">
        <div className="rounded-xl bg-ink-800 p-4 text-center">
          <div className="relative h-40 mb-3 rounded-lg overflow-hidden bg-ink-700">
            <img
              src={jogo.img}
              alt={jogo.nome}
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.opacity = "0"; }}
            />
          </div>

          <p className="text-sm font-semibold">{jogo.nome}</p>
          <p className="text-[11px] text-gray-400 mb-4">
            {jogo.provider}
            {jogo.rtp ? " · RTP " + jogo.rtp + "%" : ""}
          </p>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 rounded-xl brand-grad text-black font-bold text-sm"
          >
            Jogar agora
          </a>

          <button
            onClick={() => setFalhou((v) => !v)}
            className="mt-2 text-[11px] text-gray-400 underline"
          >
            Não abriu?
          </button>

          {falhou && (
            <div className="mt-3 rounded-lg bg-ink-900 border border-ink-700 p-3 text-left">
              <p className="text-[11px] text-gray-300 mb-2">
                Se a tela não abriu, o provedor pode ter bloqueado o acesso.
                Tente de novo ou busque o jogo:
              </p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[11px] text-yellow-400 mb-1"
              >
                → Tentar de novo
              </a>
              <a
                href={busca}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[11px] text-yellow-400"
              >
                → Buscar no Google
              </a>
            </div>
          )}

          <p className="text-[10px] text-gray-500 mt-3">
            Abre em nova aba, no site do provedor
          </p>
        </div>
      </div>
    </main>
  );
}
