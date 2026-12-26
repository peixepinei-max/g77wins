export type Jogo = {
  slug: string; nome: string; provider: string; rtp: number;
  volatilidade: "baixa" | "média" | "alta"; maxWin: string;
  img: string; embed?: string; categoria: "destaque" | "slots" | "crash" | "mesa";
};

const CDN = "https://cdn.jsdelivr.net/gh/malvinasbsb/imgs-jogos@main";

export const jogos: Jogo[] = [
  { slug:"fortune-tiger", nome:"Fortune Tiger", provider:"PG Soft", rtp:96.81, volatilidade:"alta", maxWin:"2500x", img:`${CDN}/tiger.png`, embed:"https://m.pgsoft-games.com/126/index.html", categoria:"destaque" },
  { slug:"fortune-ox", nome:"Fortune Ox", provider:"PG Soft", rtp:96.75, volatilidade:"alta", maxWin:"2500x", img:`${CDN}/ox.png`, embed:"https://m.pgsoft-games.com/98/index.html", categoria:"destaque" },
  { slug:"fortune-mouse", nome:"Fortune Mouse", provider:"PG Soft", rtp:96.72, volatilidade:"alta", maxWin:"2500x", img:`${CDN}/mouse.png`, embed:"https://m.pgsoft-games.com/68/index.html", categoria:"destaque" },
  { slug:"fortune-rabbit", nome:"Fortune Rabbit", provider:"PG Soft", rtp:96.60, volatilidade:"média", maxWin:"2500x", img:`${CDN}/rabbit.png`, embed:"https://m.pgsoft-games.com/1543462/index.html", categoria:"slots" },
  { slug:"fortune-dragon", nome:"Fortune Dragon", provider:"PG Soft", rtp:96.53, volatilidade:"alta", maxWin:"2500x", img:`${CDN}/dragon.png`, embed:"https://m.pgsoft-games.com/1695365/index.html", categoria:"slots" },
  { slug:"fortune-gods", nome:"Fortune Gods", provider:"PG Soft", rtp:96.44, volatilidade:"alta", maxWin:"5000x", img:`${CDN}/gods.png`, categoria:"slots" },
  { slug:"gates-olympus", nome:"Gates of Olympus", provider:"Pragmatic", rtp:96.50, volatilidade:"alta", maxWin:"5000x", img:`${CDN}/olympus.png`, categoria:"slots" },
  { slug:"sweet-bonanza", nome:"Sweet Bonanza", provider:"Pragmatic", rtp:96.48, volatilidade:"alta", maxWin:"21100x", img:`${CDN}/bonanza.png`, categoria:"slots" },
  { slug:"sugar-rush", nome:"Sugar Rush", provider:"Pragmatic", rtp:96.50, volatilidade:"alta", maxWin:"25000x", img:`${CDN}/sugar.png`, categoria:"slots" },
  { slug:"big-bass", nome:"Big Bass Bonanza", provider:"Pragmatic", rtp:96.71, volatilidade:"média", maxWin:"4500x", img:`${CDN}/bass.png`, categoria:"slots" },
  { slug:"aviator", nome:"Aviator", provider:"Spribe", rtp:97.00, volatilidade:"média", maxWin:"1000x", img:`${CDN}/aviator.png`, categoria:"crash" },
  { slug:"spaceman", nome:"Spaceman", provider:"Pragmatic", rtp:96.50, volatilidade:"média", maxWin:"5000x", img:`${CDN}/spaceman.png`, categoria:"crash" },
  { slug:"mines", nome:"Mines", provider:"Spribe", rtp:97.00, volatilidade:"média", maxWin:"500x", img:`${CDN}/mines.png`, categoria:"crash" },
  { slug:"crazy-time", nome:"Crazy Time", provider:"Evolution", rtp:96.08, volatilidade:"média", maxWin:"5000x", img:`${CDN}/crazy.png`, categoria:"mesa" },
  { slug:"lightning-roulette", nome:"Lightning Roulette", provider:"Evolution", rtp:97.10, volatilidade:"média", maxWin:"500x", img:`${CDN}/roleta.png`, categoria:"mesa" },
  { slug:"blackjack", nome:"Blackjack Live", provider:"Evolution", rtp:99.28, volatilidade:"baixa", maxWin:"2x", img:`${CDN}/blackjack.png`, categoria:"mesa" }
];

export const porSlug = (s: string) => jogos.find(j => j.slug === s);

