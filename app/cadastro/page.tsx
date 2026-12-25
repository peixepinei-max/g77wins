"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Cadastro() {
  const r = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    if (senha.length < 6) return setErro("Senha mínima de 6 caracteres.");
    setLoading(true); setErro("");
    const { data, error } = await supabase.auth.signUp({
      email, password: senha, options: { data: { nome } }
    });
    setLoading(false);
    if (error) return setErro(error.message);
    if (data.session) r.push("/painel");
    else setOk(true);
  }

  if (ok) return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-3xl">📧</p>
      <h1 className="font-bold mt-3">Confirme seu e-mail</h1>
      <p className="text-xs text-gray-400 mt-1">Enviamos um link de confirmação para {email}.</p>
      <Link href="/entrar" className="brand-grad text-black font-bold rounded-lg px-4 py-2 mt-4 text-sm">Ir para login</Link>
    </main>
  );

  return (
    <main className="min-h-screen flex flex-col justify-center px-6 max-w-md mx-auto">
      <Link href="/" className="text-lg font-black text-brand-500 mb-6">G77<span className="text-white">WINS</span></Link>
      <h1 className="text-xl font-bold mb-4">Criar conta</h1>
      <form onSubmit={cadastrar} className="flex flex-col gap-3">
        <input value={nome} onChange={e => setNome(e.target.value)} required placeholder="Nome"
          className="bg-ink-800 border border-ink-700 rounded-lg px-3 py-2.5 text-sm" />
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="E-mail"
          className="bg-ink-800 border border-ink-700 rounded-lg px-3 py-2.5 text-sm" />
        <input value={senha} onChange={e => setSenha(e.target.value)} type="password" required placeholder="Senha (mín. 6)"
          className="bg-ink-800 border border-ink-700 rounded-lg px-3 py-2.5 text-sm" />
        {erro && <p className="text-xs text-red-400">{erro}</p>}
        <button disabled={loading} className="brand-grad text-black font-bold rounded-lg py-2.5 text-sm">
          {loading ? "Criando..." : "Criar conta e ganhar bônus"}
        </button>
      </form>
      <Link href="/entrar" className="text-xs text-gray-400 mt-4">Já tem conta? <span className="text-brand-500">Entrar</span></Link>
    </main>
  );
}
