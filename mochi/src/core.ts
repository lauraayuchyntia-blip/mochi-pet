import { PETS, ITEMS, BYID, QUESTS, ACH, EVENTS, FOODS, type PetDef } from "./data";
import { T, N, D, G } from "./i18n";
import { sfx } from "./audio";

// ---------- Canvas & helper gambar ----------
export const W = 360;
export const cv = document.getElementById("c") as HTMLCanvasElement;
export let g: CanvasRenderingContext2D = cv.getContext("2d")!;
export const setCtx = (c: CanvasRenderingContext2D) => { g = c; };
export const FONT = `ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif`;
export const V = { H: 640, K: 1, OX: 0, OY: 0, DPR: 1, PT: 0, PB: 0, T0: 0, panel: "", tab: "food", scene: "home", sheetY: 9999, petY: 0, petSc: 1, cap: false, frame: 0 };
export function rr(x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill();
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); }
}
export function txt(s: string, x: number, y: number, size: number, col = "#5b3a55", al: CanvasTextAlign = "center", wt = 800) {
  g.font = `${wt} ${size}px ${FONT}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y);
}
export function ell(x: number, y: number, rx: number, ry: number, fill: string, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill(); }
export function heart(x: number, y: number, s: number, c: string) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x, y + s * 0.4);
  g.bezierCurveTo(x - s * 1.1, y - s * 0.2, x - s * 0.6, y - s * 1.1, x, y - s * 0.45); g.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.1, y - s * 0.2, x, y + s * 0.4); g.fill();
}
export function star(x: number, y: number, r: number, c: string) {
  g.fillStyle = c; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  g.closePath(); g.fill();
}
export function coin(x: number, y: number, r: number) { ell(x, y, r, r, "#f5a623"); ell(x, y, r * 0.8, r * 0.8, "#ffd35c"); ell(x - r * 0.25, y - r * 0.3, r * 0.2, r * 0.3, "#fff3b8", 0.5); }
export function mix(a: string, b: string, t: number) {
  const q = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = q(a), B = q(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// ---------- Hit area & scroll ----------
export interface Hit { x: number; y: number; w: number; h: number; f: () => void; drag?: (x: number, y: number, ph: string) => void }
export interface Region { x: number; y: number; w: number; h: number; key: string; max: number; ax: "x" | "y" }
export const hits: Hit[] = [];
export const regions: Region[] = [];
export const SC: Record<string, number> = {};
export function hit(x: number, y: number, w: number, h: number, f: () => void, o?: { clip?: [number, number]; drag?: Hit["drag"] }) {
  if (o?.clip) { const y0 = Math.max(y, o.clip[0]), y1 = Math.min(y + h, o.clip[1]); if (y1 <= y0) return; y = y0; h = y1 - y0; }
  hits.push({ x, y, w, h, f, drag: o?.drag });
}

// ---------- Data tersimpan ----------
export interface PS { lvl: number; xp: number; hunger: number; happy: number; energy: number; clean: number; sick: number; born: number; nm: string; bd: number }
interface Per { k: string; v: Record<string, number>; c: string[] }
export interface Save extends PS {
  lang: number; coins: number; t: number; cur: string; owned: string[]; pets: Record<string, PS>;
  inv: Record<string, number>; own: string[]; eq: Record<string, Record<string, string>>; deco: Record<string, string>; wall: string;
  tot: Record<string, number>; cd: Per; cw: Per; cm: Per; ach: string[]; seen: string[]; diary: { t: number; k: string; a: string[]; p: string }[];
  poop: number; poopQ: number[]; asleep: number; tickets: number; bank: number; bankD: number; streak: number; lastClaim: number; wheel: number;
  job: { pet: string; end: number; hrs: number } | null; gcap: { d: number; v: number }; hs: Record<string, number>; evc: string[]; lastDay: number; lastPlay: number;
  sfx: boolean; music: boolean; haptic: boolean; notif: boolean; quiet: boolean; tut: number; away: number; toyT: Record<string, number>;
}
export const KEY = "mochi_save_v2";
export const newPS = (): PS => ({ lvl: 1, xp: 0, hunger: 75, happy: 75, energy: 90, clean: 90, sick: 0, born: Date.now(), nm: "", bd: 0 });
function defaults(): Save {
  const l = ["id", "en", "es", "fr", "pt"].indexOf(navigator.language.slice(0, 2));
  const per = (): Per => ({ k: "", v: {}, c: [] });
  return { ...newPS(), lang: l < 0 ? 1 : l, coins: 30, t: Date.now(), cur: "mochi", owned: ["mochi"], pets: {}, inv: { apple: 2 }, own: ["meadow"], eq: {}, deco: {}, wall: "meadow",
    tot: {}, cd: per(), cw: per(), cm: per(), ach: [], seen: ["apple", "meadow"], diary: [], poop: 0, poopQ: [], asleep: 0, tickets: 1, bank: 0, bankD: 0, streak: 0, lastClaim: 0, wheel: 0,
    job: null, gcap: { d: 0, v: 0 }, hs: {}, evc: [], lastDay: 0, lastPlay: 0, sfx: true, music: true, haptic: false, notif: true, quiet: true, tut: 0, away: 0, toyT: {} };
}
function load(): Save {
  const d = defaults();
  try { const s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem("mochi_save_v1") || "null"); if (s) Object.assign(d, s); else d.tut = 0; } catch { /* abaikan */ }
  if (!d.pets[d.cur]) d.pets[d.cur] = { ...newPS(), lvl: d.lvl, xp: d.xp, hunger: d.hunger, happy: d.happy };
  if (!d.pets.mochi) d.pets.mochi = newPS();
  for (const k of ["energy", "clean", "sick", "born", "bd"] as const) if (typeof d[k] !== "number") (d as any)[k] = (newPS() as any)[k];
  if (typeof d.nm !== "string") d.nm = "";
  return d;
}
export const S = load();
export const PD = (): PetDef => PETS.find((p) => p.id === S.cur) ?? PETS[0];
export const pdef = (id: string): PetDef => PETS.find((p) => p.id === id) ?? PETS[0];
export const pname = (id = S.cur) => (id === S.cur ? S.nm : S.pets[id]?.nm) || pdef(id).name;
export const TH = { get v() { return PD().th; } };
export function snap() { S.pets[S.cur] = { lvl: S.lvl, xp: S.xp, hunger: S.hunger, happy: S.happy, energy: S.energy, clean: S.clean, sick: S.sick, born: S.born, nm: S.nm, bd: S.bd }; }
export const save = () => { try { snap(); S.t = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* abaikan */ } };

// ---------- Teks ----------
const fill = (s: string, a: (string | number)[]) => { s = s.replace(/\{p\}/g, pname()); a.forEach((v, i) => { s = s.replace("{" + i + "}", String(v)); if (i === 0) s = s.replace("{n}", String(v)); }); return s; };
export const tr = (k: string, ...a: (string | number)[]) => fill((T[k] ?? [k, k, k, k, k])[S.lang] ?? k, a);
export const nm = (id: string) => N[id]?.[S.lang] ?? id;
export const line = (k: string, ...a: (string | number)[]) => fill((D[S.cur]?.[k] ?? G[k] ?? T[k] ?? [k, k, k, k, k])[S.lang] ?? k, a);
export const pick = (k: string, ...a: (string | number)[]) => { const v = line(k, ...a).split("|"); return v[Math.floor(Math.random() * v.length)]; };

// ---------- Runtime (tidak disimpan) ----------
export const P = {
  jump: 0, eat: 0, joy: 0, awake: 0, food: "apple", say: { s: "", t: 0 }, toast: { s: "", t: 0 }, idle: 4, strokeD: 0,
  anim: { k: "", t: 0, next: 6 }, buddy: null as null | { id: string; t: number }, parts: [] as { x: number; y: number; vx: number; vy: number; life: number; k: string }[],
  drag: null as null | { id: string; x: number; y: number }, bath: { on: false, prog: 0, foam: [] as { x: number; y: number; r: number }[] }, look: 0,
};
export const speak = (s: string, d = 3) => { P.say.s = s; P.say.t = d; };
export const toast = (s: string, d = 2.2) => { P.toast.s = s; P.toast.t = d; };
export function burst(n: number, k: string, x: number, y: number) {
  for (let i = 0; i < n; i++) P.parts.push({ x: x + (Math.random() - 0.5) * 60, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 60, life: 1.2, k });
}

// ---------- Waktu, cuaca, event ----------
const Q = new URLSearchParams(location.search), HO = Q.get("h"), WO = Q.get("w"), EO = Q.get("ev");
export const dn = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
export const hourNow = () => (HO !== null ? +HO : new Date().getHours() + new Date().getMinutes() / 60);
export const nightF = () => { const h = hourNow(); return h < 5 ? 1 : h < 7 ? 1 - (h - 5) / 2 : h < 18 ? 0 : h < 20 ? (h - 18) / 2 : 1; };
export const sleeping = () => !!S.asleep || (nightF() > 0.7 && P.awake <= 0);
export const working = () => !!S.job && S.job.pet === S.cur;
const p2 = (x: number) => String(x).padStart(2, "0");
export const clockStr = () => { const h = hourNow(); return HO !== null ? `${p2(Math.floor(h))}:${p2(Math.round((h % 1) * 60))}` : new Date().toTimeString().slice(0, 5); };
export const hms = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)); return `${p2(Math.floor(s / 3600))}:${p2(Math.floor((s % 3600) / 60))}:${p2(s % 60)}`; };
export const msToMidnight = () => { const d = new Date(); return +new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1) - +d; };
export function weather(): string {
  if (WO) return WO;
  const seed = dn() * 4 + Math.floor(hourNow() / 6), r = (((Math.sin(seed * 12.9898) * 43758.5453) % 1) + 1) % 1, mo = new Date().getMonth();
  return r < 0.55 ? "clear" : r < 0.75 ? "cloud" : r < 0.92 ? "rain" : mo === 11 || mo <= 1 ? "snow" : "cloud";
}
export function curEvent(): string | null {
  if (EO) return EO;
  const d = new Date(), cur = (d.getMonth() + 1) * 100 + d.getDate();
  for (const e of EVENTS) { const a = e.m1 * 100 + e.d1, b = e.m2 * 100 + e.d2; if (a <= b ? cur >= a && cur <= b : cur >= a || cur <= b) return e.id; }
  try {
    const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { month: "numeric", day: "numeric" }).formatToParts(d);
    const m = +f.find((p) => p.type === "month")!.value, dd = +f.find((p) => p.type === "day")!.value;
    if (m === 10 && dd <= 3) return "eid"; if (m === 9) return "ramadan";
  } catch { /* abaikan */ }
  return null;
}
export const evKey = () => { const e = curEvent(); return e ? `${e}-${new Date().getFullYear()}` : ""; };

// ---------- Log, hitungan, achievement ----------
export function log(k: string, ...a: (string | number)[]) { S.diary.unshift({ t: Date.now(), k, a: a.map(String), p: S.cur }); if (S.diary.length > 80) S.diary.length = 80; }
export function addCoins(n: number, earned = true) { S.coins += n; if (earned && n > 0) bump("coins", n); if (S.coins >= 1000) unlock("rich"); }
export function bump(st: string, n = 1) { S.tot[st] = (S.tot[st] || 0) + n; for (const k of ["cd", "cw", "cm"] as const) S[k].v[st] = (S[k].v[st] || 0) + n; if (st === "pat" && S.cd.v.pat >= 50) unlock("speed"); chkAch(); }
const val = (st: string) => (st === "pets" ? S.owned.length : S.tot[st] || 0);
export function chkAch() { for (const a of ACH) if (!a.sec && !S.ach.includes(a.id) && val(a.st) >= a.n) unlock(a.id); }
export function unlock(id: string) {
  if (S.ach.includes(id)) return; const a = ACH.find((x) => x.id === id); if (!a) return;
  S.ach.push(id); addCoins(a.r, false); toast(tr("ach_get", a.r), 3); sfx("win");
}
export function seen(id: string) { if (!S.seen.includes(id)) { S.seen.push(id); if (FOODS.every((f) => S.seen.includes(f.id))) unlock("gourmet"); } }
export const have = (id: string) => (BYID[id]?.cat === "food" || BYID[id]?.cat === "misc" ? (S.inv[id] || 0) > 0 : S.own.includes(id));
export function give(id: string, n = 1): boolean { // true jika baru
  seen(id); const it = BYID[id];
  if (it.cat === "food" || it.cat === "misc") { S.inv[id] = (S.inv[id] || 0) + n; return true; }
  if (S.own.includes(id)) return false; S.own.push(id); return true;
}
export function mood(): string {
  if (S.sick) return "sick"; if (sleeping()) return "sleepy"; if (S.hunger < 25 && S.clean < 30) return "angry"; if (S.hunger < 30) return "sad";
  if (S.clean < 25) return "dirty"; if (S.energy < 15) return "tired"; if (S.happy < 30) return "bored"; if (S.happy > 88) return "excited"; if (S.happy > 65) return "happy"; return "normal";
}

// ---------- Waktu nyata: penurunan stat ----------
export const HR = 1 / 360, AR = 1 / 600; // lapar 100->0 ~10 jam, senang ~16 jam
export let lastTick = S.t;
export const setTick = (t: number) => { lastTick = t; };
export function decay(secs: number) {
  secs = Math.min(secs, 86400);
  const slp = !!S.asleep || (nightF() > 0.7 && P.awake <= 0);
  S.hunger = Math.max(5, S.hunger - secs * HR * (S.asleep ? 0.5 : 1));
  S.happy = Math.max(10, S.happy - secs * AR * (S.hunger < 30 ? 2 : 1) * (S.sick ? 2 : 1));
  S.clean = Math.max(5, S.clean - secs / 480);
  if (S.asleep) S.energy = Math.min(100, S.energy + secs / 20); else if (slp) S.energy = Math.min(100, S.energy + secs / 60); else S.energy = Math.max(0, S.energy - secs / 720);
  const now = Date.now(); while (S.poopQ.length && S.poopQ[0] <= now) { S.poopQ.shift(); if (S.poop < 5) S.poop++; }
  if (!S.sick && (S.poop >= 2 || S.clean < 25 || S.hunger < 12) && Math.random() < 1 - Math.pow(0.88, secs / 3600)) { S.sick = 1; log("sick"); }
}
export function periods() {
  const d = new Date(), keys = { cd: String(dn()), cw: String(Math.floor((dn() + 3) / 7)), cm: String(d.getFullYear() * 12 + d.getMonth()) };
  for (const k of ["cd", "cw", "cm"] as const) if (S[k].k !== keys[k]) S[k] = { k: keys[k], v: {}, c: [] };
  return dn() !== S.lastDay;
}
export const lvNeed = () => 20 + 10 * S.lvl;
export { PETS, ITEMS, BYID, QUESTS, ACH, FOODS };
