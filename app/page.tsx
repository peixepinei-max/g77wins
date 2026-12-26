"use client";
import Link from "next/link";
import { destaques, slots, rapidos } from "@/lib/jogos";

const cor = (c: string) =>
  c === "crash" ? "from-blue-800 to-cyan-500"
  : c === "mesa" ? "from-emerald-800 to-lime-500"
  : "from-purple-800 to-fuchsia-500";

const emoji = (c: string) =>
  c === "crash" ? "🚀" : c === "mesa" ? "🃏" : "🎰";

function Secao({ titulo, itens }: { titulo: string; itens: { slug: string; nome: string; categoria: string; img: string }[] }) {
  return (
    <section className="px-3 pt-5">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-bold">{titulo}</h2>
        <Link href="/cassino" className="text-[11px] text-yellow-400">Ver todos</Link>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {itens.map(j => (
          <Link key={j.slug} href={`/jogo/${j.slug}`} className="w-32 shrink-0 card overflow-hidden">
            <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${cor(j.categoria)}`}>
              <span className="absolute inset-0 grid place-items-center text-2xl opacity-60">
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
              <p className="text-[8px] text-gray-400">RTP 96%</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="pb-20">
      <div className="px-3 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-yellow-400">G77WINS</span>
          <div className="flex gap-2">
            <Link href="/conta" className="text-xs px-3 py-1.5 rounded-lg border border-ink-700">Entrar</Link>
            <Link href="/conta" className="text-xs px-3 py-1.5 rounded-lg brand-grad text-black font-bold">Cadastrar</Link>
          </div>
        </div>
      </div>

      <div className="px-3 pt-4">
        <div className="rounded-xl bg-ink-800 px-3 py-2 flex items-center gap-2">
          <span className="text-xs text-gray-400">Saldo</span>
          <span className="text-lg font-black">R$ 0,00</span>
        </div>
      </div>

      <Secao titulo="Em destaque" itens={destaques} />
      <Secao titulo="Slots" itens={slots} />
      <Secao titulo="Jogos rápidos" itens={rapidos} />
    </main>
  );
}
