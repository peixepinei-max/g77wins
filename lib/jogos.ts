export type Jogo = {
  slug: string;
  nome: string;
  provider: string;
  categoria: "destaque" | "slots" | "crash" | "mesa";
  rtp?: number;
  embed?: string;
  img: string;
};

const CDN = "/capas";

const bruto = [
  { slug: "fortune-tiger", nome: "Fortune Tiger", provider: "PG Soft", categoria: "destaque", rtp: 96.81, embed: "https://m.icgxzz3el.com/game/fortune-tiger" },
  { slug: "fortune-ox", nome: "Fortune Ox", provider: "PG Soft", categoria: "destaque", rtp: 96.75, embed: "https://m.icgxzz3el.com/game/fortune-ox" },
  { slug: "fortune-mouse", nome: "Fortune Mouse", provider: "PG Soft", categoria: "destaque", rtp: 96.72, embed: "https://m.icgxzz3el.com/game/fortune-mouse" },
  { slug: "fortune-rabbit", nome: "Fortune Rabbit", provider: "PG Soft", categoria: "slots", rtp: 96.6 },
  { slug: "fortune-dragon", nome: "Fortune Dragon", provider: "PG Soft", categoria: "slots", rtp: 96.53 },
  { slug: "fortune-gods", nome: "Fortune Gods", provider: "PG Soft", categoria: "slots", rtp: 96.44 },
  { slug: "gates-of-olympus", nome: "Gates of Olympus", provider: "Pragmatic", categoria: "slots", rtp: 96.5 },
  { slug: "sweet-bonanza", nome: "Sweet Bonanza", provider: "Pragmatic", categoria: "slots", rtp: 96.48 },
  { slug: "sugar-rush", nome: "Sugar Rush", provider: "Pragmatic", categoria: "slots", rtp: 96.5 },
  { slug: "big-bass", nome: "Big Bass Bonanza", provider: "Pragmatic", categoria: "slots", rtp: 96.71 },
  { slug: "aviator", nome: "Aviator", provider: "Spribe", categoria: "crash", rtp: 97 },
  { slug: "spaceman", nome: "Spaceman", provider: "Pragmatic", categoria: "crash", rtp: 96.5 },
  { slug: "mines", nome: "Mines", provider: "Spribe", categoria: "crash", rtp: 97 },
  { slug: "crazy-time", nome: "Crazy Time", provider: "Evolution", categoria: "mesa" },
  { slug: "lightning-roulette", nome: "Lightning Roulette", provider: "Evolution", categoria: "mesa" },
  { slug: "blackjack-live", nome: "Blackjack Live", provider: "Evolution", categoria: "mesa" },
] as const;

export const jogos: Jogo[] = bruto.map(j => ({ ...j, img: `${CDN}/${j.slug}.png` }));

export const porSlug = (slug: string) => jogos.find(j => j.slug === slug);

export const destaques = jogos.filter(j => j.categoria === "destaque");
export const slots = jogos.filter(j => j.categoria === "slots");
export const rapidos = jogos.filter(j => j.categoria === "crash" || j.categoria === "mesa");
