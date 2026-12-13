import { g, W, V, S, P, cv, hits, regions, SC, Hit, Region, PD, tr, pick, speak, toast, mood, sleeping, working, log, periods, decay, lastTick, setTick, save, clamp, curEvent, hourNow } from "./core";
import * as A from "./act";
import { drawWorld, } from "./ui";
import { drawUI, drawScene, petHit, bathMove, capturePhoto, setSync } from "./ui";
import { GM, GAMES } from "./games";
import { AU, sfx, buzz, unlockAudio, musicTick } from "./audio";
import { cancelAll, askPerm } from "./native";

// ---------- Layar ----------
const probe = document.createElement("div");
probe.style.cssText = "position:fixed;left:0;top:0;visibility:hidden;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)";
document.body.appendChild(probe);
function resize() {
  V.DPR = window.devicePixelRatio || 1; const w = innerWidth, h = innerHeight;
  cv.width = w * V.DPR; cv.height = h * V.DPR; cv.style.width = w + "px"; cv.style.height = h + "px";
  const full = Math.min(820, Math.max(560, (W * h) / w)), sa = getComputedStyle(probe);
  V.PT = (parseFloat(sa.paddingTop) || 0) * (W / w); V.PB = (parseFloat(sa.paddingBottom) || 0) * (W / w); V.H = full - V.PT - V.PB;
  V.K = Math.min(cv.width / W, cv.height / full); V.OX = (cv.width - W * V.K) / 2; V.OY = (cv.height - full * V.K) / 2;
}
addEventListener("resize", resize); resize();
const syncAU = () => { AU.sfx = S.sfx; AU.music = S.music; AU.haptic = S.haptic; save(); if (S.notif) askPerm(); };
setSync(syncAU); AU.sfx = S.sfx; AU.music = S.music; AU.haptic = S.haptic;

// ---------- Input ----------
const ptr = { down: false, sx: 0, sy: 0, x: 0, y: 0, drag: false, h: null as Hit | null, reg: null as Region | null, pet: false, mode: "", sc0: 0, acc: 0 };
const pos = (e: PointerEvent) => ({ x: (e.clientX * V.DPR - V.OX) / V.K, y: (e.clientY * V.DPR - V.OY) / V.K - V.PT });
cv.addEventListener("pointerdown", (e) => {
  unlockAudio(); if (!localStorage.getItem("mochi_asked")) { localStorage.setItem("mochi_asked", "1"); if (S.notif) askPerm(); }
  const { x, y } = pos(e); Object.assign(ptr, { down: true, sx: x, sy: y, x, y, drag: false, h: null, reg: null, pet: false, mode: "", acc: 0 }); cv.setPointerCapture?.(e.pointerId);
  if (V.scene === "game" && GM.st === "play" && GM.game) { ptr.mode = "game"; GM.game.down(x, y); return; }
  for (let i = hits.length - 1; i >= 0; i--) { const h = hits[i]; if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) { ptr.h = h; break; } }
  ptr.reg = regions.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) ?? null; ptr.pet = !ptr.h && V.scene === "home" && petHit(x, y);
});
cv.addEventListener("pointermove", (e) => {
  if (!ptr.down) return; const { x, y } = pos(e);
  if (ptr.mode === "game") { GM.game?.move(x, y); return; }
  const dx = x - ptr.sx, dy = y - ptr.sy;
  if (!ptr.drag && Math.hypot(dx, dy) > 8) {
    ptr.drag = true;
    if (ptr.h?.drag) { ptr.mode = "item"; ptr.h.drag(x, y, "s"); } else if (ptr.reg) { ptr.mode = "scroll"; ptr.sc0 = SC[ptr.reg.key] || 0; } else ptr.mode = V.scene === "bath" ? "bath" : "stroke";
  }
  if (ptr.drag) {
    const d = Math.hypot(x - ptr.x, y - ptr.y);
    if (ptr.mode === "item") ptr.h!.drag!(x, y, "m"); else if (ptr.mode === "scroll" && ptr.reg) SC[ptr.reg.key] = clamp(ptr.sc0 - dy, 0, ptr.reg.max);
    else if (ptr.mode === "bath") bathMove(x, y, d); else if (ptr.mode === "stroke" && V.scene === "home" && petHit(x, y)) { ptr.acc += d; if (ptr.acc > 70) { ptr.acc = 0; A.patPet(); } }
  }
  ptr.x = x; ptr.y = y;
});
const up = (e: PointerEvent) => {
  if (!ptr.down) return; ptr.down = false; const { x, y } = pos(e);
  if (ptr.mode === "game") { GM.game?.up(); return; }
  if (!ptr.drag) { if (ptr.h) { sfx("tap"); buzz(8); ptr.h.f(); } else if (ptr.pet) A.patPet(); } else if (ptr.mode === "item") ptr.h!.drag!(x, y, "e");
};
cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);

// ---------- Loop ----------
let last = performance.now(), saveT = 0, perT = 0;
const DUR: Record<string, number> = { yawn: 2.2, stretch: 1.6, dance: 3, look: 2.5 };
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; V.T0 += dt;
  const rt = Date.now(); decay((rt - lastTick) / 1000); setTick(rt);
  if (P.jump > 0) { P.jump += dt * 2.2; if (P.jump >= 1) P.jump = 0; }
  P.eat = Math.max(0, P.eat - dt); P.joy = Math.max(0, P.joy - dt); P.awake = Math.max(0, P.awake - dt); P.say.t = Math.max(0, P.say.t - dt); P.toast.t = Math.max(0, P.toast.t - dt);
  if (P.buddy) { P.buddy.t -= dt; if (P.buddy.t <= 0) P.buddy = null; }
  P.idle -= dt;
  if (P.idle <= 0) { P.idle = 6 + Math.random() * 4; if (P.say.t <= 0 && !sleeping() && !working() && V.scene === "home") { const m = mood(), ev = curEvent(); const k = m === "sick" ? "sick" : m === "dirty" ? "dirty" : m === "bored" ? "bored" : m === "angry" ? "angry" : m === "sad" ? "hungry" : m === "excited" ? "excited" : "idle"; speak(ev && Math.random() < 0.25 ? pick("event", tr("ev_" + ev)) : pick(k), 3.2); } }
  const a = P.anim; if (a.k) { a.t += dt; if (a.t >= DUR[a.k]) { a.k = ""; a.next = 7 + Math.random() * 7; } } else { a.next -= dt; if (a.next <= 0 && !sleeping() && !P.eat && !S.sick && V.scene === "home") { a.k = ["yawn", "stretch", "dance", "look"][Math.floor(Math.random() * 4)]; a.t = 0; } }
  if (S.asleep && S.energy >= 100) { S.asleep = 0; toast(tr("msg_wake")); }
  perT += dt; if (perT > 1) { perT = 0; if (periods()) A.dailyTick(); }
  saveT += dt; if (saveT > 5) { saveT = 0; save(); }
  musicTick(dt); A.wheelUpdate(dt);
  const H = V.H; V.petY += ((V.panel ? H * 0.335 : H * 0.4) - V.petY) * Math.min(1, dt * 8); V.petSc += ((V.panel ? 0.62 : 1) - V.petSc) * Math.min(1, dt * 8);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(V.K, 0, 0, V.K, V.OX, V.OY + V.PT * V.K);
  g.save(); g.beginPath(); g.rect(0, -V.PT, W, H + V.PT + V.PB); g.clip(); hits.length = 0; regions.length = 0;
  if (V.scene === "home") { drawWorld(); drawUI(dt); } else drawScene(dt);
  g.restore();
  if (V.cap) { capturePhoto(); V.cap = false; }
  requestAnimationFrame(frame);
}
document.addEventListener("visibilitychange", () => { if (document.hidden) { save(); A.scheduleNotifs(); } else { cancelAll(); A.resume(); } });
V.petY = V.H * 0.4; A.resume(); if (!S.diary.length) log("adopt");
speak(pick(sleeping() ? "sleepy" : S.hunger < 30 ? "hungry" : "idle"), 3.5);
(window as any).MOCHI = { S, V, P, A, hourNow, PD, GM, GAMES };
requestAnimationFrame(frame);
