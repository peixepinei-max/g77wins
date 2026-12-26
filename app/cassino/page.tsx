"use client";
import Link from "next/link";
import { useState } from "react";
import { jogos } from "@/lib/jogos";

const filtros = ["Todos", "Slots", "Crash", "Ao Vivo"] as const;

const cor = (c: string) =>
  c === "destaque" ? "from-red-700 to-yellow-500"
  : c === "crash" ? "from-blue-800 to-cyan-500"
  : c === "mesa" ? "from-emerald-800 to-lime-500"
  : "from-purple-800 to-fuchsia-500";

const emoji = (c: string) =>
  c === "destaque" ? "🐯" : c === "crash" ? "🚀" : c === "mesa" ? "🃏" : "🎰";

export default function Cassino() {
  const [f, setF] = useState<(typeof filtros)[number]>("Todos");
  const lista = jogos.filter(j => {
    if (f === "Todos") return true;
    if (f === "Ao Vivo") return j.categoria === "mesa";
    if (f === "Crash") return j.categoria === "crash";
    return j.categoria === "slots" || j.categoria === "destaque";
  });

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700 px-3 h-14 flex items-center gap-2">
        <Link href="/" className="text-gray-400">←</Link>
        <h1 className="font-bold text-sm">Cassino</h1>
      </header>

      <div className="flex gap-2 px-3 py-3 overflow-x-auto no-scrollbar">
        {filtros.map(x => (
          <button key={x} onClick={() => setF(x)}
            className={`text-xs px-3 py-1.5 rounded-lg border whitespace-nowrap ${f === x ? "brand-grad text-black font-bold" : "bg-ink-800 border-ink-700"}`}>
            {x}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 px-3">
        {lista.map(j => (
          <Link key={j.slug} href={`/jogo/${j.slug}`} className="card overflow-hidden">
            <div className={`relative aspect-[3/4] overflow-hidden bg-gradient-to-br ${cor(j.categoria)}`}>
              <span className="absolute inset-0 grid place-items-center text-3xl opacity-60">
                {emoji(j.categoria)}
              </span>
              <img
                src={j.img}
                alt={j.nome}
                className="relative w-full h-full object-cover"
                loading="lazy"
                onError={e => { e.currentTarget.style.opacity = "0"; }}
              />
            </div>
            <div className="p-1.5">
              <p className="text-[10px] font-semibold truncate">{j.nome}</p>
              <p className="text-[8px] text-gray-400">{j.provider}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
