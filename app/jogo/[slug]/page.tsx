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
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-[#0b1020] via-[#0f172e] to-[#0b1020] text-gray-100">
      <header className="bg-black/50 border-b border-yellow-600/40 px-3 h-14 flex items-center gap-3 backdrop-blur">
        <Link href="/cassino" className="text-gray-300 text-lg">←</Link>
        <div className="flex-1">
          <p className="text-sm font-bold truncate">{jogo.nome}</p>
          <p className="text-[10px] text-gray-400">{jogo.provider} · RTP {jogo.rtp}% · {jogo.volatilidade}</p>
        </div>
        <span className="text-sm text-yellow-400 font-bold">R$ {saldo.toFixed(2)}</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-xs rounded-2xl p-4 bg-black/60 border border-yellow-500/30 shadow-[0_0_40px_rgba(234,179,8,0.15)]">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 3 }).map((_, c) => (
              <div key={c} className="aspect-square bg-gradient-to-b from-[#1a2238] to-[#0d1424] rounded-xl flex flex-col items-center justify-center gap-0.5 text-3xl border border-white/5">
                {(rolos[c] || []).map((s, i) => (
                  <span key={i} className={girando ? "opacity-60" : ""}>{s}</span>
                ))}
              </div>
            ))}
          </div>

          <p className="text-xs mt-4 h-5 text-center text-yellow-300 font-semibold">{msg}</p>

          <div className="flex items-center justify-center gap-3 mt-2">
            <button onClick={() => setAposta(a => Math.max(1, a - 1))} className="w-10 h-10 rounded-lg bg-white/10 text-lg font-bold disabled:opacity-40">−</button>
            <div className="text-center w-24">
              <p className="text-[9px] text-gray-400 uppercase">Aposta</p>
              <p className="font-bold text-sm">R$ {aposta}</p>
            </div>
            <button onClick={() => setAposta(a => a + 1)} className="w-10 h-10 rounded-lg bg-white/10 text-lg font-bold">+</button>
          </div>

          <button onClick={girar} disabled={girando}
            className={`w-full mt-4 rounded-xl py-3 font-black text-black text-sm disabled:opacity-60 bg-gradient-to-b from-yellow-400 to-yellow-600 shadow-lg`}>
            {girando ? "GIRANDO..." : "GIRAR"}
          </button>
        </div>
      </div>
    </main>
  );
}

