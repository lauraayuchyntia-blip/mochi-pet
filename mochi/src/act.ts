import { S, P, V, W, BYID, ITEMS, FOODS, QUESTS, PETS, KEY, tr, nm, pick, line, pname, pdef, speak, toast, burst, log, bump, addCoins, give, seen, unlock, have, snap, save, dn, hourNow, mood, sleeping, working, decay,
  periods, setTick, lastTick, lvNeed, newPS, curEvent, evKey, PD, HR } from "./core";
import { sfx, buzz } from "./audio";
import * as NT from "./native";

const rnd = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
export function guard() { if (working()) { toast(tr("msg_work")); sfx("err"); return true; } return false; }
export function canPlay() {
  if (guard()) return false; if (S.asleep) { toast(tr("msg_lights")); return false; }
  if (S.sick) { toast(tr("msg_sick")); sfx("err"); return false; } if (S.energy < 10) { toast(tr("msg_tired")); sfx("err"); return false; } return true;
}
// ---------- XP & level ----------
export function addXp(n: number) { S.xp += n; while (S.xp >= lvNeed()) { S.xp -= lvNeed(); S.lvl++; levelUp(); } }
function levelUp() {
  const l = S.lvl, c = 5 * l; addCoins(c, false); S.tot.lvl = Math.max(S.tot.lvl || 0, l); log("lvl", l);
  if (l % 3 === 0) give(rnd(FOODS.filter((f) => f.rar <= 1)).id, 2);
  if (l % 5 === 0) { S.tickets++; }
  if (l === 10 || l === 20) { log("evo"); give("goldenapple"); }
  speak(line("up"), 3); toast(tr("lv_up", l, c) + (l % 5 === 0 ? "  🥚" : ""), 3); sfx("up"); burst(14, "star", W / 2, V.petY - 40); P.jump = 0.001;
}
// ---------- Interaksi ----------
export function patPet() {
  if (guard()) return;
  const h = hourNow(); if (h >= 2 && h < 4) unlock("night");
  if (S.asleep) { speak(line("sleepy"), 2.2); return; }
  const was = sleeping(); P.awake = 30; S.happy = Math.min(100, S.happy + (S.sick ? 0.5 : 2)); P.jump = 0.001; P.joy = 1; bump("pat"); sfx("love"); buzz(10);
  if ((S.tot.pat || 0) % 2 === 0) addXp(1);
  if ((S.tot.pat || 0) % 10 === 0) { addCoins(1); burst(2, "coin", W / 2, V.petY - 60); }
  burst(2, "heart", W / 2, V.petY - 50);
  if (was) speak(line("sleepy"), 2.8);
  else if (P.say.t < 1.8) { const m = mood(); speak(pick(m === "sick" ? "sick" : m === "dirty" ? "dirty" : m === "sad" ? "hungry" : "pat"), 2.2); }
  if (S.happy >= 90 && S.hunger >= 90 && S.energy >= 90 && S.clean >= 90) unlock("perfect");
}
export function feedPet(id: string) {
  if (guard()) return; const f = BYID[id];
  if (S.asleep) return toast(tr("msg_lights"));
  if (!(S.inv[id] > 0)) { sfx("err"); return toast(tr("none")); }
  if (S.hunger >= 98) { sfx("err"); return toast(tr("full")); }
  S.inv[id]--; P.awake = 30; P.eat = 1.3; P.food = id; seen(id); bump("feed"); sfx("eat"); buzz(20);
  const fav = PD().fav === id, hate = PD().hate === id;
  S.hunger = Math.min(100, S.hunger + f.hu!); S.happy = clampN(S.happy + f.ha! + (fav ? 20 : hate ? -12 : 0), 0, 100);
  addXp(Math.round(f.xp! * (fav ? 1.5 : 1)));
  S.poopQ.push(Date.now() + (20 + Math.random() * 40) * 60e3);
  if (fav) { speak(pick("fav"), 2.6); bump("favfed"); if ((S.tot.favfed || 0) >= 10) unlock("fav10"); } else if (hate) speak(pick("hate"), 2.6); else speak(pick("eat"), 2.5);
  burst(4, "heart", W / 2, V.petY - 50); P.jump = fav ? 0.001 : P.jump;
}
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export function cleanPoop() { if (S.poop <= 0) return; S.poop--; S.clean = Math.min(100, S.clean + 3); bump("clean"); if (Math.random() < 0.3) { addCoins(1); sfx("coin"); } else sfx("pop"); burst(3, "star", W / 2, V.petY + 60); }
export function toggleLights() {
  if (guard()) return;
  if (S.asleep) { S.asleep = 0; toast(tr("msg_wake")); P.awake = 30; return; }
  if (S.energy >= 98) return toast(tr("msg_wait")); S.asleep = 1; speak(line("sleepy"), 3); sfx("pop");
}
export function giveMed() {
  if (guard()) return; if (!S.sick) return toast(tr("msg_healthy"));
  if (!(S.inv.medicine > 0)) { sfx("err"); return toast(tr("msg_nomed")); }
  S.inv.medicine--; S.sick = 0; bump("cure"); log("cure"); speak(pick("cured"), 3); sfx("win"); burst(6, "heart", W / 2, V.petY - 40);
}
export function startBath() { if (guard()) return; if (S.asleep) return toast(tr("msg_lights")); V.scene = "bath"; V.panel = ""; P.bath = { on: true, prog: 0, foam: [] }; toast(tr("msg_bath")); }
export function finishBath() {
  S.clean = 100; S.happy = Math.min(100, S.happy + 12); addXp(5); bump("bath"); log("bath"); V.scene = "home"; P.bath.on = false; speak(pick("bathed"), 3); sfx("win"); burst(8, "star", W / 2, V.petY - 40);
}
export function useToy(id: string) {
  if (guard()) return; if (S.asleep) return toast(tr("msg_lights")); if (S.sick) return toast(tr("msg_sick")); if (S.energy < 8) return toast(tr("msg_tired"));
  if ((S.toyT[id] || 0) > Date.now()) return toast(tr("msg_wait"));
  S.toyT[id] = Date.now() + 300000; S.energy -= 8; S.happy = Math.min(100, S.happy + BYID[id].ha!); addXp(4); bump("toy"); P.jump = 0.001; P.awake = 30; speak(pick("toy"), 2.5); burst(5, "heart", W / 2, V.petY - 50); sfx("love");
}
// ---------- Toko, pakaian, dekor ----------
export function buyItem(id: string) {
  const it = BYID[id]; if (S.coins < it.price) { sfx("err"); return toast(tr("nocoin")); }
  if (it.cat !== "food" && it.cat !== "misc" && have(id)) return toast(tr("owned"));
  S.coins -= it.price; give(id); bump("buy"); toast(tr("bought")); sfx("coin"); buzz(15);
}
export const eqOf = () => (S.eq[S.cur] ??= {});
export function toggleItem(id: string) {
  const it = BYID[id];
  if (it.cat === "wear") { const e = eqOf(); if (e[it.slot!] === id) delete e[it.slot!]; else e[it.slot!] = id; }
  else if (it.cat === "deco") { if (S.deco[it.slot!] === id) delete S.deco[it.slot!]; else S.deco[it.slot!] = id; }
  else if (it.cat === "wall") S.wall = id;
  sfx("pop");
}
// ---------- Telur ----------
export const EGG = { t: 0, id: "", dup: 0, ph: 0 };
function rollItem(): string {
  const r = Math.random() * 100; let rar = r < 55 ? 0 : r < 83 ? 1 : r < 95 ? 2 : r < 99 ? 3 : 4;
  const pool = (q: number) => ITEMS.filter((i) => i.rar === q && i.cat !== "misc" && i.id !== "meadow"); while (rar > 0 && !pool(rar).length) rar--; return rnd(pool(rar)).id;
}
export function openEgg(ticket: boolean) {
  if (EGG.ph === 1) return;
  if (ticket ? S.tickets < 1 : S.coins < 50) { sfx("err"); return toast(tr("nocoin")); }
  if (ticket) S.tickets--; else S.coins -= 50;
  const id = rollItem(), fresh = give(id); EGG.id = id; EGG.dup = 0; EGG.t = 0; EGG.ph = 1;
  if (!fresh) { EGG.dup = 15 + BYID[id].rar * 20; addCoins(EGG.dup, false); }
  bump("egg"); log("egg", nm(id));
}
// ---------- Quest, hadiah, roda, bank, kerja ----------
export function claimQuest(q: (typeof QUESTS)[number]) {
  const per = q.p === "d" ? S.cd : q.p === "w" ? S.cw : S.cm; if (per.c.includes(q.id) || (per.v[q.st] || 0) < q.n) return;
  per.c.push(q.id); addCoins(q.r, false); sfx("coin"); burst(5, "coin", W / 2, V.sheetY);
}
export const DAILY = [{ c: 10 }, { c: 15 }, { c: 20 }, { c: 25 }, { c: 30 }, { t: 1 }, { c: 60 }] as { c?: number; t?: number }[];
export const canClaimDaily = () => S.lastClaim !== dn();
export function claimDaily() {
  if (!canClaimDaily()) return; S.streak = S.lastClaim === dn() - 1 ? S.streak + 1 : 1; S.lastClaim = dn(); S.tot.streak = Math.max(S.tot.streak || 0, S.streak);
  const r = DAILY[(S.streak - 1) % 7]; if (r.c) addCoins(r.c, false); if (r.t) S.tickets++;
  if (S.streak % 30 === 0) { addCoins(200, false); give("goldenapple"); } sfx("win"); chkA();
}
const chkA = () => bump("noop", 0);
export const PRIZES = [{ c: 10 }, { c: 20 }, { c: 15 }, { c: 50 }, { f: 1 }, { t: 1 }, { c: 30 }, { c: 100 }] as { c?: number; f?: number; t?: number }[];
export const WH = { ang: 0, spin: 0, idx: -1, res: "" };
export function spinWheel() {
  if (S.wheel === dn() || WH.spin > 0) return; S.wheel = dn();
  const wts = [20, 18, 18, 8, 16, 8, 10, 2], tot = wts.reduce((a, b) => a + b); let r = Math.random() * tot, i = 0; while (r > wts[i]) { r -= wts[i]; i++; }
  WH.idx = i; WH.spin = 3.2; WH.res = ""; WH.ang = WH.ang % (Math.PI * 2);
}
export function wheelUpdate(dt: number) {
  if (WH.spin <= 0) return; const tgt = Math.PI * 2 * 6 - ((WH.idx + 0.5) * Math.PI * 2) / 8, k = 1 - WH.spin / 3.2; WH.spin -= dt;
  WH.ang = tgt * (1 - Math.pow(1 - Math.min(1, k + dt / 3.2), 3));
  if (WH.spin <= 0) { const p = PRIZES[WH.idx]; if (p.c) { addCoins(p.c, false); WH.res = "+" + p.c; } else if (p.f) { const f = rnd(FOODS.filter((x) => x.rar === 0)); give(f.id, 2); WH.res = nm(f.id) + " x2"; } else { S.tickets++; WH.res = tr("msg_ticket"); } sfx("win"); }
}
export function deposit(n: number) { n = Math.min(n, S.coins); if (n <= 0) return; S.coins -= n; S.bank += n; if (!S.bankD) S.bankD = dn(); sfx("coin"); }
export function withdrawAll() { if (S.bank <= 0) return; S.coins += S.bank; S.bank = 0; sfx("coin"); }
export const JOBS = [{ h: 1, lo: 10, hi: 18 }, { h: 4, lo: 50, hi: 70 }, { h: 8, lo: 110, hi: 150 }];
export function startJob(h: number) { if (S.job || guard()) return; S.job = { pet: S.cur, end: Date.now() + h * 3600e3, hrs: h }; save(); sfx("pop"); }
export function jobReady() { return !!S.job && Date.now() >= S.job.end; }
export function collectJob() {
  if (!S.job || !jobReady()) return; const j = JOBS.find((x) => x.h === S.job!.hrs) ?? JOBS[0], pay = j.lo + Math.floor(Math.random() * (j.hi - j.lo)), mine = S.job.pet === S.cur;
  addCoins(pay); if (j.h >= 4 && Math.random() < 0.4) give(rnd(ITEMS.filter((i) => i.rar <= 2 && i.cat !== "misc" && i.id !== "meadow")).id);
  bump("job"); log("work", pay); S.job = null; sfx("win"); if (mine) speak(pick("work_back"), 3.5); toast(tr("w_reward", pay), 3);
}
export const evPending = () => { const k = evKey(); return !!k && !S.evc.includes(k); };
export function claimEvent() { if (!evPending()) return; S.evc.push(evKey()); addCoins(60, false); S.tickets++; toast(tr("msg_event"), 3); log("event", tr("ev_" + curEvent())); sfx("win"); }
export function startPlaydate() {
  if (!canPlay()) return; if (S.owned.length < 2) return; if (Date.now() - S.lastPlay < 3600e3) return toast(tr("msg_wait"));
  const b = rnd(S.owned.filter((x) => x !== S.cur)); P.buddy = { id: b, t: 20 }; S.lastPlay = Date.now(); S.happy = Math.min(100, S.happy + 15); S.energy -= 8;
  if (S.pets[b]) S.pets[b].happy = Math.min(100, S.pets[b].happy + 15); addXp(8); bump("playdate"); log("play", pname(b)); speak(pick("playdate", pname(b)), 4); V.panel = ""; sfx("love");
}
// ---------- Pet ----------
export function switchPet(id: string) {
  if (id === S.cur) return; snap(); S.cur = id; const q = S.pets[id] ?? newPS(); Object.assign(S, q); P.jump = 0.001; P.awake = 30; P.eat = 0; P.buddy = null;
  speak(pick("idle"), 3); burst(8, "star", W / 2, V.petY - 40); save();
}
export function buyPet(id: string) {
  const d = pdef(id); if (S.coins < d.price) { sfx("err"); return toast(tr("nocoin")); }
  S.coins -= d.price; S.owned.push(id); S.pets[id] = newPS(); toast(tr("bought")); sfx("up"); switchPet(id); log("adopt"); bump("noop", 0);
}
export function renamePet() { const v = prompt(tr("rename_q"), pname()); if (v && v.trim()) { S.nm = v.trim().slice(0, 12); snap(); save(); } }
// ---------- Mini-game ----------
export const CAP = 80;
export function awardGame(id: string, score: number, raw: number) {
  if (S.gcap.d !== dn()) S.gcap = { d: dn(), v: 0 };
  const coins = Math.max(0, Math.min(raw, CAP - S.gcap.v)); S.gcap.v += coins; addCoins(coins); S.hs[id] = Math.max(S.hs[id] || 0, score);
  S.energy = Math.max(0, S.energy - 10); S.happy = Math.min(100, S.happy + 8); addXp(6); bump("game"); const h = hourNow(); if (h >= 2 && h < 4) unlock("night");
  return { coins, capped: coins < raw };
}
export function gcapLeft() { if (S.gcap.d !== dn()) S.gcap = { d: dn(), v: 0 }; return CAP - S.gcap.v; }
// ---------- Backup ----------
export function exportCode() { snap(); return "MOCHI2:" + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
export function importCode(c: string): boolean {
  try { const o = JSON.parse(decodeURIComponent(escape(atob(c.trim().replace("MOCHI2:", ""))))); if (typeof o.coins !== "number" || !o.pets) return false; localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch { return false; }
}
// ---------- Waktu nyata ----------
export function dailyTick() {
  S.lastDay = dn(); S.tot.days = (S.tot.days || 0) + 1;
  if (S.bank > 0 && S.bankD) { const d = Math.min(30, dn() - S.bankD); for (let i = 0; i < d; i++) S.bank += Math.min(20, Math.floor(S.bank * 0.02)); } S.bankD = dn();
  const age = Math.floor((Date.now() - S.born) / 864e5), ms = [7, 30, 100, 365, 730];
  for (const m of ms) if (age >= m && S.bd < m) { S.bd = m; addCoins(30 + m, false); give("cake"); log("bday", age); speak(pick("bday"), 4); }
  if (curEvent()) log("event", tr("ev_" + curEvent()));
}
export function resume() {
  const now = Date.now(), away = Math.max(0, (now - lastTick) / 1000); setTick(now); decay(away);
  if (periods()) dailyTick();
  if (away >= 1800) { const n = Math.min(20, Math.floor(away / 1800)); addCoins(n, false); toast(tr("back", n), 4); }
  save();
}
export function scheduleNotifs() {
  if (!S.notif) return NT.cancelAll();
  const now = Date.now(), L: NT.Notif[] = [];
  const shift = (t: number) => { const d = new Date(t), h = d.getHours(); if (S.quiet && (h >= 22 || h < 7)) { if (h >= 22) d.setDate(d.getDate() + 1); d.setHours(7, 0, 0, 0); } return d; };
  L.push({ id: 1, title: tr("n_title"), body: tr("n_body"), at: shift(now + Math.max(300, S.hunger > 32 ? (S.hunger - 30) / HR : 3 * 3600) * 1000) });
  if (S.job) L.push({ id: 2, title: tr("n_job_t"), body: tr("n_job_b"), at: new Date(S.job.end) });
  const t = new Date(); t.setDate(t.getDate() + 1); t.setHours(10, 0, 0, 0); L.push({ id: 3, title: tr("n_daily_t"), body: tr("n_daily_b"), at: t });
  L.push({ id: 4, title: tr("n_miss_t"), body: tr("n_miss_b"), at: shift(now + 20 * 3600e3) });
  L.push({ id: 5, title: tr("n_dirty_t"), body: tr("n_dirty_b"), at: shift(now + Math.max(2 * 3600, (S.clean - 25) * 480) * 1000) });
  return NT.schedule(L);
}
