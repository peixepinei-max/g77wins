"use client";
import Link from "next/link";
import { useState } from "react";
import { jogos } from "@/lib/jogos";

const filtros = ["Todos", "Slots", "Crash", "Ao Vivo"] as const;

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
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700 px-3 h-14 flex items-center gap-3">
        <Link href="/" className="text-gray-400">←</Link>
        <h1 className="font-bold text-sm">Cassino</h1>
      </header>

      <div className="flex gap-2 px-3 py-3 overflow-x-auto no-scrollbar">
        {filtros.map(x => (
          <button key={x} onClick={() => setF(x)}
            className={`text-xs px-3 py-1.5 rounded-lg border whitespace-nowrap ${f === x ? "brand-grad text-black font-bold border-transparent" : "border-ink-700 text-gray-300"}`}>
            {x}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 px-3">
        {lista.map(j => (
          <Link key={j.slug} href={`/jogo/${j.slug}`} className="card overflow-hidden">
            <div className="relative aspect-[3/4] bg-ink-800">
              <img src={j.img} alt={j.nome} className="w-full h-full object-cover" loading="lazy" />
              <span className="absolute top-1 left-1 text-[8px] font-bold bg-black/70 text-brand-500 px-1 rounded">JOGAR</span>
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
