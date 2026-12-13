import { g, W, V, S, P, PD, ell, rr, star, heart, coin, mix, nightF, weather, curEvent, BYID } from "./core";
import type { PetDef } from "./data";

// ---------- Ikon item ----------
export function foodIcon(id: string, x: number, y: number, r: number) {
  const it = BYID[id]; if (!it) return; const c = it.c!, c2 = it.c2!;
  switch (it.ic) {
    case "disc":
      ell(x, y + r * 0.08, r, r * 0.92, c); ell(x - r * 0.35, y - r * 0.2, r * 0.2, r * 0.3, "rgba(255,255,255,.55)", 0.5);
      if (id === "apple" || id === "goldenapple") { g.fillStyle = "#7a4a2b"; g.fillRect(x - 1.5, y - r * 1.05, 3, r * 0.4); ell(x + r * 0.4, y - r * 0.95, r * 0.4, r * 0.2, id === "apple" ? c2 : "#5ec36b", -0.4); }
      else if (id === "cookie") for (const [a, b] of [[-0.35, -0.3], [0.3, -0.1], [-0.1, 0.35], [0.35, 0.4], [-0.5, 0.2]]) ell(x + a * r, y + b * r, r * 0.13, r * 0.13, c2);
      else if (id === "donut") { ell(x, y, r * 0.3, r * 0.3, "#fff3f8"); for (const [a, b] of [[-0.6, -0.3], [0.5, -0.5], [0.1, 0.65], [-0.4, 0.5]]) ell(x + a * r, y + b * r, r * 0.1, r * 0.1, "#fff"); }
      break;
    case "oval":
      ell(x, y, r * 1.05, r * 0.78, id === "sushi" ? "#fff" : c);
      if (id === "egg") ell(x - r * 0.1, y, r * 0.38, r * 0.38, c2); else if (id === "sushi") ell(x, y - r * 0.12, r * 0.85, r * 0.42, c2); else if (id === "steak") { ell(x - r * 0.2, y - r * 0.1, r * 0.55, r * 0.35, c2); ell(x + r * 0.45, y + r * 0.15, r * 0.14, r * 0.14, "#fff"); } else ell(x, y - r * 0.2, r * 0.75, r * 0.32, c2);
      break;
    case "carrot": g.fillStyle = c; g.beginPath(); g.moveTo(x - r * 0.5, y - r * 0.5); g.lineTo(x + r * 0.5, y - r * 0.5); g.lineTo(x, y + r); g.fill(); ell(x - r * 0.25, y - r * 0.75, r * 0.2, r * 0.4, c2, -0.4); ell(x + r * 0.25, y - r * 0.75, r * 0.2, r * 0.4, c2, 0.4); break;
    case "banana": g.strokeStyle = c; g.lineWidth = r * 0.55; g.lineCap = "round"; g.beginPath(); g.arc(x, y - r * 0.2, r * 0.8, 0.2, Math.PI - 0.2); g.stroke(); g.strokeStyle = c2; g.lineWidth = r * 0.12; g.beginPath(); g.arc(x, y - r * 0.2, r * 0.8, 0.2, 0.3); g.stroke(); break;
    case "fish":
      ell(x - r * 0.1, y, r * 0.95, r * 0.6, c); g.fillStyle = c2; g.beginPath(); g.moveTo(x + r * 0.7, y); g.lineTo(x + r * 1.3, y - r * 0.5); g.lineTo(x + r * 1.3, y + r * 0.5); g.fill();
      ell(x - r * 0.5, y - r * 0.12, r * 0.14, r * 0.14, "#fff"); ell(x - r * 0.5, y - r * 0.12, r * 0.07, r * 0.07, "#333"); break;
    case "wedge": g.fillStyle = c; g.beginPath(); g.moveTo(x - r, y + r * 0.6); g.lineTo(x + r, y + r * 0.6); g.lineTo(x, y - r * 0.8); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(x - r * 0.7, y + r * 0.1); g.lineTo(x + r * 0.7, y + r * 0.1); g.lineTo(x + r * 0.55, y - r * 0.2); g.lineTo(x - r * 0.55, y - r * 0.2); g.fill(); break;
    case "bowl": ell(x, y - r * 0.1, r * 0.9, r * 0.35, c); g.fillStyle = c2; g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI); g.fill(); ell(x, y - r * 0.12, r * 0.85, r * 0.3, c); break;
    case "cone": g.fillStyle = c2; g.beginPath(); g.moveTo(x - r * 0.6, y); g.lineTo(x + r * 0.6, y); g.lineTo(x, y + r * 1.1); g.fill(); ell(x, y - r * 0.2, r * 0.7, r * 0.6, c); ell(x, y - r * 0.8, r * 0.18, r * 0.18, "#ff3b5c"); break;
    case "cake": {
      rr(x - r, y - r * 0.1, r * 2, r * 0.95, r * 0.25, "#fff4e0");
      if (it.c2 === "rainbow") { ["#ff5d6c", "#ffb84d", "#ffe14d", "#5ec36b", "#4aa8e8", "#a855f7"].forEach((col, i) => { g.fillStyle = col; g.fillRect(x - r * 0.9 + i * r * 0.3, y + r * 0.12, r * 0.3, r * 0.6); }); rr(x - r, y - r * 0.5, r * 2, r * 0.55, r * 0.28, "#fff"); star(x, y - r * 0.75, r * 0.3, "#ffd23f"); }
      else { rr(x - r, y - r * 0.5, r * 2, r * 0.55, r * 0.28, c); ell(x, y - r * 0.62, r * 0.2, r * 0.2, "#ff3b5c"); g.fillStyle = "#fff"; g.fillRect(x - r * 0.9, y + r * 0.1, r * 1.8, 3); }
      break;
    }
  }
}
export function toyIcon(id: string, x: number, y: number, r: number) {
  if (id === "ball") { ell(x, y, r, r, "#ff6b6b"); g.strokeStyle = "#fff"; g.lineWidth = r * 0.2; g.beginPath(); g.arc(x, y, r * 0.65, 0.3, 2.4); g.stroke(); ell(x - r * 0.35, y - r * 0.4, r * 0.2, r * 0.12, "rgba(255,255,255,.6)", 0.6); }
  else if (id === "yarn") { ell(x, y, r, r, "#6cc6ff"); g.strokeStyle = "#3a96d6"; g.lineWidth = 2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(x, y, r, r * (0.2 + Math.abs(i) * 0.18), i * 0.5, 0, 7); g.stroke(); } }
  else if (id === "plush") { ell(x - r * 0.65, y - r * 0.7, r * 0.3, r * 0.3, "#c58b57"); ell(x + r * 0.65, y - r * 0.7, r * 0.3, r * 0.3, "#c58b57"); ell(x, y, r * 0.95, r * 0.9, "#d9a066"); ell(x, y + r * 0.2, r * 0.45, r * 0.35, "#f6dcb8"); ell(x - r * 0.3, y - r * 0.15, r * 0.1, r * 0.1, "#333"); ell(x + r * 0.3, y - r * 0.15, r * 0.1, r * 0.1, "#333"); ell(x, y + r * 0.1, r * 0.12, r * 0.09, "#333"); }
  else if (id === "drum") { rr(x - r, y - r * 0.5, r * 2, r * 1.1, r * 0.2, "#ff9a3c"); ell(x, y - r * 0.5, r, r * 0.3, "#ffd9a8"); g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * 0.3, y + r * 0.55); g.lineTo(x + r * 0.3, y); g.lineTo(x + r, y + r * 0.55); g.stroke(); }
  else { g.fillStyle = "#ff6bb5"; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r * 0.8, y - r * 0.1); g.lineTo(x, y + r * 0.7); g.lineTo(x - r * 0.8, y - r * 0.1); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x, y + r * 0.7); g.moveTo(x - r * 0.8, y - r * 0.1); g.lineTo(x + r * 0.8, y - r * 0.1); g.stroke(); g.strokeStyle = "#7a5a3a"; g.beginPath(); g.moveTo(x, y + r * 0.7); g.quadraticCurveTo(x - r * 0.4, y + r * 0.9, x, y + r * 1.1); g.stroke(); }
}
// Aksesori digambar pada koordinat pet (pusat badan = 0,0)
export function drawAcc(id: string) {
  g.lineCap = "round";
  if (id === "partyhat") { g.fillStyle = "#ff6bb5"; g.beginPath(); g.moveTo(-20, -62); g.lineTo(0, -122); g.lineTo(20, -62); g.fill(); ell(0, -62, 22, 6, "#ff4d9d"); ell(-5, -90, 3, 3, "#ffe14d"); ell(6, -78, 3, 3, "#fff"); ell(0, -124, 6, 6, "#ffe14d"); }
  else if (id === "cap") { g.fillStyle = "#4b8bff"; g.beginPath(); g.arc(0, -62, 34, Math.PI, 0); g.fill(); ell(26, -62, 24, 6, "#2f6be0"); ell(0, -92, 5, 5, "#fff"); }
  else if (id === "flower") { for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; ell(46 + Math.cos(a) * 9, -64 + Math.sin(a) * 9, 7, 7, "#ff8fb8"); } ell(46, -64, 5, 5, "#ffe14d"); }
  else if (id === "headphones") { g.strokeStyle = "#444"; g.lineWidth = 7; g.beginPath(); g.arc(0, -6, 76, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); rr(-88, -22, 16, 34, 8, "#ff5d8f"); rr(72, -22, 16, 34, 8, "#ff5d8f"); }
  else if (id === "wizard") { g.fillStyle = "#3b3b8f"; g.beginPath(); g.moveTo(-30, -62); g.lineTo(8, -142); g.lineTo(30, -62); g.fill(); ell(0, -62, 42, 9, "#2e2e7a"); star(4, -96, 8, "#ffd23f"); }
  else if (id === "glasses") { g.strokeStyle = "#333"; g.lineWidth = 3; for (const m of [-1, 1]) { g.beginPath(); g.arc(m * 29, -6, 14, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(-15, -6); g.lineTo(15, -6); g.stroke(); }
  else if (id === "shades") { rr(-46, -18, 36, 22, 8, "#222"); rr(10, -18, 36, 22, 8, "#222"); g.strokeStyle = "#222"; g.lineWidth = 4; g.beginPath(); g.moveTo(-10, -12); g.lineTo(10, -12); g.stroke(); ell(-36, -12, 5, 3, "rgba(255,255,255,.4)"); ell(20, -12, 5, 3, "rgba(255,255,255,.4)"); }
  else if (id === "scarf") { g.strokeStyle = "#e8505b"; g.lineWidth = 13; g.beginPath(); g.ellipse(0, 36, 54, 15, 0, 0.1, Math.PI - 0.1); g.stroke(); rr(18, 44, 15, 34, 6, "#e8505b"); g.fillStyle = "#fff"; g.fillRect(18, 60, 15, 4); }
  else if (id === "bowtie") { g.fillStyle = "#e8505b"; g.beginPath(); g.moveTo(0, 48); g.lineTo(-22, 36); g.lineTo(-22, 60); g.closePath(); g.moveTo(0, 48); g.lineTo(22, 36); g.lineTo(22, 60); g.closePath(); g.fill(); ell(0, 48, 6, 6, "#c43b46"); }
  else if (id === "bell") { rr(-32, 38, 64, 8, 4, "#e04b4b"); ell(0, 54, 8, 8, "#ffc93c"); g.fillStyle = "#b8860b"; g.fillRect(-1, 54, 2, 8); }
}
const WI: Record<string, [number, number, number]> = { partyhat: [0, -92, 0.36], cap: [8, -72, 0.46], flower: [46, -64, 1.1], headphones: [0, -6, 0.3], wizard: [0, -100, 0.3], glasses: [0, -6, 0.62], shades: [0, -12, 0.55], scarf: [8, 50, 0.3], bowtie: [0, 48, 0.8], bell: [0, 50, 0.85] };
export function wearIcon(id: string, x: number, y: number, s: number) {
  const [cx, cy, k] = WI[id] ?? [0, 0, 0.5]; g.save(); g.translate(x, y); g.scale(k * (s * 30 / 14), k * (s * 30 / 14)); g.translate(-cx, -cy); drawAcc(id); g.restore();
}
function crown(x: number, y: number) { g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(x - 24, y); g.lineTo(x - 28, y - 30); g.lineTo(x - 12, y - 16); g.lineTo(x, y - 36); g.lineTo(x + 12, y - 16); g.lineTo(x + 28, y - 30); g.lineTo(x + 24, y); g.closePath(); g.fill(); ell(x, y - 8, 4, 4, "#ff5d6c"); }

// ---------- Pet ----------
export interface St { mood: string; sl: boolean; blink: boolean; joy: boolean; eat: number; food: string; wave: number; t: number; lvl: number; eq: Record<string, string>; look: number; anim: string; ap: number }
const EDGE = "rgba(90,55,75,.22)";
export function renderPet(d: PetDef, s: St) {
  const c = d.c, k = d.kind, m = s.mood, stage = s.lvl >= 20 ? 2 : s.lvl >= 10 ? 1 : 0;
  const E = (x: number, y: number, rx: number, ry: number, col: string, rot = 0) => { ell(x, y, rx, ry, col, rot); g.strokeStyle = EDGE; g.lineWidth = 2.5; g.stroke(); };
  if (stage >= 1) { const gr = g.createRadialGradient(0, 0, 50, 0, 0, 135); gr.addColorStop(0, "rgba(255,230,120,0)"); gr.addColorStop(1, stage === 2 ? "rgba(255,215,90,.55)" : "rgba(255,235,150,.3)"); g.globalAlpha = 0.75 + 0.25 * Math.sin(s.t * 2); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 135, 0, 7); g.fill(); g.globalAlpha = 1; }
  g.save(); g.translate(68, 38); g.rotate(Math.sin(s.t * 4) * 0.35);
  if (k === "cat") E(16, 0, 24, 11, c.body); else if (k === "dog") E(14, -8, 11, 24, c.inner, 0.7); else if (k === "chick") E(12, -2, 16, 9, c.dark, -0.3); else E(10, 0, 14, 14, "#fff");
  g.restore();
  for (const mm of [-1, 1]) {
    g.save();
    if (k === "cat") { g.translate(mm * 50, -58); g.rotate(mm * 0.35); E(0, 0, 24, 36, c.body); ell(0, 5, 12, 23, c.inner); }
    else if (k === "bunny") { g.translate(mm * 30, -98); g.rotate(mm * 0.14); E(0, 0, 16, 48, c.body); ell(0, 6, 8, 34, c.inner); }
    else if (k === "panda") { g.translate(mm * 52, -56); E(0, 0, 20, 20, c.dark); }
    g.restore();
  }
  E(0, 0, 80, 70, c.body); ell(0, 28, 48, 34, c.belly);
  const lim = k === "panda" ? c.dark : k === "chick" ? c.inner : c.body, arm = k === "panda" || k === "chick" ? c.dark : c.body;
  E(-34, 66, 25, 13, lim); E(34, 66, 25, 13, lim); E(-76, 22, 12, 21, arm, 0.3 + s.wave); E(76, 22, 12, 21, arm, -0.3 - s.wave);
  if (k === "dog") for (const mm of [-1, 1]) { g.save(); g.translate(mm * 66, -28); g.rotate(-mm * 0.25); E(0, 0, 19, 38, c.inner); g.restore(); }
  if (k === "chick") { ell(-8, -72, 5, 12, c.inner, -0.4); ell(0, -77, 5, 14, c.inner); ell(8, -72, 5, 12, c.inner, 0.4); }
  if (k === "panda") for (const mm of [-1, 1]) ell(mm * 29, -5, 16, 19, c.dark, -mm * 0.4);
  if (k === "dog") { ell(-29, -6, 17, 19, c.inner); ell(0, 18, 30, 21, c.belly); }
  if (m === "dirty" || s.mood === "angry") { ell(-44, 42, 8, 5, "rgba(110,80,50,.45)"); ell(32, 52, 9, 6, "rgba(110,80,50,.45)"); ell(56, 18, 5, 4, "rgba(110,80,50,.4)"); }
  const closed = s.sl || s.blink || s.anim === "yawn", arcCol = k === "panda" ? "#fff" : "#3b2a3f";
  for (const mm of [-1, 1]) {
    const ex = mm * 29 + s.look * 3, ey = -6;
    if (closed || s.joy) {
      g.strokeStyle = arcCol; g.lineWidth = 4; g.beginPath();
      if (s.sl) g.arc(ex, ey - 2, 9, Math.PI * 0.12, Math.PI * 0.88); else if (s.joy) g.arc(ex, ey + 4, 9, Math.PI * 1.1, Math.PI * 1.9); else { g.moveTo(ex - 8, ey + 2); g.lineTo(ex + 8, ey + 2); }
      g.stroke();
    } else if (m === "excited") { ell(ex, ey, 10, 12, "#3b2a3f"); star(ex, ey, 8, "#ffe066"); }
    else if (m === "sick") { g.strokeStyle = arcCol; g.lineWidth = 3; g.beginPath(); g.moveTo(ex - 7, ey - 7); g.lineTo(ex + 7, ey + 7); g.moveTo(ex + 7, ey - 7); g.lineTo(ex - 7, ey + 7); g.stroke(); }
    else if (m === "bored" || m === "tired") { ell(ex, ey + 3, 9.5, 7, k === "panda" ? "#fff" : "#3b2a3f"); g.strokeStyle = k === "panda" ? "#fff" : "#3b2a3f"; g.lineWidth = 3; g.beginPath(); g.moveTo(ex - 11, ey - 3); g.lineTo(ex + 11, ey - 3); g.stroke(); }
    else if (k === "panda") { ell(ex, ey, 9, 11.5, "#fff"); ell(ex, ey + 1, 6, 8, "#2a2030"); ell(ex - 2, ey - 2, 2.6, 2.6, "#fff"); }
    else { ell(ex, ey, 9.5, 12, "#3b2a3f"); ell(ex - 3, ey - 4, 4, 4.5, "#fff"); ell(ex + 3, ey + 4, 2, 2, "#fff"); }
    if (!closed && !s.joy && (m === "sad" || m === "angry")) { g.strokeStyle = "#3b2a3f"; g.lineWidth = 3; g.beginPath(); const inY = m === "sad" ? -26 : -14, outY = m === "sad" ? -20 : -25; g.moveTo(ex - mm * 10, ey + inY); g.lineTo(ex + mm * 9, ey + outY); g.stroke(); }
    ell(mm * 50, 16, 12, 7.5, m === "angry" ? "rgba(255,70,70,.55)" : "rgba(255,110,150,.45)");
    if (k === "cat") { g.strokeStyle = "#e9a2bc"; g.lineWidth = 2; g.beginPath(); g.moveTo(mm * 62, 8); g.lineTo(mm * 88, 3); g.moveTo(mm * 62, 14); g.lineTo(mm * 88, 16); g.stroke(); }
  }
  g.strokeStyle = "#7a3f5c"; g.lineWidth = 3; g.lineCap = "round";
  const open = s.eat > 0 ? Math.abs(Math.sin(s.t * 14)) : s.anim === "yawn" ? Math.sin(s.ap * Math.PI) : 0;
  if (k === "chick") { ell(0, 11, 10, 6, c.inner); ell(0, 17 + open * 6, 8, 4 + open * 3, "#ff8c1a"); }
  else {
    if (k === "dog") ell(0, 9, 9, 6, "#3b2a3f"); else if (k === "panda") ell(0, 9, 6.5, 4.5, "#3b2a3f"); else ell(0, 9, 4.5, 3.2, k === "bunny" ? "#ff8fb0" : "#ff7fa6");
    const my = k === "dog" ? 18 : 14;
    if (open > 0) { ell(0, 24, 10 + (s.anim === "yawn" ? 3 : 0), 3 + open * 10, "#7a2d4a"); ell(0, 28 + open * 3, 5, 2.5 + open * 2, "#ff8fa8"); }
    else if (m === "sad" || m === "angry") { g.beginPath(); g.arc(0, 30, 8, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else if (m === "bored" || m === "tired") { g.beginPath(); g.moveTo(-7, 20); g.lineTo(7, 20); g.stroke(); }
    else if (m === "sick") { g.beginPath(); g.moveTo(-9, 22); g.quadraticCurveTo(-4, 17, 0, 22); g.quadraticCurveTo(4, 27, 9, 22); g.stroke(); }
    else if (m === "excited" || s.joy) { g.beginPath(); g.arc(0, my, 11, 0, Math.PI); g.fillStyle = "#7a2d4a"; g.fill(); ell(0, my + 8, 6, 4, "#ff8fa8"); }
    else { g.beginPath(); g.arc(-6, my, 6, 0.1, Math.PI - 0.1); g.arc(6, my, 6, 0.1, Math.PI - 0.1); g.stroke(); if (k === "dog" && m === "happy") ell(0, my + 12, 6, 7, "#ff8fa8"); }
  }
  if (m === "sick") { ell(0, 2, 66, 54, "rgba(130,200,130,.28)"); rr(14, 20, 30, 6, 3, "#fff"); ell(40, 23, 5, 5, "#ff4d4d"); }
  if (m === "sad" || m === "tired") ell(62, -38, 5, 8, "#8fd3ff");
  if (m === "dirty" || m === "angry") for (let i = 0; i < 2; i++) { g.fillStyle = "#333"; g.beginPath(); g.arc(Math.cos(s.t * 4 + i * 3) * 60, -78 + Math.sin(s.t * 5 + i * 3) * 10, 2.5, 0, 7); g.fill(); }
  const eq = s.eq;
  if (eq.neck) drawAcc(eq.neck); if (eq.face) drawAcc(eq.face);
  if (eq.head) drawAcc(eq.head); else if (stage === 2) crown(0, -66);
  else if (s.lvl >= 5) { g.save(); const bp = k === "cat" ? [58, -84] : [36, -74]; g.translate(bp[0], bp[1]); ell(-12, 0, 12, 8, "#ff4d73", 0.4); ell(12, 0, 12, 8, "#ff4d73", -0.4); ell(0, 0, 5, 5, "#ff8fa8"); g.restore(); }
  if (stage >= 1) { star(0, -44, 7, "#ffd23f"); for (let i = 0; i < 3; i++) star(Math.cos(s.t * 1.5 + i * 2.1) * 105, Math.sin(s.t * 1.5 + i * 2.1) * 70 - 10, 4, "#fff3b0"); }
  if (s.eat > 0) foodIcon(s.food, 0, 52, 22 * Math.min(1, s.eat / 1.3 + 0.2));
}
export function miniPet(d: PetDef, x: number, y: number, sc: number, lvl = 1) {
  g.save(); g.translate(x, y); g.scale(sc, sc);
  renderPet(d, { mood: "normal", sl: false, blink: false, joy: false, eat: 0, food: "apple", wave: 0, t: 0, lvl, eq: {}, look: 0, anim: "", ap: 0 }); g.restore();
}

// ---------- Dekorasi ruangan ----------
export function drawDeco(id: string, x: number, y: number, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (id === "plant") { rr(-14, -6, 28, 26, 6, "#c58b57"); for (let i = -2; i <= 2; i++) ell(i * 9, -22 - (2 - Math.abs(i)) * 6, 7, 18, "#5ec36b", i * 0.35); }
  else if (id === "lamp") { rr(-3, -40, 6, 56, 3, "#8a6a4a"); ell(0, 18, 16, 5, "#8a6a4a"); g.fillStyle = "#ffd77a"; g.beginPath(); g.moveTo(-18, -34); g.lineTo(18, -34); g.lineTo(11, -56); g.lineTo(-11, -56); g.fill(); if (nightF() > 0.3) { g.globalAlpha = nightF() * 0.3; ell(0, -20, 50, 50, "#ffe9a0"); g.globalAlpha = 1; } }
  else if (id === "shelf") { rr(-24, -60, 48, 78, 4, "#a8744a"); for (let i = 0; i < 3; i++) { g.fillStyle = "#7a4f2e"; g.fillRect(-22, -42 + i * 24, 44, 4); for (let j = 0; j < 4; j++) rr(-18 + j * 10, -58 + i * 24 + (j % 2) * 3, 7, 16 - (j % 2) * 3, 1, ["#ff6b6b", "#4aa8e8", "#ffc93c", "#5ec36b"][(j + i) % 4]); } }
  else if (id === "toybox") { rr(-26, -22, 52, 36, 6, "#4aa8e8"); rr(-28, -28, 56, 10, 4, "#2f8cff"); star(0, -2, 8, "#ffe14d"); ell(-6, -34, 6, 6, "#ff6b6b"); ell(8, -36, 5, 5, "#ffc93c"); }
  else if (id === "rug") { ell(0, 0, 100, 18, "#ff9fbe"); ell(0, 0, 80, 13, "#fff0f6"); ell(0, 0, 55, 8, "#ff9fbe"); }
  else if (id === "cushion") { rr(-34, -12, 68, 26, 12, "#9a7bff"); star(0, 1, 9, "#fff"); }
  else if (id === "balloons") { for (const [a, b, col] of [[-14, -4, "#ff6b6b"], [8, -16, "#4aa8e8"], [22, 0, "#ffc93c"]] as [number, number, string][]) { g.strokeStyle = "#999"; g.lineWidth = 1; g.beginPath(); g.moveTo(a, b + 18); g.lineTo(0, 50); g.stroke(); ell(a, b, 12, 15, col); ell(a - 4, b - 5, 3, 5, "rgba(255,255,255,.6)"); } }
  else if (id === "bunting") { g.strokeStyle = "#8a6a4a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-W / 2, 0); g.quadraticCurveTo(0, 20, W / 2, 0); g.stroke(); for (let i = 0; i < 9; i++) { const px = -W / 2 + 22 + i * 39, py = 10 * Math.sin((i / 8) * Math.PI) + 1; g.fillStyle = ["#ff6b6b", "#ffc93c", "#5ec36b", "#4aa8e8", "#a855f7"][i % 5]; g.beginPath(); g.moveTo(px - 10, py); g.lineTo(px + 10, py); g.lineTo(px, py + 20); g.fill(); } }
  g.restore();
}
export function wallThumb(id: string, x: number, y: number, w: number, h: number) {
  const cols: Record<string, string[]> = { meadow: ["#9fdcff", "#bfecb8"], room: ["#ffd0e1", "#d9a066"], beach: ["#7fd4ff", "#f6e2a8"], space: ["#1d1650", "#6b6b7e"], candy: ["#ffd1ec", "#fff3da"] }, [a, b] = cols[id] ?? cols.meadow;
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 8); g.clip(); g.fillStyle = a; g.fillRect(x, y, w, h); g.fillStyle = b; g.fillRect(x, y + h * 0.6, w, h * 0.4); if (id === "space") star(x + w * 0.7, y + h * 0.3, 4, "#fff"); g.restore();
}

// ---------- Latar, cuaca, event ----------
const wallCols = (id: string): string[] => {
  const th = PD().th;
  return id === "room" ? [th.line, th.soft, th.soft] : id === "beach" ? ["#7fd4ff", "#c9f0ff", "#fff6dc"] : id === "space" ? ["#0b0f2e", "#1d1650", "#2a1f5a"] : id === "candy" ? ["#ffd1ec", "#ffeaf6", "#e6fff4"] : [th.sky, th.mid, th.bot];
};
export function drawBg() {
  const n = nightF(), H = V.H, th = PD().th, T0 = V.T0, wl = S.wall, w = weather(), space = wl === "space", grey = w === "rain" ? 0.4 : w === "cloud" ? 0.15 : 0;
  const [c0, c1, c2] = wallCols(wl).map((c) => (space ? c : mix(mix(c, "#8e9bb0", grey), "#1b2859", n * 0.85)));
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c0); gr.addColorStop(0.6, c1); gr.addColorStop(1, c2);
  g.fillStyle = gr; g.fillRect(0, -V.PT, W, H + V.PT + V.PB);
  const outdoor = wl !== "room";
  if ((n > 0.1 && outdoor) || space) {
    const a = space ? 1 : n;
    for (let i = 0; i < 26; i++) { g.globalAlpha = a * (0.45 + 0.45 * Math.sin(T0 * 2 + i * 1.7)); star((i * 97) % W, 100 + ((i * 53) % 190), 2 + (i % 3), "#fff7d6"); }
    g.globalAlpha = a; if (!space) { ell(292, 150, 20, 20, "#fff7d6"); ell(300, 144, 18, 18, c0); } g.globalAlpha = 1;
  }
  if (outdoor && !space) for (const [bx, by, s] of [[30, 150, 1], [200, 110, 1.3], [320, 190, 0.8]]) {
    const x = ((bx + T0 * 6 * s) % (W + 140)) - 70; g.globalAlpha = 0.9 * (1 - n * 0.7); const cc = w === "rain" ? "#c9d0da" : "#fff";
    ell(x, by, 34 * s, 14 * s, cc); ell(x - 20 * s, by + 4, 22 * s, 11 * s, cc); ell(x + 22 * s, by + 4, 24 * s, 11 * s, cc); g.globalAlpha = 1;
  }
  if (w === "clear" && outdoor && !space && n < 0.2 && ((dnSeed() % 7) === 0)) { g.globalAlpha = 0.35; ["#ff6b6b", "#ffb84d", "#ffe14d", "#5ec36b", "#4aa8e8", "#a855f7"].forEach((col, i) => { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.arc(W / 2, H * 0.55, 190 - i * 5, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }); g.globalAlpha = 1; }
  const mh = (a: string) => mix(a, "#26394a", n * 0.6);
  if (wl === "meadow") { ell(W * 0.3, H * 0.8, 330, H * 0.32, mh(th.h1)); ell(W * 0.85, H * 0.82, 300, H * 0.3, mh(th.h2)); for (const [fx, fy] of [[40, 0.56], [310, 0.58], [90, 0.62], [270, 0.64]]) { const y = H * fy; for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; ell(fx + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 4, "#fff"); } ell(fx, y, 3.5, 3.5, "#ffd23f"); } }
  else if (wl === "room") { g.globalAlpha = 0.35; for (let i = 0; i < 9; i++) { g.fillStyle = "#fff"; g.fillRect(i * 44, 0, 18, H * 0.58); } g.globalAlpha = 1; g.fillStyle = mh("#d9a066"); g.fillRect(0, H * 0.58, W, H * 0.42); g.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 8; i++) g.fillRect(0, H * 0.58 + i * 38, W, 2); g.fillStyle = mh("#b9824a"); g.fillRect(0, H * 0.58 - 6, W, 8); }
  else if (wl === "beach") { g.fillStyle = mix("#5fc6ff", "#1b2859", n * 0.6); g.fillRect(0, H * 0.4, W, H * 0.14); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(30 + i * 62 + Math.sin(T0 + i) * 6, H * 0.47, 12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } ell(W * 0.5, H * 0.85, 420, H * 0.36, mh("#f6e2a8")); if (n < 0.5) { ell(70, 130, 28, 28, "#ffe36e"); } for (const [sx, sy] of [[60, 0.62], [300, 0.66], [250, 0.58]]) ell(sx, H * sy, 7, 4, "#ffb3c8"); }
  else if (wl === "space") { ell(280, 190, 36, 36, "#ff9a6b"); g.strokeStyle = "#ffd9a8"; g.lineWidth = 4; g.beginPath(); g.ellipse(280, 190, 56, 12, -0.3, 0, 7); g.stroke(); ell(70, 150, 14, 14, "#9ad0ff"); ell(W * 0.5, H * 0.92, 380, H * 0.38, "#6b6b7e"); for (const [cx, cy] of [[70, 0.6], [290, 0.64], [190, 0.7]]) { ell(cx, H * cy, 22, 6, "#565667"); } }
  else if (wl === "candy") { ell(W * 0.5, H * 0.88, 400, H * 0.4, mh("#fff3da")); for (const [lx, ly] of [[40, 0.5], [320, 0.52]]) { g.fillStyle = "#c58b57"; g.fillRect(lx - 2, H * ly, 4, 60); ell(lx, H * ly, 18, 18, "#ff6bb5"); g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.arc(lx, H * ly, 9, 0, 5); g.stroke(); } for (let i = 0; i < 22; i++) ell((i * 71) % W, H * (0.6 + ((i * 29) % 30) / 100), 3, 1.5, ["#ff6b6b", "#4aa8e8", "#ffc93c", "#5ec36b"][i % 4], i);
  }
  if (n > 0.05 && wl !== "space") { g.fillStyle = `rgba(15,20,70,${n * 0.28})`; g.fillRect(0, H * 0.45, W, H); }
}
const dnSeed = () => Math.floor(Date.now() / 864e5);
export function drawWeather() {
  const w = weather(), T0 = V.T0, H = V.H;
  if (w === "rain") { g.strokeStyle = "rgba(120,160,220,.55)"; g.lineWidth = 1.5; for (let i = 0; i < 60; i++) { const x = (i * 37) % W, y = ((i * 91 + T0 * 380) % (H + 40)) - 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y + 12); g.stroke(); } }
  else if (w === "snow") { g.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 50; i++) { const x = ((i * 53) % W) + Math.sin(T0 + i) * 10, y = ((i * 71 + T0 * 40) % (H + 20)) - 10; g.beginPath(); g.arc(x, y, 2 + (i % 3), 0, 7); g.fill(); } }
}
export function drawEvent() {
  const e = curEvent(); if (!e) return; const T0 = V.T0, H = V.H;
  if (e === "christmas") { g.strokeStyle = "#2f8f4a"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 104); g.quadraticCurveTo(W / 2, 128, W, 104); g.stroke(); for (let i = 0; i < 9; i++) ell(20 + i * 40, 106 + 20 * Math.sin((i / 8) * Math.PI), 4, 4, ["#ff4d4d", "#ffe14d", "#4aa8e8"][Math.floor(T0 * 2 + i) % 3]); g.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(((i * 53) % W) + Math.sin(T0 + i) * 8, ((i * 71 + T0 * 30) % (H + 20)) - 10, 2.2, 0, 7); g.fill(); } }
  else if (e === "halloween") { ell(48, H * 0.6, 22, 18, "#ff8a1f"); g.fillStyle = "#222"; g.beginPath(); g.moveTo(40, H * 0.6 - 3); g.lineTo(46, H * 0.6 - 9); g.lineTo(52, H * 0.6 - 3); g.fill(); g.beginPath(); g.moveTo(40, H * 0.6 + 8); g.lineTo(56, H * 0.6 + 8); g.lineTo(48, H * 0.6 + 3); g.fill(); for (let i = 0; i < 3; i++) { const bx = ((T0 * 30 + i * 120) % (W + 60)) - 30, by = 130 + Math.sin(T0 * 3 + i) * 14; g.fillStyle = "#2b2140"; g.beginPath(); g.ellipse(bx, by, 9, 4, 0, 0, 7); g.fill(); ell(bx - 9, by - 4, 6, 3, "#2b2140", -0.5); ell(bx + 9, by - 4, 6, 3, "#2b2140", 0.5); } }
  else if (e === "valentine") for (let i = 0; i < 12; i++) { g.globalAlpha = 0.6; heart(((i * 61) % W) + Math.sin(T0 + i) * 8, H - ((i * 83 + T0 * 25) % (H + 20)), 7 + (i % 3) * 2, "#ff6b9a"); g.globalAlpha = 1; }
  else if (e === "aug17") { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#fff" : "#e53935"; g.beginPath(); g.moveTo(i * 30, 100); g.lineTo(i * 30 + 30, 100); g.lineTo(i * 30 + 15, 124); g.fill(); } }
  else if (e === "newyear") for (let i = 0; i < 40; i++) { g.fillStyle = ["#ff6b6b", "#ffc93c", "#4aa8e8", "#5ec36b"][i % 4]; g.fillRect(((i * 47) % W) + Math.sin(T0 * 2 + i) * 10, ((i * 61 + T0 * 60) % (H + 20)) - 10, 5, 8); }
  else if (e === "eid" || e === "ramadan") { for (let i = 0; i < 4; i++) { const lx = 40 + i * 90, ly = 108 + (i % 2) * 12 + Math.sin(T0 * 2 + i) * 2; g.strokeStyle = "#c9a227"; g.lineWidth = 2; g.beginPath(); g.moveTo(lx, 90); g.lineTo(lx, ly - 12); g.stroke(); rr(lx - 9, ly - 12, 18, 26, 8, "#ffcf4d"); ell(lx, ly, 14, 14, "rgba(255,230,120,.25)"); } g.fillStyle = "#ffe9a0"; g.beginPath(); g.arc(300, 150, 16, 0, 7); g.fill(); g.fillStyle = e === "ramadan" ? "#1d2a5c" : "#26356b"; g.beginPath(); g.arc(306, 146, 14, 0, 7); g.fill(); star(318, 140, 5, "#ffe9a0"); }
}
