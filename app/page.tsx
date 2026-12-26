"use client";
import Link from "next/link";
import { useState } from "react";
import { jogos } from "@/lib/jogos";

const filtros = ["Todos", "Cassino", "Fortune Tiger", "Populares"];

export default function Home() {
  const [f, setF] = useState("Todos");

  const lista = jogos.filter((j) => {
    if (f === "Fortune Tiger") return j.slug === "fortune-tiger";
    if (f === "Cassino") return j.categoria === "mesa" || j.categoria === "crash";
    return true;
  });

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700 px-3 h-14 flex items-center justify-between">
        <span className="text-lg font-black text-yellow-400">G77WINS</span>
        <div className="flex gap-2">
          <Link href="/conta" className="text-xs px-3 py-1.5 rounded-lg border border-ink-700">Entrar</Link>
          <Link href="/conta" className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500 text-black font-bold">Registre-se</Link>
        </div>
      </header>

      <div className="px-3 pt-3">
        <div className="rounded-xl bg-ink-800 px-3 py-2 flex items-center gap-2">
          <span className="text-xs text-gray-400">Saldo</span>
          <span className="text-lg font-black">R$ 0,00</span>
        </div>
      </div>

      <div className="flex gap-2 px-3 py-3 overflow-x-auto no-scrollbar">
        {filtros.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={
              "shrink-0 w-24 h-20 rounded-xl border flex flex-col items-center justify-center gap-1 text-[10px] " +
              (f === x ? "border-cyan-400 bg-ink-700" : "border-ink-700 bg-ink-800")
            }
          >
            <span className="text-lg">🎰</span>
            <span className="truncate w-full text-center px-1">{x}</span>
          </button>
        ))}
      </div>

      <div className="px-3 pb-2">
        <div className="rounded-lg bg-ink-800 border border-ink-700 px-3 py-2 text-xs font-bold">
          🔥 Populares
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 px-3">
        {lista.map((j) => (
          <Link key={j.slug} href={"/jogo/" + j.slug} className="overflow-hidden rounded-lg">
            <div className="relative aspect-square overflow-hidden bg-ink-800">
              <img
                src={j.img}
                alt={j.nome}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.style.opacity = "0"; }}
              />
            </div>
            <div className="bg-cyan-500 text-black text-[10px] font-bold px-1.5 py-1 truncate">
              {j.nome}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
