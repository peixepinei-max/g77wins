import Link from "next/link";
import { notFound } from "next/navigation";
import { porSlug } from "@/lib/jogos";

export default async function JogoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const jogo = porSlug(slug);
  if (!jogo) notFound();

  const url = jogo.embed ?? "https://pgsoft.com/pt/games/";

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-30 bg-ink-900/95 backdrop-blur border-b border-ink-700 px-3 h-14 flex items-center gap-2">
        <Link href="/cassino" className="text-gray-400">←</Link>
        <h1 className="font-bold text-sm truncate">{jogo.nome}</h1>
      </header>

      <div className="px-3 pt-4">
        <div className="rounded-xl bg-ink-800 p-4 text-center">
          <p className="text-sm font-semibold">{jogo.nome}</p>
          <p className="text-[11px] text-gray-400 mb-4">{jogo.provider}{jogo.rtp ? ` · RTP ${jogo.rtp}%` : ""}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3 rounded-xl brand-grad text-black font-bold text-sm"
          >
            Jogar agora
          </a>
          <p className="text-[10px] text-gray-500 mt-3">Abre em nova aba, no site do provedor</p>
        </div>
      </div>
    </main>
  );
}
