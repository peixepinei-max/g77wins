"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Painel() {
  const r = useRouter();
  const [u, setU] = useState<any>(null);
  const [perfil, setPerfil] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) return r.push("/entrar");
      setU(data.user);
      supabase.from("perfis").select("*").eq("id", data.user.id).maybeSingle()
        .then(({ data: p }) => setPerfil(p));
    });
  }, [r]);

  async function sair() {
    await supabase.auth.signOut();
    r.push("/");
  }

  if (!u) return <main className="p-6 text-sm text-gray-400">Carregando...</main>;

  return (
    <main className="pb-20">
      <header className="bg-ink-900 border-b border-ink-700 px-3 h-14 flex items-center gap-3">
        <Link href="/" className="text-gray-400">←</Link>
        <h1 className="font-bold text-sm flex-1">Minha conta</h1>
        <button onClick={sair} className="text-xs text-red-400">Sair</button>
      </header>

      <section className="p-3">
        <div className="card p-4">
          <p className="text-[10px] text-gray-400">Olá</p>
          <p className="font-bold">{perfil?.nome || u.email}</p>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className="bg-ink-900 rounded-lg p-2">
              <p className="text-[9px] text-gray-400">Saldo</p>
              <p className="font-bold text-brand-500">R$ {Number(perfil?.saldo || 0).toFixed(2)}</p>
            </div>
            <div className="bg-ink-900 rounded-lg p-2">
              <p className="text-[9px] text-gray-400">Bônus</p>
              <p className="font-bold">R$ {Number(perfil?.bonus || 0).toFixed(2)}</p>
            </div>
          </div>
          <button className="brand-grad text-black font-bold text-xs rounded-lg w-full py-2 mt-3">Depositar</button>
        </div>
      </section>

      <section className="px-3 flex flex-col gap-2">
        {["Histórico de apostas", "Meus dados", "Suporte"].map(x => (
          <div key={x} className="card px-3 py-3 text-sm flex justify-between">
            {x}<span className="text-gray-500">›</span>
          </div>
        ))}
      </section>
    </main>
  );
}
