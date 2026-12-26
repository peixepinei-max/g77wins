"use client";
import { useEffect } from "react";
import Link from "next/link";
import { porSlug } from "@/lib/jogos";

export default function JogoPage({ params }: { params: { slug: string } }) {
  const jogo = porSlug(params.slug);

  useEffect(() => {
    if (jogo?.embed) {
      window.location.replace(jogo.embed);
    }
  }, [jogo]);

  return (
    <main className="min-h-screen bg-black text-gray-100 grid place-items-center px-6">
      {jogo?.embed ? (
        <div className="text-center space-y-3">
          <p className="text-sm text-gray-400">Abrindo {jogo.nome}…</p>
          <a href={jogo.embed} className="text-yellow-400 text-sm underline">
            abrir agora
          </a>
          <p className="text-xs text-gray-600">
            <Link href="/cassino">← voltar ao cassino</Link>
          </p>
        </div>
      ) : (
        <div className="text-center space-y-3">
          <p className="text-sm text-gray-400">
            {jogo ? `${jogo.nome} ainda não tem demo.` : "Jogo não encontrado."}
          </p>
          <Link href="/cassino" className="text-yellow-400 text-sm underline">
            ← voltar ao cassino
          </Link>
        </div>
      )}
    </main>
  );
}
