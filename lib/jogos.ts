export type Jogo = {
  slug: string;
  nome: string;
  provider: string;
  categoria: "destaque" | "slots" | "crash" | "mesa";
  rtp?: number;
  embed?: string;
  busca?: string;
  img: string;
};

const CDN = "/capas";

const bruto = [
  { slug: "fortune-tiger", nome: "Fortune Tiger", provider: "PG Soft", categoria: "destaque", rtp: 96.81, embed: "https://www.pgsoft.com/pt/games/110/", busca: "Fortune Tiger PG Soft" },
  { slug: "fortune-ox", nome: "Fortune Ox", provider: "PG Soft", categoria: "destaque", rtp: 96.75, embed: "https://www.pgsoft.com/pt/games/111/", busca: "Fortune Ox PG Soft" },
  { slug: "fortune-mouse", nome: "Fortune Mouse", provider: "PG Soft", categoria: "destaque", rtp: 96.72, embed: "https://www.pgsoft.com/pt/games/112/", busca: "Fortune Mouse PG Soft" },
  { slug: "fortune-rabbit", nome: "Fortune Rabbit", provider: "PG Soft", categoria: "slots", rtp: 96.6, embed: "https://www.pgsoft.com/pt/games/113/", busca: "Fortune Rabbit PG Soft" },
  { slug: "fortune-dragon", nome: "Fortune Dragon", provider: "PG Soft", categoria: "slots", rtp: 96.53, embed: "https://www.pgsoft.com/pt/games/114/", busca: "Fortune Dragon PG Soft" },
  { slug: "fortune-gods", nome: "Fortune Gods", provider: "PG Soft", categoria: "slots", rtp: 96.44, embed: "https://www.pgsoft.com/pt/games/115/", busca: "Fortune Gods PG Soft" },
  { slug: "gates-of-olympus", nome: "Gates of Olympus", provider: "Pragmatic", categoria: "slots", rtp: 96.5, embed: "https://www.pragmaticplay.com/pt/games/", busca: "Gates of Olympus slot" },
  { slug: "sweet-bonanza", nome: "Sweet Bonanza", provider: "Pragmatic", categoria: "slots", rtp: 96.48, embed: "https://www.pragmaticplay.com/pt/games/", busca: "Sweet Bonanza slot" },
  { slug: "sugar-rush", nome: "Sugar Rush", provider: "Pragmatic", categoria: "slots", rtp: 96.5, embed: "https://www.pragmaticplay.com/pt/games/", busca: "Sugar Rush slot" },
  { slug: "big-bass", nome: "Big Bass Bonanza", provider: "Pragmatic", categoria: "slots", rtp: 96.71, embed: "https://www.pragmaticplay.com/pt/games/", busca: "Big Bass Bonanza slot" },
  { slug: "aviator", nome: "Aviator", provider: "Spribe", categoria: "crash", rtp: 97, embed: "https://spribe.co/games/aviator", busca: "Aviator Spribe" },
  { slug: "spaceman", nome: "Spaceman", provider: "Pragmatic", categoria: "crash", rtp: 96.5, embed: "https://www.pragmaticplay.com/pt/games/", busca: "Spaceman slot" },
  { slug: "mines", nome: "Mines", provider: "Spribe", categoria: "crash", rtp: 97, embed: "https://spribe.co/games/mines", busca: "Mines Spribe" },
  { slug: "crazy-time", nome: "Crazy Time", provider: "Evolution", categoria: "mesa", embed: "https://www.evolution.com/pt/games/", busca: "Crazy Time Evolution" },
  { slug: "lightning-roulette", nome: "Lightning Roulette", provider: "Evolution", categoria: "mesa", embed: "https://www.evolution.com/pt/games/", busca: "Lightning Roulette Evolution" },
  { slug: "blackjack-live", nome: "Blackjack Live", provider: "Evolution", categoria: "mesa", embed: "https://www.evolution.com/pt/games/", busca: "Blackjack Live Evolution" },
] as const;

export const jogos: Jogo[] = bruto.map(j => ({ ...j, img: `${CDN}/${j.slug}.png` }));

export const porSlug = (slug: string) => jogos.find(j => j.slug === slug);

export const destaques = jogos.filter(j => j.categoria === "destaque");
export const slots = jogos.filter(j => j.categoria === "slots");
export const rapidos = jogos.filter(j => j.categoria === "crash" || j.categoria === "mesa");
