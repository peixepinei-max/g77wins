"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Entrar() {
  const r = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setErro("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    setLoading(false);
    if (error) return setErro("E-mail ou senha inválidos.");
    r.push("/painel");
  }

  return (
    <main className="min-h-screen flex flex-col justify-center px-6 max-w-md mx-auto">
      <Link href="/" className="text-lg font-black text-brand-500 mb-6">G77<span className="text-white">WINS</span></Link>
      <h1 className="text-xl font-bold mb-4">Entrar</h1>
      <form onSubmit={entrar} className="flex flex-col gap-3">
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="E-mail"
          className="bg-ink-800 border border-ink-700 rounded-lg px-3 py-2.5 text-sm" />
        <input value={senha} onChange={e => setSenha(e.target.value)} type="password" required placeholder="Senha"
          className="bg-ink-800 border border-ink-700 rounded-lg px-3 py-2.5 text-sm" />
        {erro && <p className="text-xs text-red-400">{erro}</p>}
        <button disabled={loading} className="brand-grad text-black font-bold rounded-lg py-2.5 text-sm">
          {loading ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <Link href="/cadastro" className="text-xs text-gray-400 mt-4">Não tem conta? <span className="text-brand-500">Cadastre-se</span></Link>
    </main>
  );
}
