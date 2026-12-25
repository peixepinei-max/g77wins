"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { jogos } from "@/lib/jogos";

function Card({ j }: { j: (typeof jogos)[number] }) {
  return (
    <Link href={`/jogo/${j.slug}`} className="relative shrink-0 w-[132px] group">
      <div className="card overflow-hidden">
        <div className="relative aspect-[3/4] bg-ink-800">
          <img src={j.img} alt={j.nome} className="w-full h-full object-cover" loading="lazy" />
          <span className="absolute top-1.5 left-1.5 text-[9px] font-bold bg-black/70 text-brand-500 px-1.5 py-[2px] rounded">
            JOGAR
          </span>
        </div>
        <div className="p-1.5">
          <p className="text-[11px] font-semibold truncate">{j.nome}</p>
          <p className="text-[9px] text-gray-400">RTP {j.rtp}%</p>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [bonus, setBonus] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBonus(true), 2500);
    return () => clearTimeout(t);
  }, []);

  const destaques = jogos.filter(j => j.categoria === "destaque");
  const slots = jogos.filter(j => j.categoria === "slots");
  const crash = jogos.filter(j => j.categoria === "crash");
  const mesa = jogos.filter(j => j.categoria === "mesa");

  return (
    <main className="pb-24">
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700">
        <div className="flex items-center gap-2 px-3 h-14">
          <Link href="/" className="text-lg font-black text-brand-500 tracking-tight">G77<span className="text-white">WINS</span></Link>
          <div className="flex-1" />
          <Link href="/entrar" className="text-xs border border-ink-700 rounded-lg px-3 py-1.5">Entrar</Link>
          <Link href="/cadastro" className="text-xs brand-grad text-black font-bold rounded-lg px-3 py-1.5">Cadastrar</Link>
        </div>
        <div className="flex gap-4 px-3 pb-2 text-[11px] text-gray-400 overflow-x-auto no-scrollbar">
          <Link href="/cassino" className="text-brand-500 font-semibold">Cassino</Link>
          <Link href="/cassino">Slots</Link>
          <Link href="/cassino">Crash</Link>
          <Link href="/cassino">Ao Vivo</Link>
          <Link href="/painel">Minha conta</Link>
        </div>
      </header>

      <section className="px-3 pt-3">
        <div className="relative rounded-xl overflow-hidden card">
          <img src="https://cdn.jsdelivr.net/gh/malvinasbsb/imgs-jogos@main/banner-home.png" alt="Bônus" className="w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent flex flex-col justify-center p-4">
            <p className="text-[10px] text-brand-500 font-bold tracking-wider">BÔNUS DE BOAS-VINDAS</p>
            <h1 className="text-xl font-black leading-tight mt-1">100% ATÉ<br />R$ 1.000</h1>
            <p className="text-[10px] text-gray-300 mt-1">+ 200 rodadas grátis</p>
            <Link href="/cadastro" className="brand-grad text-black text-xs font-bold rounded-lg px-3 py-1.5 w-fit mt-2">Resgatar</Link>
          </div>
        </div>
      </section>

      <section className="px-3 mt-3">
        <div className="card p-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400">Saldo</p>
            <p className="text-base font-bold">R$ 0,00</p>
          </div>
          <div className="flex gap-2">
            <Link href="/painel" className="text-xs border border-ink-700 rounded-lg px-3 py-1.5">Depositar</Link>
            <Link href="/cadastro" className="text-xs brand-grad text-black font-bold rounded-lg px-3 py-1.5">Criar conta</Link>
          </div>
        </div>
      </section>

      {[{ t: "Em destaque", d: destaques }, { t: "Slots", d: slots }].map(sec => (
        <section key={sec.t} className="mt-5">
          <div className="flex items-center justify-between px-3 mb-2">
            <h2 className="text-sm font-bold">{sec.t}</h2>
            <Link href="/cassino" className="text-[10px] text-brand-500">Ver todos</Link>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar px-3">
            {sec.d.map(j => <Card key={j.slug} j={j} />)}
          </div>
        </section>
      ))}

      <section className="mt-5 px-3">
        <h2 className="text-sm font-bold mb-2">Jogos rápidos</h2>
        <div className="grid grid-cols-4 gap-2">
          {[...crash, ...mesa].map(j => (
            <Link key={j.slug} href={`/jogo/${j.slug}`} className="card p-1.5 text-center">
              <img src={j.img} alt={j.nome} className="w-full aspect-square object-cover rounded-md" loading="lazy" />
              <p className="text-[9px] mt-1 truncate">{j.nome}</p>
            </Link>
          ))}
        </div>
      </section>

      {bonus && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6" onClick={() => setBonus(false)}>
          <div className="card p-5 w-full max-w-sm text-center" onClick={e => e.stopPropagation()}>
            <p className="text-3xl">🎁</p>
            <h3 className="font-black text-lg mt-2">Bônus liberado!</h3>
            <p className="text-xs text-gray-400 mt-1">Crie sua conta e ganhe até R$ 1.000 + 200 giros grátis.</p>
            <Link href="/cadastro" className="brand-grad text-black text-sm font-bold rounded-lg px-4 py-2 block mt-3">Quero meu bônus</Link>
            <button onClick={() => setBonus(false)} className="text-[11px] text-gray-500 mt-2">Agora não</button>
          </div>
        </div>
      )}

      <footer className="mt-8 px-3 text-[10px] text-gray-500">
        <p>Jogue com responsabilidade. +18</p>
        <p className="mt-1">G77Wins © {new Date().getFullYear()}</p>
      </footer>
    </main>
  );
}
