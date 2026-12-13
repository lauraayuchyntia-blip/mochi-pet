import { g, W, V, S, P, cv, setCtx, FONT, rr, txt, ell, heart, star, coin, mix, clamp, hit, hits, regions, SC, PD, PETS, ITEMS, BYID, FOODS, QUESTS, ACH, tr, nm, pname, pdef, line, speak, toast, mood,
  sleeping, working, hms, msToMidnight, clockStr, dn, nightF, curEvent, evKey, lvNeed, KEY, newPS } from "./core";
import { drawBg, drawEvent, drawWeather, drawDeco, wallThumb, foodIcon, toyIcon, wearIcon, renderPet, miniPet } from "./art";
import * as A from "./act";
import { GAMES, GAME_IDS, GM } from "./games";
import { sfx } from "./audio";
import { T } from "./i18n";
import { shareBlob, copyText } from "./native";

const th = () => PD().th, RC = ["#8d99a6", "#4caf50", "#2f8cff", "#a855f7", "#ffb300"], SUBS = ["quests", "ach", "coll", "stats", "diary", "calendar", "work", "bank", "settings"];
const SEC: Record<string, string> = { night: "s_night", speed: "s_speed", fav10: "s_fav", perfect: "s_perfect", rich: "s_rich", gourmet: "s_gourmet" };

// ---------- Ikon ----------
function itemIcon(id: string, x: number, y: number, r: number) {
  const it = BYID[id]; if (it.cat === "food") foodIcon(id, x, y, r);
  else if (it.cat === "misc") { rr(x - r * 0.5, y - r * 0.9, r, r * 1.8, r * 0.5, "#fff", "#e04b4b"); g.fillStyle = "#e04b4b"; g.fillRect(x - r * 0.5, y - r * 0.1, r, r * 0.2); }
  else if (it.cat === "toy") toyIcon(id, x, y, r); else if (it.cat === "wear") wearIcon(id, x, y, r / 30);
  else if (it.cat === "deco") drawDeco(id, x, y + r * 0.3, id === "bunting" ? 0.18 : id === "rug" ? 0.28 : 0.36); else wallThumb(id, x - 18, y - 14, 36, 28);
}
function bolt(x: number, y: number, s: number) { g.fillStyle = "#ffc93c"; g.beginPath(); g.moveTo(x + s * 0.2, y - s); g.lineTo(x - s * 0.6, y + s * 0.1); g.lineTo(x - s * 0.05, y + s * 0.1); g.lineTo(x - s * 0.3, y + s); g.lineTo(x + s * 0.6, y - s * 0.2); g.lineTo(x + s * 0.05, y - s * 0.2); g.closePath(); g.fill(); }
function drop(x: number, y: number, s: number) { g.fillStyle = "#4aa8e8"; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x + s, y + s * 0.2, x, y + s); g.quadraticCurveTo(x - s, y + s * 0.2, x, y - s); g.fill(); }
function qicon(k: string, x: number, y: number) {
  if (k === "bath") { drop(x - 5, y - 2, 6); drop(x + 6, y + 3, 4); ell(x, y + 8, 12, 4, "#bfe4ff"); }
  else if (k === "lights") { if (S.asleep) { ell(x, y, 8, 8, "#ffd23f"); } else { ell(x, y, 10, 10, "#ffe9a0"); ell(x + 5, y - 3, 9, 9, "#fff"); } }
  else if (k === "med") { rr(x - 9, y - 3, 18, 6, 3, "#e04b4b"); rr(x - 3, y - 9, 6, 18, 3, "#e04b4b"); }
  else if (k === "photo") { rr(x - 11, y - 6, 22, 15, 4, "#555"); ell(x, y + 1, 5, 5, "#9ad0ff"); rr(x - 6, y - 10, 8, 5, 2, "#555"); }
  else if (k === "gift") { rr(x - 10, y - 4, 20, 14, 3, "#ff7fa6"); rr(x - 11, y - 8, 22, 6, 3, "#ff5d8f"); g.fillStyle = "#ffe14d"; g.fillRect(x - 2, y - 8, 4, 18); }
  else if (k === "quests") star(x, y, 11, "#ffc93c");
  else if (k === "work") { rr(x - 11, y - 5, 22, 15, 3, "#8a6a4a"); rr(x - 4, y - 9, 8, 5, 2, "#6b4f35"); g.fillStyle = "#ffd23f"; g.fillRect(x - 2, y, 4, 3); }
  else if (k === "ach") { ell(x, y - 2, 9, 9, "#ffc93c"); ell(x, y - 2, 5, 5, "#fff3b0"); g.fillStyle = "#e04b4b"; g.fillRect(x - 5, y + 6, 4, 8); g.fillRect(x + 1, y + 6, 4, 8); }
  else if (k === "coll") { rr(x - 10, y - 9, 20, 18, 3, "#9a7bff"); g.fillStyle = "#fff"; g.fillRect(x - 6, y - 5, 12, 2); g.fillRect(x - 6, y - 1, 12, 2); g.fillRect(x - 6, y + 3, 8, 2); }
  else if (k === "stats") { g.fillStyle = "#4aa8e8"; g.fillRect(x - 10, y + 2, 5, 8); g.fillStyle = "#5ec36b"; g.fillRect(x - 3, y - 4, 5, 14); g.fillStyle = "#ffa733"; g.fillRect(x + 4, y - 9, 5, 19); }
  else if (k === "diary") { rr(x - 9, y - 10, 18, 20, 3, "#ff9fbe"); g.fillStyle = "#fff"; g.fillRect(x - 5, y - 5, 10, 2); g.fillRect(x - 5, y, 10, 2); }
  else if (k === "calendar") { rr(x - 10, y - 9, 20, 19, 3, "#fff", "#ff7fa6"); g.fillStyle = "#ff7fa6"; g.fillRect(x - 10, y - 9, 20, 6); g.fillStyle = "#5b3a55"; g.fillRect(x - 5, y + 1, 4, 4); g.fillRect(x + 1, y + 1, 4, 4); }
  else if (k === "bank") { ell(x, y + 1, 11, 9, "#ff9fbe"); ell(x + 8, y - 2, 4, 4, "#ff9fbe"); g.fillStyle = "#c2527a"; g.fillRect(x - 3, y - 7, 6, 2); ell(x + 9, y - 3, 1, 1, "#333"); }
  else if (k === "settings") { ell(x, y, 9, 9, "#8d99a6"); for (let i = 0; i < 8; i++) { g.save(); g.translate(x, y); g.rotate((i * Math.PI) / 4); g.fillStyle = "#8d99a6"; g.fillRect(-2.5, -12, 5, 5); g.restore(); } ell(x, y, 4, 4, "#fff"); }
  else if (k === "feed") foodIcon("apple", x, y + 1, 11);
  else if (k === "play") { ell(x, y, 11, 11, "#ff6b6b"); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(x - 3, y - 5); g.lineTo(x + 6, y); g.lineTo(x - 3, y + 5); g.fill(); }
  else if (k === "shop") { rr(x - 11, y - 6, 22, 17, 5, "#4aa8e8"); g.strokeStyle = "#4aa8e8"; g.lineWidth = 3; g.beginPath(); g.arc(x, y - 6, 7, Math.PI, 0); g.stroke(); coin(x, y + 3, 5); }
  else if (k === "pets") { ell(x, y + 4, 9, 7.5, "#ff9fbe"); for (const [a, b] of [[-10, -3], [-4, -10], [4, -10], [10, -3]]) ell(x + a, y + b, 3.6, 4.8, "#ff9fbe"); }
}
// ---------- Pet di layar ----------
export const petHit = (x: number, y: number) => Math.abs(x - W / 2) < 85 * V.petSc && Math.abs(y - V.petY) < 90 * V.petSc && !working();
export function drawPetFull(cx: number, cy: number, sc: number) {
  const d = PD(), sl = sleeping(), m = mood(), T0 = V.T0, a = P.anim, dur = a.k === "yawn" ? 2.2 : a.k === "stretch" ? 1.6 : a.k === "dance" ? 3 : 2.5, ap = a.k ? Math.min(1, a.t / dur) : 0;
  const bob = Math.sin(T0 * 2.2) * 2.5, jy = (P.jump > 0 ? -Math.sin(P.jump * Math.PI) * 28 : 0) - (a.k === "dance" ? Math.abs(Math.sin(T0 * 8)) * 10 : 0);
  ell(cx, cy + 82 * sc, 70 * sc * (1 + jy / 200), 10 * sc, "rgba(60,40,70,.14)");
  g.save(); g.translate(cx, cy + bob + jy); g.rotate(a.k === "dance" ? Math.sin(T0 * 8) * 0.12 : 0); g.scale(sc * (1 - Math.sin(T0 * 2.2) * 0.008), sc * (1 + Math.sin(T0 * 2.2) * 0.02 + (a.k === "stretch" ? 0.1 * Math.sin(ap * Math.PI) : 0)));
  renderPet(d, { mood: m, sl, blink: T0 % 4 < 0.14, joy: P.joy > 0, eat: P.eat, food: P.food, wave: P.joy > 0 ? Math.sin(T0 * 14) * 0.25 : a.k === "stretch" ? 1.1 * Math.sin(ap * Math.PI) : a.k === "dance" ? Math.sin(T0 * 8) * 0.5 : 0, t: T0, lvl: S.lvl, eq: S.eq[S.cur] ?? {}, look: a.k === "look" ? Math.sin(T0 * 3) : 0, anim: a.k, ap });
  g.restore();
  if (P.buddy) { const b = pdef(P.buddy.id), hop = Math.abs(Math.sin(T0 * 6)) * 14; g.save(); g.translate(cx - 105 * sc, cy + 36 * sc - hop); g.scale(0.55 * sc, 0.55 * sc); renderPet(b, { mood: "happy", sl: false, blink: false, joy: true, eat: 0, food: "apple", wave: 0.2, t: T0, lvl: S.pets[b.id]?.lvl ?? 1, eq: S.eq[b.id] ?? {}, look: 0, anim: "", ap: 0 }); g.restore(); }
  if (sl) for (let i = 0; i < 3; i++) { const ph = (T0 * 0.5 + i / 3) % 1; g.globalAlpha = 1 - ph; txt("z", cx + 52 * sc + ph * 26, cy - 52 * sc - ph * 56, 14 + i * 4, "#fff"); g.globalAlpha = 1; }
  if (P.say.t > 0) {
    g.globalAlpha = Math.min(1, P.say.t * 3); g.font = `800 14px ${FONT}`; const w = Math.min(W - 16, g.measureText(P.say.s).width + 30), bx = Math.max(8, Math.min(W - 8 - w, cx - w / 2)), by = Math.max(112, cy - (d.kind === "bunny" ? 140 : 100) * sc - 46);
    rr(bx, by, w, 32, 16, "#fff", th().line); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(cx - 8, by + 31); g.lineTo(cx, by + 42); g.lineTo(cx + 8, by + 31); g.fill(); txt(P.say.s, bx + w / 2, by + 16, 14); g.globalAlpha = 1;
  }
  if (V.sheetY > V.H - 100 && V.scene === "home") { const s = `${pname()} · Lv ${S.lvl} · ${tr("m_" + (m === "sleepy" ? "sleepy" : m))}`; g.font = `800 12px ${FONT}`; const w = g.measureText(s).width + 28; rr(cx - w / 2, cy + 98 * sc, w, 26, 13, th().soft, th().line); txt(s, cx, cy + 98 * sc + 13, 12); hit(cx - w / 2, cy + 98 * sc, w, 26, A.renamePet); }
}
function poop(x: number, y: number) { ell(x, y + 6, 14, 6, "#8d6e63"); ell(x, y, 10, 6, "#7a5a49"); ell(x, y - 6, 6, 5, "#6d4c41"); ell(x - 3, y - 2, 1.6, 1.6, "#fff"); ell(x + 3, y - 2, 1.6, 1.6, "#fff"); }
export function drawWorld() {
  const H = V.H, sc = V.petSc, T0 = V.T0; drawBg(); drawEvent();
  const dc = S.deco; if (dc.S) dc.S === "bunting" ? drawDeco("bunting", W / 2, 112, 1) : drawDeco(dc.S, 34, H * 0.3 + Math.sin(T0) * 4, 1);
  if (dc.C) drawDeco(dc.C, W / 2, V.petY + 84 * sc, sc * (dc.C === "cushion" ? 1.1 : 1)); if (dc.L) drawDeco(dc.L, 44, V.petY + 70 * sc, sc); if (dc.R) drawDeco(dc.R, 316, V.petY + 70 * sc, sc);
  if (working()) { rr(W / 2 - 80, V.petY - 20, 160, 56, 14, "#fff", th().line); txt(tr("w_away"), W / 2, V.petY + 8, 12); }
  else drawPetFull(W / 2, V.petY, sc);
  for (let i = 0; i < S.poop; i++) { const x = 70 + ((i * 97) % 220), y = V.petY + 156 * sc + (i % 2) * 16; poop(x, y); if (V.scene === "home") hit(x - 18, y - 16, 36, 30, A.cleanPoop); }
  drawWeather(); if (S.asleep) { g.fillStyle = "rgba(10,15,50,.55)"; g.fillRect(0, -V.PT, W, H + V.PT + V.PB); }
}
// ---------- HUD ----------
const bar = (x: number, y: number, v: number, col: string, ic: () => void) => { ic(); rr(x + 24, y, 132, 12, 6, "rgba(255,255,255,.85)"); const low = v < 30, pl = low ? 0.6 + Math.sin(V.T0 * 8) * 0.4 : 1; g.globalAlpha = pl; rr(x + 24, y, Math.max(10, 132 * (v / 100)), 12, 6, low ? "#ff5d5d" : col); g.globalAlpha = 1; };
function badge(x: number, y: number) { ell(x, y, 6, 6, "#ff3b3b"); }
export const qClaimable = () => QUESTS.some((q) => { const p = q.p === "d" ? S.cd : q.p === "w" ? S.cw : S.cm; return !p.c.includes(q.id) && (p.v[q.st] || 0) >= q.n; });
function hud() {
  const night = nightF() > 0.5;
  rr(14, 26, 104, 34, 17, "rgba(255,255,255,.92)"); coin(34, 43, 11); txt(String(S.coins), 52, 44, 17, "#5b3a55", "left");
  txt(clockStr(), 152, 44, 14, night ? "#fff" : "rgba(60,40,70,.8)");
  rr(W - 174, 26, 160, 34, 17, "rgba(255,255,255,.92)"); txt("Lv " + S.lvl, W - 160, 44, 15, "#5b3a55", "left"); rr(W - 108, 37, 84, 12, 6, "#ecdbe5"); rr(W - 108, 37, Math.max(10, 84 * (S.xp / lvNeed())), 12, 6, "#ffc93c");
  bar(14, 70, S.hunger, "#ffa94d", () => foodIcon("apple", 26, 77, 7)); bar(184, 70, S.happy, th().acc, () => heart(196, 78, 7, th().acc));
  bar(14, 90, S.energy, "#ffc93c", () => bolt(26, 96, 7)); bar(184, 90, S.clean, "#4aa8e8", () => drop(196, 96, 7));
  if (V.panel || V.scene !== "home") return;
  const R: [string, () => void, boolean?][] = [["bath", A.startBath], ["lights", A.toggleLights], ["med", A.giveMed], ["photo", () => { V.scene = "photo"; }]];
  R.forEach(([k, f], i) => { const x = W - 52, y = 128 + i * 48; ell(x + 20, y + 22, 21, 21, "rgba(0,0,0,.1)"); ell(x + 20, y + 20, 20, 20, "#fff"); qicon(k, x + 20, y + 20); hit(x, y, 40, 40, f); if (k === "med" && S.sick) badge(x + 36, y + 4); });
  const Lq: [string, () => void, boolean][] = [["gift", () => { V.panel = "calendar"; }, A.canClaimDaily()], ["quests", () => { V.panel = "quests"; }, qClaimable()], ["work", () => { V.panel = "work"; }, A.jobReady()]];
  Lq.forEach(([k, f, b], i) => { const x = 12, y = 128 + i * 48; ell(x + 20, y + 22, 21, 21, "rgba(0,0,0,.1)"); ell(x + 20, y + 20, 20, 20, "#fff"); qicon(k, x + 20, y + 20); hit(x, y, 40, 40, f); if (b) badge(x + 36, y + 4); });
  if (A.evPending()) { const s = "🎁 " + tr("msg_event") + " · " + tr("ev_" + curEvent()); g.font = `800 12px ${FONT}`; const w = g.measureText(s).width + 24; rr((W - w) / 2, V.H - 112, w, 28, 14, th().acc); txt(s, W / 2, V.H - 98, 12, "#fff"); hit((W - w) / 2, V.H - 112, w, 28, A.claimEvent); }
}
// ---------- Sheet ----------
function scroller(key: string, y0: number, h: number, ch: number, draw: (oy: number) => void) {
  const max = Math.max(0, ch - h); SC[key] = clamp(SC[key] || 0, 0, max);
  g.save(); g.beginPath(); g.rect(10, y0, W - 20, h); g.clip(); draw(y0 - SC[key]); g.restore(); regions.push({ x: 10, y: y0, w: W - 20, h, key, max, ax: "y" });
  if (max > 0) rr(W - 16, y0 + (SC[key] / max) * (h - 30), 4, 30, 2, "rgba(0,0,0,.18)");
}
const row = (y: number, h: number, bg = "#fff") => rr(18, y, W - 36, h, 14, bg, th().line);
const btn = (x: number, y: number, w: number, h: number, label: string, col: string, f: () => void, on = true, clip?: [number, number]) => { rr(x, y + 2, w, h, 11, on ? "rgba(0,0,0,.12)" : "rgba(0,0,0,.05)"); rr(x, y, w, h, 11, on ? col : "#d9d2d6"); txt(label, x + w / 2, y + h / 2 + 1, 12, "#fff"); hit(x, y, w, h, f, { clip }); };
const priceBtn = (x: number, y: number, w: number, price: number, f: () => void, clip: [number, number]) => { const ok = S.coins >= price; rr(x, y + 2, w, 28, 11, "rgba(0,0,0,.1)"); rr(x, y, w, 28, 11, ok ? th().acc : "#d9d2d6"); coin(x + 15, y + 14, 7); txt(String(price), x + 26, y + 15, 13, "#fff", "left"); hit(x, y, w, 28, f, { clip }); };
function dragFood(id: string, x: number, y: number, ph: string) {
  if (ph === "s" || ph === "m") P.drag = { id, x, y };
  else { if (petHit(x, y) || (Math.abs(x - W / 2) < 100 && Math.abs(y - V.petY) < 100)) A.feedPet(id); P.drag = null; }
}
function pFeed(y0: number, h: number) {
  const L = FOODS.filter((f) => S.inv[f.id] > 0); if (!L.length) { txt(tr("none"), W / 2, y0 + 40, 13, "#9b7a90"); return; } const cl: [number, number] = [y0, y0 + h];
  scroller("feed", y0, h, L.length * 50, (oy) => L.forEach((f, i) => { const y = oy + i * 50; row(y, 46); foodIcon(f.id, 46, y + 23, 14); txt(nm(f.id), 72, y + 15, 13, "#5b3a55", "left"); txt(`${tr("r" + f.rar)} · +${f.hu}`, 72, y + 32, 10.5, RC[f.rar], "left");
    if (PD().fav === f.id) heart(W - 84, y + 23, 7, "#ff5d8f"); if (PD().hate === f.id) txt("✕", W - 84, y + 23, 14, "#8d99a6"); txt("x" + S.inv[f.id], W - 30, y + 23, 14, "#5b3a55", "right");
    hit(18, y, W - 36, 46, () => A.feedPet(f.id), { clip: cl }); hit(26, y + 4, 40, 38, () => A.feedPet(f.id), { clip: cl, drag: (x, yy, ph) => dragFood(f.id, x, yy, ph) }); }));
}
const TABS = ["food", "toy", "wear", "deco", "wall", "egg"];
function pShop(y0: number, h: number) {
  TABS.forEach((t, i) => { const x = 18 + i * 54, on = V.tab === t; rr(x, y0, 52, 26, 13, on ? th().acc : th().soft); txt(tr(t === "egg" ? "egg" : "t_" + t), x + 26, y0 + 13, 10, on ? "#fff" : "#5b3a55"); hit(x, y0, 52, 26, () => { V.tab = t; sfx("pop"); }); });
  const yy = y0 + 32, hh = h - 32; if (V.tab === "egg") return pEgg(yy, hh);
  const L = ITEMS.filter((i) => (V.tab === "food" ? i.cat === "food" || i.cat === "misc" : i.cat === V.tab) && i.price > 0), cl: [number, number] = [yy, yy + hh];
  scroller("shop" + V.tab, yy, hh, L.length * 50, (oy) => L.forEach((it, i) => { const y = oy + i * 50, own = A.eqOf; void own; row(y, 46); itemIcon(it.id, 46, y + 23, 14); txt(nm(it.id), 72, y + 15, 13, "#5b3a55", "left"); txt(tr("r" + it.rar), 72, y + 32, 10.5, RC[it.rar], "left");
    const bx = W - 18 - 82, by = y + 8, isF = it.cat === "food" || it.cat === "misc", owned = !isF && S.own.includes(it.id);
    if (isF) { txt("x" + (S.inv[it.id] || 0), bx - 8, y + 23, 12, "#9b7a90", "right"); priceBtn(bx, by, 76, it.price, () => A.buyItem(it.id), cl); }
    else if (!owned) priceBtn(bx, by, 76, it.price, () => A.buyItem(it.id), cl);
    else if (it.cat === "toy") { rr(bx, by, 76, 28, 11, "#f1e9ee"); txt(tr("owned"), bx + 38, by + 15, 11, "#9b7a90"); }
    else { const on = it.cat === "wear" ? S.eq[S.cur]?.[it.slot!] === it.id : it.cat === "deco" ? S.deco[it.slot!] === it.id : S.wall === it.id; btn(bx, by, 76, 28, on && it.cat !== "wall" ? tr("remove") : on ? "✓" : tr("use"), on ? "#8d99a6" : th().acc, () => A.toggleItem(it.id), true, cl); }
  }));
}
function pEgg(y0: number, h: number) {
  const E = A.EGG, cx = W / 2, cy = y0 + 52;
  if (E.ph === 1) { E.t += 1 / 60; if (E.t > 1.6) E.ph = 2; }
  g.save(); g.translate(cx, cy); if (E.ph === 1) g.rotate(Math.sin(E.t * 30) * 0.25 * Math.min(1, E.t)); ell(0, 0, 30, 38, "#fff6e5"); ell(-8, -10, 6, 5, "#ffd0e1"); ell(10, 8, 7, 6, "#cfe8ff"); ell(-6, 16, 4, 4, "#ffe7a0");
  if (E.ph === 1 && E.t > 0.8) { g.strokeStyle = "#8a6a4a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-14, -6); g.lineTo(-4, 2); g.lineTo(-10, 10); g.lineTo(2, 16); g.stroke(); } g.restore();
  if (E.ph === 2) { rr(40, y0 + 4, W - 80, 96, 16, "rgba(255,255,255,.98)", RC[BYID[E.id].rar]); txt(tr("got"), W / 2, y0 + 18, 11, "#9b7a90"); itemIcon(E.id, W / 2, y0 + 50, 22); txt(nm(E.id), W / 2, y0 + 78, 14); txt(tr("r" + BYID[E.id].rar) + (E.dup ? "  ·  " + tr("dup", E.dup) : ""), W / 2, y0 + 92, 10.5, RC[BYID[E.id].rar]); }
  txt(tr("tickets") + ": " + S.tickets, W / 2, y0 + 112, 12, "#9b7a90");
  btn(30, y0 + 124, 140, 34, tr("open") + "  " + 50, th().acc, () => { A.EGG.ph = 0; A.openEgg(false); }); coin(54, y0 + 141, 7);
  btn(190, y0 + 124, 140, 34, tr("open") + " 🎟 " + S.tickets, S.tickets > 0 ? "#ffa733" : "#d9d2d6", () => { A.EGG.ph = 0; A.openEgg(true); }, S.tickets > 0); void h;
}
function startGame(id: string) { if (!A.canPlay()) return; GM.id = id; GM.game = GAMES[id](); GM.st = "intro"; V.scene = "game"; V.panel = ""; }
function glyph(id: string, x: number, y: number) {
  if (id === "g_catch") foodIcon("apple", x, y, 14); else if (id === "g_memory") { rr(x - 12, y - 14, 24, 28, 5, th().acc); star(x, y, 7, "#fff"); } else if (id === "g_rhythm") { ell(x, y, 15, 9, th().acc); }
  else if (id === "g_run") miniPet(PD(), x, y, 0.16); else if (id === "g_mole") { ell(x, y + 4, 12, 13, "#9b7653"); ell(x, y + 8, 7, 5, "#d7b896"); } else if (id === "g_fish") foodIcon("fish", x, y, 13);
  else if (id === "wheel") { for (let i = 0; i < 6; i++) { g.fillStyle = ["#ff6b6b", "#ffc93c", "#5ec36b", "#4aa8e8", "#a855f7", "#ff9fbe"][i]; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 15, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3); g.fill(); } } else heart(x, y, 13, "#ff6b9a");
}
function pPlay(y0: number, h: number) {
  const tiles = [...GAME_IDS, "wheel", "playdate"], cl: [number, number] = [y0, y0 + h], toys = ITEMS.filter((i) => i.cat === "toy" && S.own.includes(i.id)), rows = Math.ceil(tiles.length / 3);
  scroller("play", y0, h, 22 + rows * 84 + (toys.length ? 28 + toys.length * 50 : 0), (oy) => {
    txt(`${tr("limit")}: ${A.CAP - A.gcapLeft()}/${A.CAP}`, W / 2, oy + 9, 11, "#9b7a90");
    tiles.forEach((id, i) => { const x = 18 + (i % 3) * 110, y = oy + 22 + Math.floor(i / 3) * 84, dis = id === "playdate" && S.owned.length < 2; rr(x, y, 104, 78, 16, dis ? "#f1e9ee" : th().soft, th().line); g.globalAlpha = dis ? 0.4 : 1; glyph(id, x + 52, y + 26); g.globalAlpha = 1;
      txt(tr(id.startsWith("g_") || id === "playdate" ? id : "wheel"), x + 52, y + 54, 11, "#5b3a55"); if (S.hs[id]) txt(`${tr("best")} ${S.hs[id]}`, x + 52, y + 68, 9.5, "#9b7a90");
      hit(x, y, 104, 78, () => (id === "wheel" ? (V.panel = "wheel") : id === "playdate" ? A.startPlaydate() : startGame(id)), { clip: cl }); });
    if (toys.length) { const ty = oy + 22 + rows * 84; txt(tr("t_toy"), 22, ty + 10, 12, "#9b7a90", "left");
      toys.forEach((t, i) => { const y = ty + 24 + i * 50, cd = (S.toyT[t.id] || 0) > Date.now(); row(y, 46); toyIcon(t.id, 46, y + 23, 14); txt(nm(t.id), 72, y + 23, 13, "#5b3a55", "left"); btn(W - 18 - 82, y + 9, 76, 28, tr("play"), th().acc, () => A.useToy(t.id), !cd, cl); }); }
  });
}
function pPets(y0: number, h: number) {
  const cl: [number, number] = [y0, y0 + h];
  scroller("pets", y0, h, PETS.length * 46, (oy) => PETS.forEach((d, i) => {
    const ry = oy + i * 46, own = S.owned.includes(d.id), cur = S.cur === d.id, lv = cur ? S.lvl : S.pets[d.id]?.lvl ?? 1;
    rr(18, ry, W - 36, 42, 14, cur ? th().soft : "#fff", cur ? th().acc : th().line); g.globalAlpha = own ? 1 : 0.55; miniPet(d, 46, ry + 26, 0.17); g.globalAlpha = 1;
    txt(pname(d.id), 78, ry + 15, 14, "#5b3a55", "left"); txt(tr("k_" + d.kind) + (own ? "  ·  Lv " + lv : ""), 78, ry + 31, 11, "#9b7a90", "left");
    const bx = W - 18 - 92, by = ry + 6;
    if (cur) { rr(bx, by, 84, 30, 12, "#f1e9ee"); txt("✓", bx + 42, by + 16, 15, th().acc); } else if (own) btn(bx, by, 84, 30, tr("select"), th().acc, () => A.switchPet(d.id), true, cl);
    else { const ok = S.coins >= d.price; rr(bx, by + 3, 84, 30, 12, "rgba(0,0,0,.1)"); rr(bx, by, 84, 30, 12, ok ? th().acc : "#d9d2d6"); coin(bx + 20, by + 15, 8); txt(String(d.price), bx + 34, by + 16, 14, "#fff", "left"); hit(bx, by, 84, 30, () => A.buyPet(d.id), { clip: cl }); }
  }));
}
function pMenu(y0: number, h: number) {
  const T: [string, boolean][] = [["quests", qClaimable()], ["ach", false], ["coll", false], ["stats", false], ["diary", false], ["calendar", A.canClaimDaily()], ["work", A.jobReady()], ["bank", false], ["photo", false], ["settings", false]], cl: [number, number] = [y0, y0 + h];
  scroller("menu", y0, h, Math.ceil(T.length / 3) * 76, (oy) => T.forEach(([k, b], i) => { const x = 18 + (i % 3) * 110, y = oy + Math.floor(i / 3) * 76; rr(x, y, 104, 70, 16, th().soft, th().line); qicon(k, x + 52, y + 26); txt(tr(k), x + 52, y + 54, 11, "#5b3a55"); if (b) badge(x + 94, y + 10); hit(x, y, 104, 70, () => (k === "photo" ? ((V.panel = ""), (V.scene = "photo")) : (V.panel = k)), { clip: cl }); }));
}
function pQuests(y0: number, h: number) {
  const items: ({ hd: string } | (typeof QUESTS)[number])[] = []; for (const p of ["d", "w", "m"]) { items.push({ hd: p }); QUESTS.filter((q) => q.p === p).forEach((q) => items.push(q)); }
  const cl: [number, number] = [y0, y0 + h]; let tot = 0; for (const it of items) tot += "hd" in it ? 24 : 50;
  scroller("quests", y0, h, tot, (oy) => { let y = oy; for (const it of items) {
    if ("hd" in it) { txt(tr("p_" + it.hd) + (it.hd === "d" ? "  ·  ↻ " + hms(msToMidnight()) : ""), 24, y + 12, 12, "#9b7a90", "left"); y += 24; continue; }
    const per = it.p === "d" ? S.cd : it.p === "w" ? S.cw : S.cm, v = Math.min(it.n, per.v[it.st] || 0), done = v >= it.n, got = per.c.includes(it.id);
    row(y, 46); txt(tr("qs_" + it.st, it.n), 28, y + 14, 12, "#5b3a55", "left"); rr(28, y + 28, 140, 9, 4.5, "#ecdbe5"); rr(28, y + 28, Math.max(9, 140 * (v / it.n)), 9, 4.5, "#7ad67a"); txt(`${v}/${it.n}`, 176, y + 33, 10.5, "#9b7a90", "left");
    const bx = W - 18 - 92, by = y + 8;
    if (got) btn(bx, by, 84, 30, "✓ " + tr("done"), "#aaa", () => {}, false, cl); else if (done) btn(bx, by, 84, 30, tr("claim") + " +" + it.r, th().acc, () => A.claimQuest(it), true, cl); else { rr(bx, by, 84, 30, 11, "#f1e9ee"); coin(bx + 22, by + 15, 8); txt("+" + it.r, bx + 38, by + 16, 14, "#c98a1b", "left"); }
    y += 50; } });
}
function pAch(y0: number, h: number) {
  scroller("ach", y0, h, ACH.length * 44, (oy) => ACH.forEach((a, i) => { const y = oy + i * 44, got = S.ach.includes(a.id), sec = !!a.sec;
    row(y, 40, got ? th().soft : "#fff"); g.globalAlpha = got ? 1 : 0.35; qicon("ach", 38, y + 20); g.globalAlpha = 1;
    txt(sec && !got ? tr("locked") : tr(sec ? SEC[a.id] : "qs_" + a.st, a.n), 62, y + 15, 12, got ? "#5b3a55" : "#9b7a90", "left");
    if (!sec) { rr(62, y + 25, 140, 8, 4, "#ecdbe5"); const v = a.st === "pets" ? S.owned.length : S.tot[a.st] || 0; rr(62, y + 25, Math.max(8, 140 * Math.min(1, v / a.n)), 8, 4, got ? "#ffc93c" : "#7ad67a"); txt(`${Math.min(v, a.n)}/${a.n}`, 210, y + 29, 10, "#9b7a90", "left"); }
    coin(W - 56, y + 20, 7); txt("+" + a.r, W - 44, y + 21, 12, got ? "#c98a1b" : "#bbb", "left"); }));
}
function pColl(y0: number, h: number) {
  const cats: [string, string][] = [["food", "t_food"], ["toy", "t_toy"], ["wear", "t_wear"], ["deco", "t_deco"], ["wall", "t_wall"]], L = ITEMS.filter((i) => i.cat !== "misc"), seenN = L.filter((i) => S.seen.includes(i.id) || S.own.includes(i.id)).length;
  let tot = 0; for (const [c] of cats) tot += 26 + Math.ceil(L.filter((i) => i.cat === c).length / 6) * 52;
  scroller("coll", y0, h, tot + 20, (oy) => { let y = oy; txt(`${seenN}/${L.length}`, W / 2, y + 8, 13, th().acc); y += 20;
    for (const [c, k] of cats) { txt(tr(k), 24, y + 10, 12, "#9b7a90", "left"); y += 24; L.filter((i) => i.cat === c).forEach((it, i) => { const x = 20 + (i % 6) * 53, yy = y + Math.floor(i / 6) * 52, has = S.seen.includes(it.id) || S.own.includes(it.id) || (S.inv[it.id] || 0) > 0;
      rr(x, yy, 48, 48, 12, has ? "#fff" : "#f1e9ee", has ? RC[it.rar] : "#e4d9df"); if (has) itemIcon(it.id, x + 24, yy + 24, 12); else txt("?", x + 24, yy + 24, 16, "#cbbfc6"); }); y += Math.ceil(L.filter((i) => i.cat === c).length / 6) * 52 + 2; } });
}
function pStats(y0: number, h: number) {
  const age = Math.floor((Date.now() - S.born) / 864e5), rows: [string, string][] = [[tr("st_age"), tr("days_n", age)], [tr("st_days"), String(S.tot.days || 1)], [tr("st_pat"), String(S.tot.pat || 0)], [tr("st_feed"), String(S.tot.feed || 0)], [tr("st_game"), String(S.tot.game || 0)], [tr("st_coins"), String(S.tot.coins || 0)]];
  scroller("stats", y0, h, 70 + rows.length * 30 + 50, (oy) => { miniPet(PD(), 56, oy + 40, 0.28, S.lvl); txt(pname(), 120, oy + 26, 18, "#5b3a55", "left"); txt(`Lv ${S.lvl} · ${tr("k_" + PD().kind)}`, 120, oy + 48, 12, "#9b7a90", "left");
    rows.forEach(([a, b], i) => { const y = oy + 76 + i * 30; row(y, 26); txt(a, 28, y + 14, 12, "#5b3a55", "left"); txt(b, W - 28, y + 14, 13, th().acc, "right"); });
    const by = oy + 76 + rows.length * 30 + 6; btn(18, by, 156, 32, tr("rename"), th().acc, A.renamePet, true, [y0, y0 + h]); btn(186, by, 156, 32, tr("card") + " · " + tr("share"), "#ffa733", () => { makeCard(); }, true, [y0, y0 + h]); });
}
const fmtD = (key: string, a: string[], p: string) => { let s = (T["d_" + key] ?? [key, key, key, key, key])[S.lang].replace(/\{p\}/g, pname(p)); a.forEach((v, i) => (s = s.replace("{" + i + "}", v))); return s; };
function pDiary(y0: number, h: number) {
  scroller("diary", y0, h, Math.max(1, S.diary.length) * 40, (oy) => S.diary.forEach((e, i) => { const y = oy + i * 40; row(y, 36); txt(new Date(e.t).toLocaleDateString(["id", "en", "es", "fr", "pt"][S.lang], { day: "numeric", month: "short" }), 26, y + 18, 11, th().acc, "left"); txt(fmtD(e.k, e.a, e.p), 84, y + 18, 11.5, "#5b3a55", "left"); }));
}
function pCal(y0: number, h: number) {
  void h; const can = A.canClaimDaily(), nextS = S.lastClaim === dn() - 1 ? S.streak + 1 : 1, idx = can ? (nextS - 1) % 7 : (S.streak - 1) % 7;
  txt(tr("cal_streak", S.streak), W / 2, y0 + 10, 14, th().acc);
  A.DAILY.forEach((r, i) => { const x = 18 + i * 46.5, y = y0 + 28, done = can ? i < idx : i <= idx; rr(x, y, 43, 66, 12, done ? th().soft : "#fff", can && i === idx ? th().acc : th().line); txt(`${i + 1}`, x + 21, y + 11, 11, "#9b7a90");
    if (r.c) { coin(x + 21, y + 34, 9); txt(String(r.c), x + 21, y + 54, 11, "#c98a1b"); } else { rr(x + 11, y + 26, 20, 20, 6, "#fff6e5", "#d9a066"); txt("🥚", x + 21, y + 36, 11); } if (done) txt("✓", x + 21, y + 34, 22, "#5ec36b"); });
  btn(80, y0 + 106, 200, 36, can ? tr("claim") : tr("done"), th().acc, A.claimDaily, can);
  rr(30, y0 + 160, 300, 10, 5, "#ecdbe5"); rr(30, y0 + 160, Math.max(10, 300 * ((S.streak % 30) / 30)), 10, 5, "#ffc93c"); txt(`${tr("cal_bonus")}  ${S.streak % 30}/30`, W / 2, y0 + 184, 12, "#9b7a90");
}
function pWork(y0: number, h: number) {
  const j = S.job; void h;
  if (j) { const left = j.end - Date.now(), ready = left <= 0; txt(tr("w_away"), W / 2, y0 + 20, 14); rr(40, y0 + 40, 280, 12, 6, "#ecdbe5"); rr(40, y0 + 40, Math.max(12, 280 * (1 - Math.max(0, left) / (j.hrs * 3600e3))), 12, 6, "#7ad67a"); txt(ready ? tr("w_done") : tr("w_left", hms(left)), W / 2, y0 + 72, 13, th().acc); if (ready) btn(100, y0 + 94, 160, 38, tr("claim"), th().acc, A.collectJob); return; }
  txt(tr("w_send"), W / 2, y0 + 12, 14);
  A.JOBS.forEach((o, i) => { const y = y0 + 34 + i * 54; row(y, 48); txt(`${o.h}h`, 40, y + 24, 18, th().acc, "left"); coin(120, y + 24, 8); txt(`${o.lo}–${o.hi}`, 134, y + 25, 14, "#c98a1b", "left"); btn(W - 18 - 92, y + 9, 84, 30, tr("start"), th().acc, () => A.startJob(o.h)); });
}
function pBank(y0: number, h: number) {
  void h; coin(W / 2 - 50, y0 + 30, 14); txt(String(S.bank), W / 2 - 30, y0 + 31, 26, "#c98a1b", "left"); txt(tr("bal"), W / 2, y0 + 8, 11, "#9b7a90"); txt(tr("interest"), W / 2, y0 + 62, 11, "#9b7a90");
  [10, 50, 100].forEach((n, i) => btn(24 + i * 110, y0 + 84, 100, 34, `${tr("deposit")} ${n}`, th().acc, () => A.deposit(n), S.coins >= n)); btn(80, y0 + 130, 200, 34, tr("withdraw"), "#ffa733", A.withdrawAll, S.bank > 0);
}
function pWheel(y0: number, h: number) {
  void h; const cx = W / 2, cy = y0 + 90, r = 78, cols = ["#ff6b6b", "#ffc93c", "#5ec36b", "#4aa8e8", "#a855f7", "#ff9fbe", "#ffa733", "#7ad67a"];
  g.save(); g.translate(cx, cy); g.rotate(A.WH.ang); A.PRIZES.forEach((p, i) => { g.fillStyle = cols[i]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, (i * Math.PI) / 4 - Math.PI / 2, ((i + 1) * Math.PI) / 4 - Math.PI / 2); g.fill(); g.save(); g.rotate(((i + 0.5) * Math.PI) / 4); txt(p.c ? String(p.c) : p.f ? "🍎" : "🥚", 0, -r * 0.65, 14, "#fff"); g.restore(); }); ell(0, 0, 10, 10, "#fff"); g.restore();
  g.fillStyle = "#5b3a55"; g.beginPath(); g.moveTo(cx, cy - r - 4); g.lineTo(cx - 9, cy - r - 20); g.lineTo(cx + 9, cy - r - 20); g.fill();
  if (A.WH.res) txt(A.WH.res, W / 2, y0 + 190, 16, th().acc); const can = S.wheel !== dn() && A.WH.spin <= 0; btn(110, y0 + 204, 140, 34, can ? tr("spin") : tr("spun"), th().acc, A.spinWheel, can);
}
function toggle(y: number, label: string, on: boolean, f: () => void, cl: [number, number]) { row(y, 32); txt(label, 30, y + 17, 13, "#5b3a55", "left"); rr(W - 80, y + 5, 44, 22, 11, on ? th().acc : "#d9d2d6"); ell(W - 80 + (on ? 33 : 11), y + 16, 8.5, 8.5, "#fff"); hit(18, y, W - 36, 32, f, { clip: cl }); }
export let syncSettings = () => {};
export const setSync = (f: () => void) => { syncSettings = f; };
function pSettings(y0: number, h: number) {
  const cl: [number, number] = [y0, y0 + h];
  scroller("settings", y0, h, 5 * 33 + 8 + 5 * 36 + 3 * 38 + 16, (oy) => {
    txt(tr("language"), 26, oy + 8, 12, "#9b7a90", "left");
    ["Indonesia", "English", "Español", "Français", "Português"].forEach((n, i) => { const y = oy + 20 + i * 33, sel = i === S.lang; rr(18, y, W - 36, 29, 13, sel ? th().acc : th().soft, sel ? undefined : th().line); txt(n, 36, y + 15, 13, sel ? "#fff" : "#5b3a55", "left"); if (sel) txt("✓", W - 40, y + 15, 14, "#fff"); hit(18, y, W - 36, 29, () => { S.lang = i; }, { clip: cl }); });
    const y1 = oy + 20 + 5 * 33 + 6;
    toggle(y1, tr("sfx"), S.sfx, () => { S.sfx = !S.sfx; syncSettings(); }, cl); toggle(y1 + 36, tr("music"), S.music, () => { S.music = !S.music; syncSettings(); }, cl); toggle(y1 + 72, tr("haptic"), S.haptic, () => { S.haptic = !S.haptic; syncSettings(); }, cl);
    toggle(y1 + 108, tr("notif"), S.notif, () => { S.notif = !S.notif; syncSettings(); }, cl); toggle(y1 + 144, tr("quiet"), S.quiet, () => { S.quiet = !S.quiet; }, cl);
    const y2 = y1 + 186; btn(18, y2, 104, 32, tr("backup"), th().acc, async () => { const c = A.exportCode(); (await copyText(c)) ? toast(tr("copied")) : prompt(tr("backup"), c); }, true, cl);
    btn(128, y2, 104, 32, tr("restore"), "#ffa733", () => { const c = prompt(tr("paste")); if (c) { if (A.importCode(c)) { toast(tr("restored")); setTimeout(() => location.reload(), 600); } else toast(tr("badcode")); } }, true, cl);
    btn(238, y2, 104, 32, tr("tutorial"), "#8d99a6", () => { S.tut = 0; V.panel = ""; }, true, cl);
  });
}
const PAN: Record<string, (y: number, h: number) => void> = { feed: pFeed, shop: pShop, play: pPlay, pets: pPets, menu: pMenu, quests: pQuests, ach: pAch, coll: pColl, stats: pStats, diary: pDiary, calendar: pCal, work: pWork, bank: pBank, settings: pSettings, wheel: pWheel };
function sheet() {
  const H = V.H, sh = H - 78 - H * 0.44; V.sheetY += ((V.panel ? H * 0.44 : H + 10) - V.sheetY) * 0.25; if (V.sheetY > H - 80) return; const y = V.sheetY, p = V.panel || "feed";
  rr(10, y, W - 20, sh, 24, "rgba(255,255,255,.96)", th().line); hit(10, y, W - 20, sh, () => {});
  txt(tr(p), W / 2, y + 22, 17); ell(W - 34, y + 22, 12, 12, "#f1e4ec"); txt("×", W - 34, y + 22, 18, "#9b7a90"); hit(W - 48, y + 8, 30, 30, () => { V.panel = ""; });
  if (SUBS.includes(p) || p === "wheel") { ell(34, y + 22, 12, 12, "#f1e4ec"); txt("‹", 34, y + 21, 20, "#9b7a90"); hit(18, y + 8, 30, 30, () => { V.panel = p === "wheel" ? "play" : "menu"; }); }
  PAN[p]?.(y + 42, sh - 50);
}
function nav() {
  const items = ["feed", "play", "shop", "pets", "menu"];
  items.forEach((id, i) => { const x = 4 + i * 72, y = V.H - 70, on = V.panel === id || (id === "menu" && (SUBS.includes(V.panel))) || (id === "play" && V.panel === "wheel");
    rr(x, y + 3, 64, 62, 18, "rgba(0,0,0,.1)"); rr(x, y, 64, 62, 18, on ? th().acc : "#fff"); qicon(id, x + 32, y + 24); txt(tr(id), x + 32, y + 50, 11, on ? "#fff" : "#5b3a55"); hit(x, y, 64, 62, () => { V.panel = V.panel === id ? "" : id; }); });
}
// ---------- Tutorial ----------
function tutorial() {
  const s = S.tut; if (s >= 6 || V.scene !== "home") return; const H = V.H;
  g.fillStyle = "rgba(20,10,30,.55)"; g.fillRect(0, -V.PT, W, H + V.PT + V.PB); hit(0, -V.PT, W, H + V.PT + V.PB, () => {});
  g.strokeStyle = "#fff"; g.lineWidth = 3; const pul = 4 + Math.sin(V.T0 * 5) * 3;
  if (s === 1) { g.beginPath(); g.arc(W / 2, V.petY, 92 + pul, 0, 7); g.stroke(); } else if (s === 2) rr(4 + 0 * 72 - pul / 2, H - 70 - pul / 2, 64 + pul, 62 + pul, 20, "rgba(255,255,255,.2)", "#fff");
  else if (s === 3) rr(W - 56 - pul / 2, 124, 48 + pul, 200, 20, "rgba(255,255,255,.2)", "#fff"); else if (s === 4) rr(4 + 72 - pul / 2, H - 70 - pul / 2, 136 + pul, 62 + pul, 20, "rgba(255,255,255,.2)", "#fff"); else if (s === 5) rr(4 + 288 - pul / 2, H - 70 - pul / 2, 64 + pul, 62 + pul, 20, "rgba(255,255,255,.2)", "#fff");
  const by = s === 1 || s === 2 ? H * 0.58 : s === 3 ? H * 0.36 : H * 0.3; rr(24, by, W - 48, 118, 20, "#fff", th().acc); g.font = `700 14px ${FONT}`;
  const words = tr("tu_" + (s + 1)).split(" "); let ln = "", yy = by + 28; for (const w of words) { const t = ln ? ln + " " + w : w; if (g.measureText(t).width > W - 90) { txt(ln, W / 2, yy, 14, "#5b3a55", "center", 700); ln = w; yy += 20; } else ln = t; } txt(ln, W / 2, yy, 14, "#5b3a55", "center", 700);
  btn(W - 24 - 110, by + 118 - 42, 100, 32, s === 5 ? tr("tu_go") : tr("tu_next"), th().acc, () => { S.tut++; sfx("pop"); }); if (s < 5) { txt(tr("tu_skip"), 56, by + 118 - 26, 12, "#9b7a90", "left"); hit(30, by + 118 - 42, 70, 32, () => { S.tut = 99; }); }
}
// ---------- UI utama ----------
export function drawUI(dt: number) {
  hud(); sheet(); nav();
  for (let i = P.parts.length - 1; i >= 0; i--) { const p = P.parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt; if (p.life <= 0) { P.parts.splice(i, 1); continue; } g.globalAlpha = Math.min(1, p.life * 1.5); if (p.k === "heart") heart(p.x, p.y, 9, th().acc); else if (p.k === "star") star(p.x, p.y, 9, "#ffc93c"); else coin(p.x, p.y, 8); g.globalAlpha = 1; }
  if (P.drag) { g.globalAlpha = 0.9; foodIcon(P.drag.id, P.drag.x, P.drag.y - 10, 22); g.globalAlpha = 1; }
  tutorial(); toastDraw();
}
export function toastDraw() { if (P.toast.t > 0) { g.font = `800 14px ${FONT}`; const w = Math.min(W - 20, g.measureText(P.toast.s).width + 36); g.globalAlpha = Math.min(1, P.toast.t * 3); rr((W - w) / 2, V.H - 150, w, 34, 17, "rgba(70,40,70,.9)"); txt(P.toast.s, W / 2, V.H - 133, 14, "#fff"); g.globalAlpha = 1; } }
// ---------- Scene penuh layar ----------
function sceneBg() { const gr = g.createLinearGradient(0, 0, 0, V.H); gr.addColorStop(0, th().sky); gr.addColorStop(1, th().bot); g.fillStyle = gr; g.fillRect(0, -V.PT, W, V.H + V.PT + V.PB); }
const backBtn = (f: () => void) => { ell(32, 40, 18, 18, "rgba(255,255,255,.9)"); txt("‹", 31, 39, 24, "#5b3a55"); hit(10, 18, 44, 44, f); };
export function drawScene(dt: number) {
  const H = V.H;
  if (V.scene === "game" && GM.game) {
    const G = GM.game; sceneBg(); hits.length = 0;
    if (GM.st === "play") { G.update(dt); if (G.over) { const r = A.awardGame(GM.id, G.score, G.coins()); GM.coins = r.coins; GM.capped = r.capped; GM.hs = S.hs[GM.id]; GM.st = "over"; sfx("win"); } }
    G.draw(); backBtn(() => { V.scene = "home"; }); txt(`${G.score}`, W - 40, 40, 22, "#5b3a55"); if (G.tl) txt(`${Math.max(0, Math.ceil(G.tl - G.time))}s`, W / 2, 40, 20, th().acc);
    if (GM.st !== "play") { g.fillStyle = "rgba(20,10,30,.45)"; g.fillRect(0, -V.PT, W, H + V.PT + V.PB); rr(30, H * 0.3, W - 60, 190, 22, "#fff", th().acc); hit(0, 0, W, H, () => {});
      if (GM.st === "intro") { txt(tr(GM.id), W / 2, H * 0.3 + 34, 20); txt(tr("i_" + GM.id.slice(2)), W / 2, H * 0.3 + 74, 12.5, "#9b7a90"); txt(`${tr("best")}: ${S.hs[GM.id] || 0}`, W / 2, H * 0.3 + 100, 13, "#9b7a90"); btn(W / 2 - 70, H * 0.3 + 130, 140, 38, tr("start"), th().acc, () => { GM.st = "play"; }); }
      else { txt(`${tr("score")}: ${G.score}`, W / 2, H * 0.3 + 34, 22); coin(W / 2 - 34, H * 0.3 + 76, 12); txt("+" + GM.coins, W / 2 - 16, H * 0.3 + 77, 22, "#c98a1b", "left"); txt(GM.capped ? tr("msg_limit") : `${tr("best")}: ${GM.hs}`, W / 2, H * 0.3 + 108, 12, "#9b7a90"); btn(44, H * 0.3 + 134, 120, 38, tr("again"), th().acc, () => { if (A.canPlay()) { GM.game = GAMES[GM.id](); GM.st = "intro"; } else V.scene = "home"; }); btn(196, H * 0.3 + 134, 120, 38, tr("ret"), "#8d99a6", () => { V.scene = "home"; }); } }
  } else if (V.scene === "bath") {
    sceneBg(); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(0, H * 0.55, W, H); hit(0, 0, 1, 1, () => {});
    drawPetFull(W / 2, H * 0.42, 1); ell(W / 2, H * 0.42 + 70, 120, 34, "#bfe4ff"); for (const f of P.bath.foam) { g.globalAlpha = 0.85; ell(f.x, f.y, f.r, f.r, "#fff"); g.globalAlpha = 1; }
    rr(40, H - 90, W - 80, 14, 7, "rgba(255,255,255,.8)"); rr(40, H - 90, Math.max(14, (W - 80) * (P.bath.prog / 100)), 14, 7, "#4aa8e8"); txt(tr("msg_bath"), W / 2, H - 112, 15); backBtn(() => { V.scene = "home"; });
  } else if (V.scene === "photo") {
    drawWorld(); drawPetBubbleOff(); frame(V.frame);
    if (!V.cap) { backBtn(() => { V.scene = "home"; });
      ell(W / 2, H - 50, 30, 30, "#fff"); ell(W / 2, H - 50, 24, 24, th().acc); qicon("photo", W / 2, H - 50); hit(W / 2 - 30, H - 80, 60, 60, () => { V.cap = true; });
      ell(80, H - 50, 22, 22, "rgba(255,255,255,.9)"); txt("‹", 79, H - 51, 24, "#5b3a55"); hit(58, H - 72, 44, 44, () => { V.frame = (V.frame + 3) % 4; }); ell(W - 80, H - 50, 22, 22, "rgba(255,255,255,.9)"); txt("›", W - 79, H - 51, 24, "#5b3a55"); hit(W - 102, H - 72, 44, 44, () => { V.frame = (V.frame + 1) % 4; }); txt(tr("frame") + " " + (V.frame + 1) + "/4", W / 2, H - 100, 12, "#fff"); }
  }
  toastDraw();
}
const drawPetBubbleOff = () => { P.say.t = 0; };
function frame(f: number) {
  const H = V.H; if (f === 1) for (let i = 0; i < 18; i++) heart(i * 21 + 8, 10 + Math.sin(i) * 3, 8, th().acc), heart(i * 21 + 8, H - 10, 8, th().acc);
  else if (f === 2) { g.strokeStyle = th().acc; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); for (let i = 0; i < 12; i++) star(20 + i * 29, 6, 7, "#ffd23f"), star(20 + i * 29, H - 6, 7, "#ffd23f"); }
  else if (f === 3) { g.fillStyle = "#fff"; g.fillRect(-V.OX, -V.PT, W, 14); g.fillRect(0, -V.PT, 14, H + V.PT + V.PB); g.fillRect(W - 14, -V.PT, 14, H + V.PT + V.PB); g.fillRect(0, H - 60, W, 80); txt(`${pname()} · ${new Date().toLocaleDateString(["id", "en", "es", "fr", "pt"][S.lang])}`, W / 2, H - 30, 16, "#5b3a55"); }
}
export function bathMove(x: number, y: number, d: number) {
  if (!P.bath.on || Math.abs(x - W / 2) > 100 || Math.abs(y - V.H * 0.42) > 100) return; P.bath.prog = Math.min(100, P.bath.prog + d * 0.09); if (Math.random() < 0.5) P.bath.foam.push({ x: x + (Math.random() - 0.5) * 20, y: y + (Math.random() - 0.5) * 20, r: 6 + Math.random() * 9 }); if (P.bath.foam.length > 90) P.bath.foam.shift();
  if (P.bath.prog >= 100) A.finishBath();
}
// ---------- Kartu pet & foto ----------
export function makeCard() {
  const oc = document.createElement("canvas"); oc.width = 600; oc.height = 800; const c = oc.getContext("2d")!, prev = g; setCtx(c); const d = PD();
  const gr = c.createLinearGradient(0, 0, 0, 800); gr.addColorStop(0, d.th.sky); gr.addColorStop(1, d.th.bot); c.fillStyle = gr; c.fillRect(0, 0, 600, 800); c.save(); c.scale(600 / W, 600 / W);
  rr(20, 20, W - 40, 420, 26, "rgba(255,255,255,.7)", d.th.line); miniPet(d, W / 2, 190, 1.35, S.lvl); txt(pname(), W / 2, 372, 26); txt(`Lv ${S.lvl} · ${tr("k_" + d.kind)}`, W / 2, 400, 14, "#9b7a90"); c.restore();
  c.save(); c.scale(600 / W, 600 / W); const age = Math.floor((Date.now() - S.born) / 864e5); [[tr("st_age"), tr("days_n", age)], [tr("st_pat"), String(S.tot.pat || 0)], [tr("st_feed"), String(S.tot.feed || 0)]].forEach(([a, b], i) => { rr(40, 458 + i * 38, W - 80, 32, 12, "rgba(255,255,255,.85)"); txt(a, 56, 474 + i * 38, 13, "#5b3a55", "left"); txt(b, W - 56, 474 + i * 38, 14, d.th.acc, "right"); }); c.restore();
  setCtx(prev); oc.toBlob((b) => { if (b) shareBlob(b, "pet-card.png", pname()); }, "image/png");
}
export function capturePhoto() { cv.toBlob((b) => { if (b) shareBlob(b, "pet-photo.png", pname()); }, "image/png"); }
void mix; void line; void speak; void sleeping; void evKey; void KEY; void newPS; void setCtx;
