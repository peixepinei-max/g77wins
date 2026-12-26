"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { porSlug } from "@/lib/jogos";

const SIMBOLOS = ["🐯", "🐂", "🐭", "💎", "🍀", "7️⃣", "⭐", "🔔"];

export default function Jogo() {
  const { slug } = useParams<{ slug: string }>();
  const jogo = porSlug(slug);

  const [rolos, setRolos] = useState<string[][]>([[], [], []]);
  const [girando, setGirando] = useState(false);
  const [saldo, setSaldo] = useState(1000);
  const [aposta, setAposta] = useState(5);
  const [msg, setMsg] = useState("Aposte e gire");
  const timer = useRef<any>(null);

  const sorteia = () => Array.from({ length: 3 }, () => SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)]);

  useEffect(() => {
    setRolos([sorteia(), sorteia(), sorteia()]);
    return () => clearInterval(timer.current);
  }, [slug]);

  function girar() {
    if (girando) return;
    if (saldo < aposta) { setMsg("Saldo insuficiente"); return; }
    setGirando(true);
    setSaldo(s => s - aposta);
    setMsg("Girando...");

    timer.current = setInterval(() => {
      setRolos([sorteia(), sorteia(), sorteia()]);
    }, 90);

    setTimeout(() => {
      clearInterval(timer.current);
      const final = [sorteia(), sorteia(), sorteia()];
      setRolos(final);
      setGirando(false);
      
if (String(final[0]) === String(final[1]) && String(final[1]) === String(final[2])) {
      const ganho = aposta * (String(final[0]) === "💎" ? 50 : 12);
        setSaldo(s => s + ganho);
        setMsg(`🎉 Trinca! +R$ ${ganho.toFixed(2)}`);
      } else if (String(final[0]) === String(final[1]) || String(final[1]) === String(final[2])) {
        const ganho = aposta * 2;
        setSaldo(s => s + ganho);
        setMsg(`Par! +R$ ${ganho.toFixed(2)}`);
      } else {
        setMsg("Tente novamente");
      }
    }, 1600);
  }

  if (!jogo) return <main className="p-6">Jogo não encontrado.</main>;

  return (
    <main className="min-h-screen flex flex-col">
      <header className="bg-ink-900 border-b border-ink-700 px-3 h-14 flex items-center gap-3">
        <Link href="/cassino" className="text-gray-400">←</Link>
        <div className="flex-1">
          <p className="text-sm font-bold truncate">{jogo.nome}</p>
          <p className="text-[10px] text-gray-400">{jogo.provider} · RTP {jogo.rtp}% · {jogo.volatilidade}</p>
        </div>
        <span className="text-xs text-brand-500 font-bold">R$ {saldo.toFixed(2)}</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="card p-4 grid grid-cols-3 gap-2 w-full max-w-xs">
          {Array.from({ length: 3 }).map((_, c) => (
            <div key={c} className="aspect-square bg-ink-900 rounded-lg flex flex-col items-center justify-center gap-0.5 text-2xl border border-ink-700 overflow-hidden">
              {(rolos[c] || []).map((s, i) => (
                <span key={i} className={girando ? "opacity-60" : ""}>{s}</span>
              ))}
            </div>
          ))}
        </div>

        <p className="text-xs mt-4 h-5 text-center text-gray-300">{msg}</p>

        <div className="flex items-center gap-2 mt-3">
          <button onClick={() => setAposta(a => Math.max(1, a - 1))} className="w-10 h-10 card rounded-lg">−</button>
          <div className="text-center w-24">
            <p className="text-[9px] text-gray-500">Aposta</p>
            <p className="font-bold text-sm">R$ {aposta}</p>
          </div>
          <button onClick={() => setAposta(a => a + 1)} className="w-10 h-10 card rounded-lg">+</button>
        </div>

        <button onClick={girar} disabled={girando}
          className={`brand-grad text-black font-black text-sm rounded-xl px-10 py-3 mt-4 ${girando ? "opacity-60" : ""}`}>
          {girando ? "GIRANDO..." : "GIRAR"}
        </button>
      </div>
    </main>
  );
}

