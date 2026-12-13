import { g, W, V, S, PD, rr, txt, ell, star, coin, heart, clamp, TH } from "./core";
import { foodIcon, miniPet } from "./art";
import { sfx } from "./audio";

export interface Game { score: number; over: boolean; time: number; tl?: number; update(dt: number): void; draw(): void; down(x: number, y: number): void; move(x: number, y: number): void; up(): void; coins(): number }
const th = () => PD().th, rnd = (n: number) => Math.random() * n, H = () => V.H;
const pet = (x: number, y: number, s = 0.32, a = "normal") => { const d = PD(); miniPet(d, x, y, s, S.lvl); void a; };
const FOOD = ["apple", "bread", "carrot", "cookie", "banana", "donut", "pizza", "cheese"];

function catchGame(): Game {
  let px = W / 2, sp = 0; const items: { x: number; y: number; vy: number; bad: boolean; id: string }[] = []; let flash = 0;
  const G: Game = { score: 0, over: false, time: 0, tl: 30,
    update(dt) {
      G.time += dt; sp -= dt; flash = Math.max(0, flash - dt); if (G.time >= 30) { G.over = true; return; }
      if (sp <= 0) { sp = Math.max(0.3, 0.7 - G.time * 0.01); items.push({ x: 30 + rnd(W - 60), y: -20, vy: 140 + G.time * 4 + rnd(40), bad: Math.random() < 0.22, id: FOOD[Math.floor(rnd(FOOD.length))] }); }
      for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; it.y += it.vy * dt; const gy = H() - 120;
        if (it.y > gy - 20 && it.y < gy + 40 && Math.abs(it.x - px) < 38) { if (it.bad) { G.score = Math.max(0, G.score - 2); flash = 0.3; sfx("err"); } else { G.score++; sfx("pop"); } items.splice(i, 1); } else if (it.y > H() + 20) items.splice(i, 1); }
    },
    draw() { for (const it of items) { if (it.bad) { ell(it.x, it.y, 14, 14, "#333"); ell(it.x - 4, it.y - 4, 4, 4, "#777"); g.strokeStyle = "#e33"; g.lineWidth = 2; g.beginPath(); g.moveTo(it.x + 6, it.y - 12); g.lineTo(it.x + 12, it.y - 20); g.stroke(); } else foodIcon(it.id, it.x, it.y, 14); }
      if (flash > 0) { g.globalAlpha = flash; g.fillStyle = "#f33"; g.fillRect(0, 0, W, H()); g.globalAlpha = 1; } pet(px, H() - 100, 0.4); },
    down(x) { px = clamp(x, 40, W - 40); }, move(x) { px = clamp(x, 40, W - 40); }, up() {}, coins: () => Math.floor(G.score / 2) };
  return G;
}
function memoryGame(): Game {
  const ids = FOOD.slice(0, 6), cards = [...ids, ...ids].sort(() => Math.random() - 0.5).map((id) => ({ id, open: false, done: false }));
  let sel: number[] = [], lock = 0, moves = 0; const cw = 70, ch = 84, gx = (W - 4 * 78) / 2 + 4, gy = 150;
  const G: Game = { score: 0, over: false, time: 0,
    update(dt) { G.time += dt; if (lock > 0) { lock -= dt; if (lock <= 0) { if (cards[sel[0]].id === cards[sel[1]].id) { cards[sel[0]].done = cards[sel[1]].done = true; sfx("win"); } else { cards[sel[0]].open = cards[sel[1]].open = false; } sel = []; if (cards.every((c) => c.done)) { G.score = Math.max(2, 30 - moves); G.over = true; } } } },
    draw() { cards.forEach((c, i) => { const x = gx + (i % 4) * 78, y = gy + Math.floor(i / 4) * 94; rr(x, y, cw, ch, 12, c.open || c.done ? "#fff" : th().acc, th().line); if (c.open || c.done) foodIcon(c.id, x + cw / 2, y + ch / 2, 20); else star(x + cw / 2, y + ch / 2, 12, "#fff"); if (c.done) { g.globalAlpha = 0.4; rr(x, y, cw, ch, 12, "#fff"); g.globalAlpha = 1; } }); txt(String(moves), W / 2, 120, 16, "#5b3a55"); },
    down(x, y) { if (lock > 0) return; cards.forEach((c, i) => { const cx = gx + (i % 4) * 78, cy = gy + Math.floor(i / 4) * 94; if (!c.open && !c.done && x > cx && x < cx + cw && y > cy && y < cy + ch) { c.open = true; sel.push(i); sfx("pop"); if (sel.length === 2) { moves++; lock = 0.7; } } }); },
    move() {}, up() {}, coins: () => Math.floor(G.score / 2) };
  return G;
}
function rhythmGame(): Game {
  const notes: { l: number; y: number; hit: boolean }[] = []; let sp = 0, spawned = 0, miss = 0, fx = 0; const ly = () => H() - 150, lw = 100;
  const G: Game = { score: 0, over: false, time: 0,
    update(dt) { G.time += dt; sp -= dt; if (sp <= 0 && spawned < 28) { sp = 0.55; spawned++; notes.push({ l: Math.floor(rnd(3)), y: 90, hit: false }); }
      for (let i = notes.length - 1; i >= 0; i--) { notes[i].y += 230 * dt; if (notes[i].y > ly() + 50) { if (!notes[i].hit) miss++; notes.splice(i, 1); } } fx = Math.max(0, fx - dt * 3);
      if (spawned >= 28 && !notes.length) G.over = true; },
    draw() { for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.2)"; g.fillRect(30 + i * lw, 90, lw, H() - 160); } g.fillStyle = th().acc; g.fillRect(30, ly() - 3, 300, 6);
      for (const n of notes) if (!n.hit) ell(30 + n.l * lw + lw / 2, n.y, 26, 16, th().acc); txt(`${G.score}`, W / 2, 110, 20); if (fx > 0) { g.globalAlpha = fx; ell(W / 2, ly(), 60, 20, "#fff"); g.globalAlpha = 1; } pet(W / 2, H() - 60, 0.3); },
    down(x) { const l = Math.floor((x - 30) / lw); if (l < 0 || l > 2) return; let b: (typeof notes)[0] | null = null; for (const n of notes) if (!n.hit && n.l === l && Math.abs(n.y - ly()) < 42 && (!b || Math.abs(n.y - ly()) < Math.abs(b.y - ly()))) b = n; if (b) { b.hit = true; G.score++; fx = 1; sfx("pop"); } else sfx("err"); },
    move() {}, up() {}, coins: () => Math.floor(G.score / 2.5) };
  return G;
}
function runGame(): Game {
  let y = 0, vy = 0, sp = 1.2, dist = 0; const obs: { x: number; w: number; h: number }[] = []; const gy = () => H() * 0.7;
  const G: Game = { score: 0, over: false, time: 0,
    update(dt) { G.time += dt; const v = 200 + G.time * 6; dist += v * dt; G.score = Math.floor(dist / 10); vy += 1500 * dt; y += vy * dt; if (y > 0) { y = 0; vy = 0; }
      sp -= dt; if (sp <= 0) { sp = 0.9 + rnd(0.8) - Math.min(0.4, G.time * 0.01); obs.push({ x: W + 20, w: 22 + rnd(14), h: 28 + rnd(26) }); }
      for (let i = obs.length - 1; i >= 0; i--) { const o = obs[i]; o.x -= v * dt; if (o.x < -50) obs.splice(i, 1); else if (o.x < 110 && o.x + o.w > 60 && y > -o.h + 6) G.over = true; } if (G.time > 60) G.over = true; },
    draw() { g.fillStyle = th().h1; g.fillRect(0, gy() + 24, W, H()); g.fillStyle = th().h2; g.fillRect(0, gy() + 24, W, 8); for (const o of obs) { rr(o.x, gy() + 24 - o.h, o.w, o.h, 6, "#8d6e63"); } pet(85, gy() + y - 6, 0.36); },
    down() { if (y === 0) { vy = -620; sfx("pop"); } }, move() {}, up() {}, coins: () => Math.min(20, Math.floor(G.score / 6)) };
  return G;
}
function moleGame(): Game {
  const holes = Array.from({ length: 9 }, () => ({ t: 0, bad: false, hit: false })); let sp = 0; const pos = (i: number) => [60 + (i % 3) * 120, 190 + Math.floor(i / 3) * 120];
  const G: Game = { score: 0, over: false, time: 0, tl: 30,
    update(dt) { G.time += dt; if (G.time >= 30) { G.over = true; return; } sp -= dt; if (sp <= 0) { sp = Math.max(0.3, 0.7 - G.time * 0.01); const h = holes[Math.floor(rnd(9))]; if (h.t <= 0) { h.t = 0.9 + rnd(0.5); h.bad = Math.random() < 0.2; h.hit = false; } } for (const h of holes) h.t = Math.max(0, h.t - dt); },
    draw() { holes.forEach((h, i) => { const [x, y] = pos(i); ell(x, y + 18, 40, 14, "#5b4636"); if (h.t > 0 && !h.hit) { if (h.bad) { ell(x, y, 17, 17, "#333"); g.strokeStyle = "#e33"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 8, y - 14); g.lineTo(x + 14, y - 22); g.stroke(); } else { ell(x, y, 26, 28, "#9b7653"); ell(x, y + 6, 15, 12, "#d7b896"); ell(x - 9, y - 6, 4, 5, "#222"); ell(x + 9, y - 6, 4, 5, "#222"); ell(x, y + 2, 5, 4, "#ff7fa6"); } } ell(x, y + 24, 40, 12, "#7a5c40"); }); },
    down(x, y) { holes.forEach((h, i) => { const [hx, hy] = pos(i); if (h.t > 0 && !h.hit && Math.abs(x - hx) < 36 && Math.abs(y - hy) < 36) { h.hit = true; if (h.bad) { G.score = Math.max(0, G.score - 2); sfx("err"); } else { G.score++; sfx("pop"); } } }); },
    move() {}, up() {}, coins: () => Math.floor(G.score / 2) };
  return G;
}
function fishGame(): Game {
  let cast = 0, m = 0, zone = 0.3 + rnd(0.4), wait = 0, last = ""; const ZW = 0.22;
  const G: Game = { score: 0, over: false, time: 0,
    update(dt) { G.time += dt; if (wait > 0) { wait -= dt; if (wait <= 0) { if (cast >= 5) G.over = true; else zone = 0.15 + rnd(0.6); } return; } m = 0.5 + 0.5 * Math.sin(G.time * (2.4 + cast * 0.5)); },
    draw() { ell(W / 2, H() * 0.45, 130, 44, "rgba(80,170,255,.5)"); rr(40, H() * 0.7, 280, 22, 11, "rgba(255,255,255,.7)"); rr(40 + zone * 280 - ZW * 140, H() * 0.7, ZW * 280, 22, 11, "#5ec36b"); ell(40 + m * 280, H() * 0.7 + 11, 7, 18, "#ff5d6c"); txt(`${cast}/5   ${G.score}`, W / 2, 120, 18); if (last) txt(last, W / 2, H() * 0.45, 22, "#fff"); foodIcon("fish", W / 2 + Math.sin(G.time * 2) * 60, H() * 0.45 + 6, 16); pet(W / 2, H() * 0.85, 0.34); },
    down() { if (wait > 0) return; const ok = Math.abs(m - zone) < ZW / 2, v = ok ? 4 + Math.floor(rnd(7)) : 0; cast++; G.score += v; last = ok ? "+" + v : "×"; sfx(ok ? "coin" : "err"); wait = 0.9; },
    move() {}, up() {}, coins: () => Math.floor(G.score / 2) };
  return G;
}
export const GAMES: Record<string, () => Game> = { g_catch: catchGame, g_memory: memoryGame, g_rhythm: rhythmGame, g_run: runGame, g_mole: moleGame, g_fish: fishGame };
export const GAME_IDS = Object.keys(GAMES);
export const GM = { id: "", game: null as Game | null, st: "intro" as "intro" | "play" | "over", coins: 0, capped: false, hs: 0 };
void coin; void heart; void TH;
