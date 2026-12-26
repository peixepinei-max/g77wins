export type Jogo = {
  slug: string;
  nome: string;
  provider: string;
  categoria: "destaque" | "slots" | "crash" | "mesa";
  rtp?: number;
  embed?: string;
  img: string;
};

const BASE = "https://m.icgxzz3el.com";
const pagina = (id: string) => BASE + "/" + id + "/index.html";

const IMG = "https://img.s44win.fun/games/";
const capa = (slug: string) => IMG + slug + "/icon.jpg";

const jogosBase: Omit<Jogo, "img">[] = [
  { slug: "fortune-ox", nome: "Fortune Ox", provider: "PG Soft", categoria: "destaque", rtp: 96.75, embed: pagina("98") },
  { slug: "fortune-tiger", nome: "Fortune Tiger", provider: "PG Soft", categoria: "destaque", rtp: 96.81, embed: BASE },
  { slug: "fortune-dragon", nome: "Fortune Dragon", provider: "PG Soft", categoria: "destaque", rtp: 96.53, embed: BASE },
  { slug: "fortune-horse", nome: "Fortune Horse", provider: "PG Soft", categoria: "destaque", rtp: 96.5, embed: BASE },
  { slug: "fortune-mouse", nome: "Fortune Mouse", provider: "PG Soft", categoria: "destaque", rtp: 96.72, embed: BASE },
  { slug: "fortune-snake", nome: "Fortune Snake", provider: "PG Soft", categoria: "destaque", rtp: 96.5, embed: BASE },
  { slug: "fortune-rabbit", nome: "Fortune Rabbit", provider: "PG Soft", categoria: "destaque", rtp: 96.6, embed: BASE },
  { slug: "fortune-toucan", nome: "Fortune Toucan", provider: "PG Soft", categoria: "slots", rtp: 96.5, embed: BASE },
  { slug: "fortune-gods", nome: "Fortune Gods", provider: "PG Soft", categoria: "slots", rtp: 96.44, embed: BASE },
  { slug: "oriental-prosperity", nome: "Oriental Prosperity", provider: "PG Soft", categoria: "slots", rtp: 96.4, embed: pagina("112") },
  { slug: "crypt-of-fortune", nome: "Crypt of Fortune", provider: "PG Soft", categoria: "slots", rtp: 96.3, embed: pagina("113") },
  { slug: "emoji-riches", nome: "Emoji Riches", provider: "PG Soft", categoria: "slots", rtp: 96.5, embed: pagina("114") },
  { slug: "supermarket-spree", nome: "Supermarket Spree", provider: "PG Soft", categoria: "slots", rtp: 96.5, embed: pagina("115") },
  { slug: "jurassic-kingdom", nome: "Jurassic Kingdom", provider: "PG Soft", categoria: "slots", rtp: 96.4, embed: pagina("110") },
  { slug: "gates-of-olympus", nome: "Gates of Olympus", provider: "Pragmatic", categoria: "slots", rtp: 96.5, embed: BASE },
  { slug: "sweet-bonanza", nome: "Sweet Bonanza", provider: "Pragmatic", categoria: "slots", rtp: 96.48, embed: BASE },
  { slug: "aviator", nome: "Aviator", provider: "Spribe", categoria: "crash", rtp: 97, embed: BASE },
  { slug: "mines", nome: "Mines", provider: "Spribe", categoria: "crash", rtp: 97, embed: BASE },
  { slug: "crazy-time", nome: "Crazy Time", provider: "Evolution", categoria: "mesa", embed: BASE },
  { slug: "lightning-roulette", nome: "Lightning Roulette", provider: "Evolution", categoria: "mesa", embed: BASE },
  { slug: "blackjack-live", nome: "Blackjack Live", provider: "Evolution", categoria: "mesa", embed: BASE },
];

export const jogos: Jogo[] = jogosBase.map((j) => ({ ...j, img: capa(j.slug) }));

export const porSlug = (slug: string): Jogo | undefined =>
  jogos.find((j) => j.slug === slug);

export const destaques = jogos.filter((j) => j.categoria === "destaque");
export const slots = jogos.filter((j) => j.categoria === "slots");
export const rapidos = jogos.filter(
  (j) => j.categoria === "crash" || j.categoria === "mesa"
);
