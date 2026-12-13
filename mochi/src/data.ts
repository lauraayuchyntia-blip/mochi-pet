export type Food = string;
export interface PetDef {
  id: string; name: string; kind: "cat" | "bunny" | "dog" | "panda" | "chick"; price: number; fav: string; hate: string;
  c: { body: string; belly: string; inner: string; dark: string };
  th: { acc: string; soft: string; line: string; sky: string; mid: string; bot: string; h1: string; h2: string };
}
export const PETS: PetDef[] = [
  { id: "mochi", name: "Mochi", kind: "cat", price: 0, fav: "fish", hate: "carrot", c: { body: "#ffc9dd", belly: "#fff0f6", inner: "#ff9fbe", dark: "#ff9fbe" },
    th: { acc: "#ff7fa6", soft: "#fff0f6", line: "#ffd0e1", sky: "#9fdcff", mid: "#eaf7ff", bot: "#fff3f8", h1: "#bfecb8", h2: "#a8e3a0" } },
  { id: "kiko", name: "Kiko", kind: "bunny", price: 80, fav: "carrot", hate: "fish", c: { body: "#efe6ff", belly: "#ffffff", inner: "#ffb9d6", dark: "#cbb8ff" },
    th: { acc: "#9a7bff", soft: "#f4efff", line: "#dccfff", sky: "#b9c8ff", mid: "#eef0ff", bot: "#fbf3ff", h1: "#d9d2f7", h2: "#c8bdf0" } },
  { id: "pochi", name: "Pochi", kind: "dog", price: 160, fav: "steak", hate: "cheese", c: { body: "#e9b98a", belly: "#fff1dc", inner: "#c58b57", dark: "#c58b57" },
    th: { acc: "#ff9a3c", soft: "#fff4e6", line: "#ffd9a8", sky: "#ffd9a6", mid: "#fff1dc", bot: "#fffaf0", h1: "#d3e59b", h2: "#bfd884" } },
  { id: "momo", name: "Momo", kind: "panda", price: 300, fav: "pudding", hate: "sushi", c: { body: "#ffffff", belly: "#ffffff", inner: "#ffb3c8", dark: "#3a3340" },
    th: { acc: "#3fb984", soft: "#ecfaf3", line: "#bfe8d3", sky: "#a9e8d2", mid: "#eefaf5", bot: "#f7fff9", h1: "#a5dba9", h2: "#8dcd96" } },
  { id: "piyo", name: "Piyo", kind: "chick", price: 500, fav: "bread", hate: "egg", c: { body: "#ffe27a", belly: "#fff3b5", inner: "#ffa733", dark: "#ffd24a" },
    th: { acc: "#f2a900", soft: "#fff9e0", line: "#ffe58a", sky: "#ffe9a0", mid: "#fff8d8", bot: "#fffdf2", h1: "#cfe88c", h2: "#b9da73" } },
];
export type Cat = "food" | "toy" | "wear" | "deco" | "wall" | "misc";
export interface Item { id: string; cat: Cat; rar: number; price: number; hu?: number; ha?: number; xp?: number; ic?: string; c?: string; c2?: string; slot?: string }
const F = (id: string, rar: number, price: number, hu: number, ha: number, xp: number, ic: string, c: string, c2: string): Item => ({ id, cat: "food", rar, price, hu, ha, xp, ic, c, c2 });
export const ITEMS: Item[] = [
  F("apple", 0, 5, 15, 2, 3, "disc", "#ff5d6c", "#5ec36b"), F("bread", 0, 6, 18, 1, 3, "oval", "#e2a65a", "#f6d9a0"), F("carrot", 0, 6, 16, 3, 3, "carrot", "#ff9a3c", "#5ec36b"),
  F("cookie", 0, 8, 20, 10, 4, "disc", "#d9a257", "#6b4226"), F("banana", 0, 7, 17, 3, 3, "banana", "#ffe14d", "#8a6a1f"),
  F("fish", 1, 15, 35, 8, 8, "fish", "#6cc6ff", "#4aa8e8"), F("egg", 1, 14, 30, 4, 6, "oval", "#fff6e5", "#ffc93c"), F("cheese", 1, 16, 32, 6, 7, "wedge", "#ffd23f", "#e0a800"),
  F("milk", 1, 12, 22, 10, 5, "bowl", "#ffffff", "#dfe9f5"), F("sandwich", 1, 18, 38, 5, 8, "wedge", "#f6d9a0", "#5ec36b"),
  F("sushi", 2, 30, 45, 12, 12, "oval", "#ffffff", "#ff8a7a"), F("pizza", 2, 28, 48, 14, 12, "wedge", "#ffcc66", "#e0452b"), F("icecream", 2, 25, 25, 25, 10, "cone", "#ffb3d1", "#e8b36a"),
  F("donut", 2, 24, 30, 22, 10, "disc", "#f2a0c0", "#ffffff"), F("soup", 2, 26, 42, 10, 11, "bowl", "#ff9a5a", "#ffffff"),
  F("cake", 3, 40, 55, 28, 18, "cake", "#ff9fbe", "#fff4e0"), F("steak", 3, 50, 70, 12, 20, "oval", "#b85c3a", "#f3d9c0"), F("pudding", 3, 42, 40, 30, 18, "bowl", "#ffd27a", "#7a4a1f"),
  F("goldenapple", 4, 0, 100, 50, 60, "disc", "#ffd23f", "#fff3b8"), F("rainbowcake", 4, 0, 100, 70, 75, "cake", "#ff9fbe", "rainbow"),
  { id: "medicine", cat: "misc", rar: 0, price: 30 },
  { id: "ball", cat: "toy", rar: 0, price: 40, ha: 15 }, { id: "yarn", cat: "toy", rar: 0, price: 60, ha: 18 }, { id: "plush", cat: "toy", rar: 1, price: 90, ha: 22 },
  { id: "drum", cat: "toy", rar: 2, price: 120, ha: 28 }, { id: "kite", cat: "toy", rar: 3, price: 160, ha: 35 },
  { id: "partyhat", cat: "wear", rar: 0, price: 50, slot: "head" }, { id: "cap", cat: "wear", rar: 0, price: 70, slot: "head" }, { id: "flower", cat: "wear", rar: 1, price: 60, slot: "head" },
  { id: "headphones", cat: "wear", rar: 1, price: 120, slot: "head" }, { id: "wizard", cat: "wear", rar: 2, price: 200, slot: "head" },
  { id: "glasses", cat: "wear", rar: 0, price: 60, slot: "face" }, { id: "shades", cat: "wear", rar: 1, price: 90, slot: "face" },
  { id: "scarf", cat: "wear", rar: 0, price: 80, slot: "neck" }, { id: "bowtie", cat: "wear", rar: 1, price: 70, slot: "neck" }, { id: "bell", cat: "wear", rar: 0, price: 50, slot: "neck" },
  { id: "plant", cat: "deco", rar: 0, price: 60, slot: "L" }, { id: "lamp", cat: "deco", rar: 1, price: 90, slot: "L" }, { id: "shelf", cat: "deco", rar: 2, price: 150, slot: "R" },
  { id: "toybox", cat: "deco", rar: 1, price: 100, slot: "R" }, { id: "rug", cat: "deco", rar: 0, price: 100, slot: "C" }, { id: "cushion", cat: "deco", rar: 1, price: 80, slot: "C" },
  { id: "balloons", cat: "deco", rar: 1, price: 80, slot: "S" }, { id: "bunting", cat: "deco", rar: 2, price: 110, slot: "S" },
  { id: "meadow", cat: "wall", rar: 0, price: 0 }, { id: "room", cat: "wall", rar: 1, price: 100 }, { id: "beach", cat: "wall", rar: 1, price: 150 },
  { id: "space", cat: "wall", rar: 2, price: 200 }, { id: "candy", cat: "wall", rar: 2, price: 180 },
];
export const BYID: Record<string, Item> = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
export const FOODS = ITEMS.filter((i) => i.cat === "food");
export const RCOL = ["#8d99a6", "#4caf50", "#2f8cff", "#a855f7", "#ffb300"];
// Quest per periode: d=harian, w=mingguan, m=bulanan
export const QUESTS = [
  { id: "d1", p: "d", st: "pat", n: 10, r: 15 }, { id: "d2", p: "d", st: "feed", n: 3, r: 20 }, { id: "d3", p: "d", st: "bath", n: 1, r: 15 }, { id: "d4", p: "d", st: "game", n: 2, r: 25 },
  { id: "w1", p: "w", st: "feed", n: 25, r: 80 }, { id: "w2", p: "w", st: "game", n: 10, r: 100 }, { id: "w3", p: "w", st: "pat", n: 150, r: 90 }, { id: "w4", p: "w", st: "clean", n: 10, r: 60 },
  { id: "m1", p: "m", st: "game", n: 60, r: 300 }, { id: "m2", p: "m", st: "feed", n: 120, r: 300 }, { id: "m3", p: "m", st: "coins", n: 1000, r: 400 },
];
export const ACH = [
  { id: "pat100", st: "pat", n: 100, r: 30 }, { id: "pat1000", st: "pat", n: 1000, r: 150 }, { id: "feed50", st: "feed", n: 50, r: 30 }, { id: "feed500", st: "feed", n: 500, r: 150 },
  { id: "bath10", st: "bath", n: 10, r: 40 }, { id: "clean30", st: "clean", n: 30, r: 40 }, { id: "game20", st: "game", n: 20, r: 50 }, { id: "game200", st: "game", n: 200, r: 200 },
  { id: "coins1k", st: "coins", n: 1000, r: 60 }, { id: "coins10k", st: "coins", n: 10000, r: 300 }, { id: "lvl10", st: "lvl", n: 10, r: 80 }, { id: "lvl25", st: "lvl", n: 25, r: 250 },
  { id: "pets3", st: "pets", n: 3, r: 80 }, { id: "pets5", st: "pets", n: 5, r: 200 }, { id: "streak7", st: "streak", n: 7, r: 50 }, { id: "streak30", st: "streak", n: 30, r: 250 },
  { id: "egg10", st: "egg", n: 10, r: 80 }, { id: "cure5", st: "cure", n: 5, r: 50 }, { id: "job10", st: "job", n: 10, r: 80 },
  { id: "night", st: "s_night", n: 1, r: 100, sec: 1 }, { id: "speed", st: "s_speed", n: 1, r: 100, sec: 1 }, { id: "fav10", st: "s_fav", n: 1, r: 100, sec: 1 },
  { id: "perfect", st: "s_perfect", n: 1, r: 100, sec: 1 }, { id: "rich", st: "s_rich", n: 1, r: 100, sec: 1 }, { id: "gourmet", st: "s_gourmet", n: 1, r: 150, sec: 1 },
] as { id: string; st: string; n: number; r: number; sec?: number }[];
// Event berdasar tanggal (bulan 1-12). Lebaran/Ramadan dihitung dari kalender Hijriah.
export const EVENTS = [
  { id: "christmas", m1: 12, d1: 20, m2: 12, d2: 26 }, { id: "newyear", m1: 12, d1: 31, m2: 1, d2: 2 }, { id: "valentine", m1: 2, d1: 12, m2: 2, d2: 15 },
  { id: "halloween", m1: 10, d1: 24, m2: 10, d2: 31 }, { id: "aug17", m1: 8, d1: 14, m2: 8, d2: 18 },
];
