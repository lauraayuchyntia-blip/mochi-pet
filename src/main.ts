// Mochi Pet — TypeScript + Canvas 2D (portrait). Semua gambar dibuat lewat kode.
type Food = "apple" | "cookie" | "fish" | "cake";
type Panel = "" | "feed" | "shop" | "quests" | "settings";

const LANGS = ["Indonesia", "English", "Español", "Français", "Português"]; // urutan: id,en,es,fr,pt
const T: Record<string, string[]> = {
  feed: ["Makan", "Feed", "Comer", "Nourrir", "Alimentar"],
  shop: ["Toko", "Shop", "Tienda", "Boutique", "Loja"],
  quests: ["Tugas", "Quests", "Misiones", "Quêtes", "Missões"],
  settings: ["Setelan", "Settings", "Ajustes", "Réglages", "Config."],
  language: ["Bahasa", "Language", "Idioma", "Langue", "Idioma"],
  claim: ["Ambil", "Claim", "Reclamar", "Prendre", "Resgatar"],
  done: ["Selesai", "Done", "Hecho", "Fait", "Feito"],
  apple: ["Apel", "Apple", "Manzana", "Pomme", "Maçã"],
  cookie: ["Kue Kering", "Cookie", "Galleta", "Biscuit", "Biscoito"],
  fish: ["Ikan", "Fish", "Pescado", "Poisson", "Peixe"],
  cake: ["Kue Tart", "Cake", "Pastel", "Gâteau", "Bolo"],
  q_pat: ["Elus Mochi 10 kali", "Pet Mochi 10 times", "Acaricia a Mochi 10 veces", "Caresse Mochi 10 fois", "Faça carinho 10 vezes"],
  q_feed: ["Beri makan 3 kali", "Feed Mochi 3 times", "Da de comer 3 veces", "Nourris Mochi 3 fois", "Alimente 3 vezes"],
  q_buy: ["Beli 1 makanan", "Buy 1 food item", "Compra 1 comida", "Achète 1 aliment", "Compre 1 comida"],
  q_lvl: ["Capai level 3", "Reach level 3", "Llega al nivel 3", "Atteins le niveau 3", "Chegue ao nível 3"],
  full: ["Mochi sudah kenyang!", "Mochi is full!", "¡Mochi está lleno!", "Mochi est rassasié !", "Mochi está cheio!"],
  none: ["Makanan habis, beli di Toko", "Out of food, visit the Shop", "Sin comida, ve a la Tienda", "Plus de nourriture, va à la Boutique", "Sem comida, vá à Loja"],
  nocoin: ["Koin tidak cukup", "Not enough coins", "Faltan monedas", "Pas assez de pièces", "Moedas insuficientes"],
  bought: ["Berhasil dibeli!", "Purchased!", "¡Comprado!", "Acheté !", "Comprado!"],
  hungry: ["Perutku lapar...|Mau makan dong~", "I'm hungry...|Feed me please~", "Tengo hambre...|¡Quiero comer!", "J'ai faim...|À manger, s'il te plaît~", "Estou com fome...|Quero comer~"],
  pat: ["Hihi geli!|Enak banget~|Sayang kamu!", "Hehe, that tickles!|So nice~|Love you!", "¡Jeje, cosquillas!|¡Qué rico~|¡Te quiero!", "Hihi, ça chatouille !|Trop bien~|Je t'aime !", "Hihi, cócegas!|Que gostoso~|Te amo!"],
  idle: ["Ayo main!|Hari yang indah~|Zzz... eh?", "Let's play!|Nice day~|Zzz... huh?", "¡Juguemos!|Qué buen día~|Zzz... ¿eh?", "Jouons !|Belle journée~|Zzz... hein ?", "Vamos brincar!|Dia lindo~|Zzz... hã?"],
  eat: ["Nyam nyam, enak!|Terima kasih!", "Yum yum!|Thank you!", "¡Ñam ñam!|¡Gracias!", "Miam miam !|Merci !", "Nham nham!|Obrigado!"],
  up: ["Aku naik level!", "Level up!", "¡Subí de nivel!", "Niveau supérieur !", "Subi de nível!"],
  reset: ["Reset dalam", "Resets in", "Se reinicia en", "Réinit. dans", "Reinicia em"],
  back: ["Mochi menemukan {n} koin saat kamu pergi!", "Mochi found {n} coins while you were away!", "¡Mochi encontró {n} monedas mientras no estabas!", "Mochi a trouvé {n} pièces pendant ton absence !", "Mochi achou {n} moedas enquanto você estava fora!"],
  notif: ["Notifikasi", "Notifications", "Notificaciones", "Notifications", "Notificações"],
  sleepy: ["Hoaam... masih ngantuk~", "Yaawn... still sleepy~", "Bostezo... tengo sueño~", "Bâille... encore sommeil~", "Bocejo... ainda com sono~"],
  n_title: ["Mochi lapar!", "Mochi is hungry!", "¡Mochi tiene hambre!", "Mochi a faim !", "Mochi está com fome!"],
  n_body: ["Ayo beri Mochi makan~", "Come feed Mochi~", "Ven a darle de comer~", "Viens le nourrir~", "Venha alimentar o Mochi~"],
};

const FOODS: { id: Food; price: number; hunger: number; happy: number; xp: number }[] = [
  { id: "apple", price: 5, hunger: 15, happy: 2, xp: 3 },
  { id: "cookie", price: 8, hunger: 20, happy: 10, xp: 4 },
  { id: "fish", price: 15, hunger: 35, happy: 8, xp: 8 },
  { id: "cake", price: 30, hunger: 50, happy: 25, xp: 15 },
];
const QUESTS = [
  { id: "pat", target: 10, reward: 15 },
  { id: "feed", target: 3, reward: 20 },
  { id: "buy", target: 1, reward: 10 },
  { id: "lvl", target: 3, reward: 50 },
];

// ---------- Save ----------
interface Save { lang: number; coins: number; xp: number; lvl: number; hunger: number; happy: number; inv: Record<Food, number>; pat: number; feed: number; buy: number; claimed: string[]; t: number; day: string; notif: boolean; asked: number }
const KEY = "mochi_save_v1";
function load(): Save {
  const l = LANGS.findIndex((_, i) => ["id", "en", "es", "fr", "pt"][i] === navigator.language.slice(0, 2));
  const d: Save = { lang: l < 0 ? 1 : l, coins: 30, xp: 0, lvl: 1, hunger: 70, happy: 70, inv: { apple: 2, cookie: 0, fish: 0, cake: 0 }, pat: 0, feed: 0, buy: 0, claimed: [], t: Date.now(), day: "", notif: true, asked: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s) {
      Object.assign(d, s);
    }
  } catch { /* abaikan */ }
  return d;
}
const S = load();
const save = () => { try { S.t = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* abaikan */ } };
const tr = (k: string) => T[k][S.lang];
const pick = (k: string) => { const a = tr(k).split("|"); return a[Math.floor(Math.random() * a.length)]; };
const need = () => 20 + 10 * S.lvl;

// ---------- Waktu nyata ----------
// Lapar: 100 -> 0 dalam ~10 jam. Senang: ~16 jam. Dihitung dari jam asli, jadi tetap jalan saat game ditutup.
const HR = 1 / 360, AR = 1 / 600;
let lastTick = S.t;
const HO = new URLSearchParams(location.search).get("h"); // debug: ?h=22.5 memaksa jam
const hourNow = () => (HO !== null ? +HO : new Date().getHours() + new Date().getMinutes() / 60);
const nightF = () => { const h = hourNow(); return h < 5 ? 1 : h < 7 ? 1 - (h - 5) / 2 : h < 18 ? 0 : h < 20 ? (h - 18) / 2 : 1; };
const sleeping = () => nightF() > 0.7 && pet.awake <= 0;
const p2 = (x: number) => String(x).padStart(2, "0");
const clockStr = () => { const h = hourNow(); return HO !== null ? `${p2(Math.floor(h))}:${p2(Math.round((h % 1) * 60))}` : new Date().toTimeString().slice(0, 5); };
const hms = () => { const d = new Date(), n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), s = Math.floor((+n - +d) / 1000); return `${p2(Math.floor(s / 3600))}:${p2(Math.floor((s % 3600) / 60))}:${p2(s % 60)}`; };
function mix(a: string, b: string, t: number) {
  const q = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = q(a), B = q(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function decay(secs: number) {
  secs = Math.min(secs, 86400);
  S.hunger = Math.max(5, S.hunger - secs * HR);
  S.happy = Math.max(10, S.happy - secs * AR * (S.hunger < 30 ? 2 : 1));
}
function dailyReset() {
  const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  if (S.day !== k) { S.day = k; S.pat = 0; S.feed = 0; S.buy = 0; S.claimed = S.claimed.filter((c) => c === "lvl"); save(); }
}
function resume() { // dipanggil saat game dibuka / kembali dari background
  const now = Date.now(), away = Math.max(0, (now - lastTick) / 1000); lastTick = now;
  decay(away); dailyReset();
  if (away >= 1800) { const n = Math.min(20, Math.floor(away / 1800)); S.coins += n; showToast(tr("back").replace("{n}", String(n))); toast.t = 4; }
  save();
}
// Notifikasi lokal (plugin @capacitor/local-notifications). Aman dijalankan tanpa plugin.
const LN: any = (window as any).Capacitor?.registerPlugin?.("LocalNotifications");
async function notifPerm() { if (!LN || S.asked) return; S.asked = 1; save(); try { await LN.requestPermissions(); } catch { /* abaikan */ } }
async function cancelNotif() { if (LN) try { await LN.cancel({ notifications: [{ id: 1 }] }); } catch { /* abaikan */ } }
async function scheduleNotif() {
  if (!LN || !S.notif) return;
  const secs = Math.max(300, S.hunger > 32 ? (S.hunger - 30) / HR : 3 * 3600); // saat lapar < 30
  try {
    await LN.cancel({ notifications: [{ id: 1 }] });
    await LN.schedule({ notifications: [{ id: 1, title: tr("n_title"), body: tr("n_body"), schedule: { at: new Date(Date.now() + secs * 1000), allowWhileIdle: true } }] });
  } catch { /* abaikan */ }
}

// ---------- Canvas ----------
const cv = document.getElementById("c") as HTMLCanvasElement;
const g = cv.getContext("2d")!;
const W = 360;
let H = 640, K = 1, OX = 0, OY = 0, DPR = 1;
const FONT = `ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif`;
function resize() {
  DPR = window.devicePixelRatio || 1;
  const w = innerWidth, h = innerHeight;
  cv.width = w * DPR; cv.height = h * DPR; cv.style.width = w + "px"; cv.style.height = h + "px";
  H = Math.min(820, Math.max(560, (W * h) / w));
  K = Math.min(cv.width / W, cv.height / H);
  OX = (cv.width - W * K) / 2; OY = (cv.height - H * K) / 2;
}
addEventListener("resize", resize); resize();

// ---------- Helpers ----------
const hits: { x: number; y: number; w: number; h: number; f: () => void }[] = [];
const hit = (x: number, y: number, w: number, h: number, f: () => void) => hits.push({ x, y, w, h, f });
function rr(x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill();
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); }
}
function txt(s: string, x: number, y: number, size: number, col = "#5b3a55", al: CanvasTextAlign = "center", wt = 800) {
  g.font = `${wt} ${size}px ${FONT}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y);
}
function ell(x: number, y: number, rx: number, ry: number, fill: string, rot = 0) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = fill; g.fill();
}
function heart(x: number, y: number, s: number, c: string) {
  g.fillStyle = c; g.beginPath(); g.moveTo(x, y + s * 0.4);
  g.bezierCurveTo(x - s * 1.1, y - s * 0.2, x - s * 0.6, y - s * 1.1, x, y - s * 0.45);
  g.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.1, y - s * 0.2, x, y + s * 0.4); g.fill();
}
function star(x: number, y: number, r: number, c: string) {
  g.fillStyle = c; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  g.closePath(); g.fill();
}
function coin(x: number, y: number, r: number) {
  ell(x, y, r, r, "#f5a623"); ell(x, y, r * 0.8, r * 0.8, "#ffd35c"); ell(x - r * 0.25, y - r * 0.3, r * 0.2, r * 0.3, "#fff3b8", 0.5);
}
function foodIcon(id: Food, x: number, y: number, r: number) {
  if (id === "apple") {
    ell(x, y + r * 0.1, r, r * 0.92, "#ff5d6c"); ell(x - r * 0.35, y - r * 0.2, r * 0.2, r * 0.3, "#ffb3ba", 0.5);
    g.fillStyle = "#7a4a2b"; g.fillRect(x - 1.5, y - r * 1.05, 3, r * 0.4); ell(x + r * 0.4, y - r * 0.95, r * 0.4, r * 0.2, "#5ec36b", -0.4);
  } else if (id === "cookie") {
    ell(x, y, r, r, "#d9a257"); ell(x, y, r * 0.85, r * 0.85, "#e8b86d");
    for (const [a, b] of [[-0.35, -0.3], [0.3, -0.1], [-0.1, 0.35], [0.35, 0.4], [-0.5, 0.2]]) ell(x + a * r, y + b * r, r * 0.13, r * 0.13, "#6b4226");
  } else if (id === "fish") {
    ell(x - r * 0.1, y, r * 0.95, r * 0.6, "#6cc6ff");
    g.fillStyle = "#4aa8e8"; g.beginPath(); g.moveTo(x + r * 0.7, y); g.lineTo(x + r * 1.3, y - r * 0.5); g.lineTo(x + r * 1.3, y + r * 0.5); g.fill();
    ell(x - r * 0.5, y - r * 0.12, r * 0.14, r * 0.14, "#fff"); ell(x - r * 0.5, y - r * 0.12, r * 0.07, r * 0.07, "#333");
  } else {
    rr(x - r, y - r * 0.1, r * 2, r * 0.95, r * 0.25, "#fff4e0"); rr(x - r, y - r * 0.5, r * 2, r * 0.55, r * 0.28, "#ff9fbe");
    ell(x, y - r * 0.62, r * 0.2, r * 0.2, "#ff3b5c"); g.fillStyle = "#fff"; g.fillRect(x - r * 0.9, y + r * 0.1, r * 1.8, 3);
  }
}
function icon(kind: Panel, x: number, y: number, c: string) {
  g.save(); g.translate(x, y);
  if (kind === "feed") { foodIcon("apple", 0, 1, 11); }
  else if (kind === "shop") { rr(-12, -6, 24, 18, 5, c); g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(0, -6, 7, Math.PI, 0); g.stroke(); coin(0, 4, 5); }
  else if (kind === "quests") { star(0, 0, 13, "#ffc93c"); }
  else { ell(0, 0, 11, 11, c); for (let i = 0; i < 8; i++) { g.save(); g.rotate((i * Math.PI) / 4); g.fillStyle = c; g.fillRect(-3, -14, 6, 7); g.restore(); } ell(0, 0, 4.5, 4.5, "#fff"); }
  g.restore();
}

// ---------- State ----------
let panel: Panel = "";
let sheetY = 9999, petY = 0, petSc = 1, T0 = 0;
const pet = { jump: 0, eat: 0, joy: 0, awake: 0, food: "apple" as Food };
const say = { s: "", t: 0 };
const toast = { s: "", t: 0 };
const parts: { x: number; y: number; vx: number; vy: number; life: number; k: string }[] = [];
let idleTimer = 4;

function speak(s: string, d = 3) { say.s = s; say.t = d; }
function burst(n: number, k: string, x: number, y: number) {
  for (let i = 0; i < n; i++) parts.push({ x: x + (Math.random() - 0.5) * 60, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 60, life: 1.2, k });
}
function addXp(n: number) {
  S.xp += n;
  while (S.xp >= need()) {
    S.xp -= need(); S.lvl++; S.coins += 5 * S.lvl;
    speak(tr("up")); burst(14, "star", W / 2, petY - 40); pet.jump = 0.001;
  }
}
function patPet() {
  const was = sleeping(); pet.awake = 30; S.pat++; S.happy = Math.min(100, S.happy + 2); pet.jump = 0.001; pet.joy = 1;
  if (S.pat % 2 === 0) addXp(1);
  if (S.pat % 10 === 0) { S.coins += 2; burst(3, "coin", W / 2, petY - 60); }
  burst(2, "heart", W / 2, petY - 50);
  if (was) speak(tr("sleepy"), 2.8); else if (say.t < 1.8) speak(pick("pat"), 2.2);
  save();
}
function feedPet(f: (typeof FOODS)[number]) {
  if (S.inv[f.id] <= 0) return showToast(tr("none"));
  if (S.hunger >= 98) return showToast(tr("full"));
  S.inv[f.id]--; S.hunger = Math.min(100, S.hunger + f.hunger); S.happy = Math.min(100, S.happy + f.happy);
  S.feed++; pet.awake = 30; pet.eat = 1.3; pet.food = f.id; speak(pick("eat"), 2.5); burst(4, "heart", W / 2, petY - 50); addXp(f.xp); save();
}
function buyFood(f: (typeof FOODS)[number]) {
  if (S.coins < f.price) return showToast(tr("nocoin"));
  S.coins -= f.price; S.inv[f.id]++; S.buy++; showToast(tr("bought")); save();
}
function showToast(s: string) { toast.s = s; toast.t = 2; }
const progress = (id: string) => (id === "pat" ? S.pat : id === "feed" ? S.feed : id === "buy" ? S.buy : S.lvl);

// ---------- Drawing ----------
function drawBg() {
  const n = nightF(), h = hourNow(), glow = Math.min(1, Math.max(0, 1 - Math.abs(h - 18.6) / 1.5) + Math.max(0, 1 - Math.abs(h - 6) / 1.2));
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, mix("#9fdcff", "#1b2859", n)); gr.addColorStop(0.6, mix("#eaf7ff", "#2e3a78", n));
  gr.addColorStop(1, mix(mix("#fff3f8", "#3a3f78", n), "#ffb48a", glow * 0.65));
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (n > 0.1) {
    for (let i = 0; i < 26; i++) { g.globalAlpha = n * (0.45 + 0.45 * Math.sin(T0 * 2 + i * 1.7)); star((i * 97) % W, 100 + ((i * 53) % 190), 2 + (i % 3), "#fff7d6"); }
    g.globalAlpha = n; ell(292, 150, 20, 20, "#fff7d6"); ell(300, 144, 18, 18, mix("#9fdcff", "#1b2859", n)); g.globalAlpha = 1;
  }
  for (const [bx, by, s] of [[30, 150, 1], [200, 110, 1.3], [320, 190, 0.8]]) {
    const x = ((bx + T0 * 6 * s) % (W + 140)) - 70;
    g.globalAlpha = 0.9 * (1 - n * 0.7); ell(x, by, 34 * s, 14 * s, "#fff"); ell(x - 20 * s, by + 4, 22 * s, 11 * s, "#fff"); ell(x + 22 * s, by + 4, 24 * s, 11 * s, "#fff"); g.globalAlpha = 1;
  }
  ell(W * 0.3, H * 0.8, 330, H * 0.32, mix("#bfecb8", "#3d5a6b", n)); ell(W * 0.85, H * 0.82, 300, H * 0.3, mix("#a8e3a0", "#35505f", n));
  for (const [fx, fy] of [[40, 0.56], [310, 0.58], [90, 0.62], [270, 0.64]]) {
    const y = H * fy; for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; ell(fx + Math.cos(a) * 5, y + Math.sin(a) * 5, 4, 4, "#fff"); } ell(fx, y, 3.5, 3.5, "#ffd23f");
  }
}
function drawPet(cx: number, cy: number, sc: number) {
  const sad = S.hunger < 30, happy = S.happy > 65 || pet.joy > 0, sl = sleeping();
  const bob = Math.sin(T0 * 2.2) * 2.5;
  const jy = pet.jump > 0 ? -Math.sin(pet.jump * Math.PI) * 28 : 0;
  ell(cx, cy + 82 * sc, 70 * sc * (1 + jy / 200), 10 * sc, "rgba(60,40,70,.14)");
  g.save(); g.translate(cx, cy + bob + jy); g.scale(sc * (1 - Math.sin(T0 * 2.2) * 0.008), sc * (1 + Math.sin(T0 * 2.2) * 0.02));
  const body = "#ffc9dd", belly = "#fff0f6", inner = "#ff9fbe";
  g.save(); g.translate(68, 38); g.rotate(Math.sin(T0 * 4) * 0.35); ell(16, 0, 24, 11, body); g.restore();
  for (const s of [-1, 1]) {
    g.save(); g.translate(s * 50, -58); g.rotate(s * 0.35); ell(0, 0, 24, 36, body); ell(0, 5, 12, 23, inner); g.restore();
  }
  ell(0, 0, 80, 70, body); ell(0, 28, 48, 34, belly);
  ell(-34, 66, 25, 13, body); ell(34, 66, 25, 13, body);
  const wave = pet.joy > 0 ? Math.sin(T0 * 14) * 0.25 : 0;
  ell(-76, 22, 12, 21, body, 0.3 + wave); ell(76, 22, 12, 21, body, -0.3 - wave);
  // wajah
  const blink = T0 % 4 < 0.14;
  for (const s of [-1, 1]) {
    const ex = s * 29, ey = -6;
    if (sl || blink || happy) {
      g.strokeStyle = "#3b2a3f"; g.lineWidth = 4; g.lineCap = "round"; g.beginPath();
      if (sl) g.arc(ex, ey - 2, 9, Math.PI * 0.12, Math.PI * 0.88); else if (happy) g.arc(ex, ey + 4, 9, Math.PI * 1.1, Math.PI * 1.9); else { g.moveTo(ex - 8, ey + 2); g.lineTo(ex + 8, ey + 2); }
      g.stroke();
    } else {
      ell(ex, ey, 9.5, 12, "#3b2a3f"); ell(ex - 3, ey - 4, 4, 4.5, "#fff"); ell(ex + 3, ey + 4, 2, 2, "#fff");
    }
    if (sad) { g.strokeStyle = "#3b2a3f"; g.lineWidth = 3; g.beginPath(); g.moveTo(ex - s * 10, ey - 20 + s * 0); g.lineTo(ex + s * 8, ey - 25 + (s > 0 ? 0 : 0)); g.stroke(); }
    ell(s * 50, 16, 12, 7.5, "rgba(255,110,150,.45)");
    g.strokeStyle = "#e9a2bc"; g.lineWidth = 2; g.beginPath(); g.moveTo(s * 62, 8); g.lineTo(s * 88, 3); g.moveTo(s * 62, 14); g.lineTo(s * 88, 16); g.stroke();
  }
  ell(0, 9, 4.5, 3.2, "#ff7fa6");
  g.strokeStyle = "#7a3f5c"; g.lineWidth = 3; g.lineCap = "round";
  if (pet.eat > 0) {
    const o = Math.abs(Math.sin(T0 * 14)); ell(0, 22, 10, 3 + o * 9, "#7a2d4a"); ell(0, 26 + o * 3, 5, 2.5 + o * 2, "#ff8fa8");
  } else if (sad && !sl) { g.beginPath(); g.arc(0, 28, 8, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
  else { g.beginPath(); g.arc(-6, 14, 6, 0.1, Math.PI - 0.1); g.arc(6, 14, 6, 0.1, Math.PI - 0.1); g.stroke(); }
  if (sad) { ell(62, -38, 5, 8, "#8fd3ff"); }
  if (S.lvl >= 5) { g.save(); g.translate(58, -84); ell(-12, 0, 12, 8, "#ff4d73", 0.4); ell(12, 0, 12, 8, "#ff4d73", -0.4); ell(0, 0, 5, 5, "#ff8fa8"); g.restore(); }
  if (pet.eat > 0) foodIcon(pet.food, 0, 52, 22 * Math.min(1, pet.eat / 1.3 + 0.2));
  g.restore();
  if (sl) for (let i = 0; i < 3; i++) { const ph = (T0 * 0.5 + i / 3) % 1; g.globalAlpha = 1 - ph; txt("z", cx + 52 * sc + ph * 26, cy - 52 * sc - ph * 56, 14 + i * 4, "#fff"); g.globalAlpha = 1; }
  if (say.t > 0) {
    g.globalAlpha = Math.min(1, say.t * 3);
    g.font = `800 14px ${FONT}`; const w = g.measureText(say.s).width + 30, bx = Math.max(8, Math.min(W - 8 - w, cx - w / 2)), by = cy - 100 * sc - 46;
    rr(bx, by, w, 32, 16, "#fff", "#ffc9dd");
    g.fillStyle = "#fff"; g.beginPath(); g.moveTo(cx - 8, by + 31); g.lineTo(cx, by + 42); g.lineTo(cx + 8, by + 31); g.fill();
    txt(say.s, bx + w / 2, by + 16, 14); g.globalAlpha = 1;
  }
}
function drawTop() {
  txt(clockStr(), 152, 44, 14, nightF() > 0.5 ? "#fff" : "rgba(60,40,70,.8)");
  rr(14, 26, 104, 34, 17, "rgba(255,255,255,.92)"); coin(34, 43, 11); txt(String(S.coins), 52, 44, 17, "#5b3a55", "left");
  rr(W - 174, 26, 160, 34, 17, "rgba(255,255,255,.92)"); txt("Lv " + S.lvl, W - 160, 44, 15, "#5b3a55", "left");
  rr(W - 108, 37, 84, 12, 6, "#ecdbe5"); rr(W - 108, 37, Math.max(10, 84 * (S.xp / need())), 12, 6, "#ffc93c");
  const low = S.hunger < 30, pulse = low ? 0.6 + Math.sin(T0 * 8) * 0.4 : 1;
  foodIcon("apple", 26, 82, 8); rr(40, 75, 132, 14, 7, "rgba(255,255,255,.8)");
  g.globalAlpha = pulse; rr(40, 75, Math.max(12, 132 * (S.hunger / 100)), 14, 7, low ? "#ff5d5d" : "#ffa94d"); g.globalAlpha = 1;
  heart(196, 83, 8, "#ff6b9a"); rr(210, 75, 136, 14, 7, "rgba(255,255,255,.8)"); rr(210, 75, Math.max(12, 136 * (S.happy / 100)), 14, 7, "#ff6b9a");
}
function btn(x: number, y: number, w: number, h: number, label: string, col: string, f: () => void, on = true) {
  rr(x, y + 3, w, h, 12, on ? "rgba(0,0,0,.14)" : "rgba(0,0,0,.06)"); rr(x, y, w, h, 12, on ? col : "#d9d2d6");
  txt(label, x + w / 2, y + h / 2 + 1, 14, "#fff"); hit(x, y, w, h, f);
}
function drawSheet() {
  const sh = H - 78 - H * 0.44;
  sheetY += ((panel ? H * 0.44 : H + 10) - sheetY) * 0.25;
  if (sheetY > H - 80) return;
  const y = sheetY; rr(10, y, W - 20, sh, 24, "rgba(255,255,255,.96)", "#ffd6e5");
  hit(10, y, W - 20, sh, () => {});
  txt(tr(panel || "feed"), W / 2, y + 24, 18);
  ell(W - 34, y + 24, 12, 12, "#f1e4ec"); txt("×", W - 34, y + 24, 18, "#9b7a90"); hit(W - 48, y + 10, 30, 30, () => (panel = ""));
  if (panel === "feed" || panel === "shop") {
    FOODS.forEach((f, i) => {
      const x = 18 + (i % 2) * 166, cy = y + 42 + (i >> 1) * 112, cw = 158, ch = 104, shop = panel === "shop";
      const dim = !shop && S.inv[f.id] <= 0;
      rr(x, cy, cw, ch, 18, dim ? "#f4eef2" : "#fff0f6", "#ffd0e1");
      g.globalAlpha = dim ? 0.45 : 1; foodIcon(f.id, x + cw / 2, cy + 33, 20); g.globalAlpha = 1;
      txt(tr(f.id), x + cw / 2, cy + 64, 13);
      txt("x" + S.inv[f.id], x + cw - 12, cy + 14, 12, "#9b7a90", "right");
      if (shop) { rr(x + 34, cy + 76, cw - 68, 22, 11, S.coins >= f.price ? "#ff7fa6" : "#d9d2d6"); coin(x + 48, cy + 87, 7); txt(String(f.price), x + cw / 2 + 8, cy + 88, 13, "#fff"); }
      else txt(`+${f.hunger}`, x + cw / 2, cy + 88, 13, "#e68a1f");
      hit(x, cy, cw, ch, () => (shop ? buyFood(f) : feedPet(f)));
    });
  } else if (panel === "quests") {
    txt("↻ " + tr("reset") + " " + hms(), W / 2, y + 42, 11, "#9b7a90");
    QUESTS.forEach((q, i) => {
      const ry = y + 52 + i * 56, p = Math.min(q.target, progress(q.id)), done = p >= q.target, got = S.claimed.includes(q.id);
      rr(18, ry, W - 36, 50, 16, "#fff0f6", "#ffd0e1");
      txt(tr("q_" + q.id), 30, ry + 15, 12.5, "#5b3a55", "left");
      rr(30, ry + 30, 150, 9, 4.5, "#ecdbe5"); rr(30, ry + 30, Math.max(9, 150 * (p / q.target)), 9, 4.5, "#7ad67a");
      txt(`${p}/${q.target}`, 188, ry + 35, 11, "#9b7a90", "left");
      const bx = W - 18 - 98, by = ry + 8;
      if (got) btn(bx, by, 88, 32, "✓ " + tr("done"), "#aaa", () => {}, false);
      else if (done) btn(bx, by, 88, 32, tr("claim") + " +" + q.reward, "#ff7fa6", () => { S.claimed.push(q.id); S.coins += q.reward; burst(6, "coin", W / 2, sheetY); save(); });
      else { rr(bx, by, 88, 32, 12, "#f1e9ee"); coin(bx + 22, by + 16, 8); txt("+" + q.reward, bx + 40, by + 17, 14, "#c98a1b", "left"); }
    });
  } else if (panel === "settings") {
    txt(tr("language"), 30, y + 44, 13, "#9b7a90", "left");
    LANGS.forEach((n, i) => {
      const ry = y + 56 + i * 33, sel = i === S.lang;
      rr(20, ry, W - 40, 30, 13, sel ? "#ff7fa6" : "#fff0f6", sel ? undefined : "#ffd0e1");
      txt(n, 38, ry + 16, 14, sel ? "#fff" : "#5b3a55", "left"); if (sel) txt("✓", W - 40, ry + 16, 15, "#fff");
      hit(20, ry, W - 40, 30, () => { S.lang = i; save(); });
    });
    const ny = y + 226; rr(20, ny, W - 40, 32, 14, "#fff0f6", "#ffd0e1"); txt(tr("notif"), 38, ny + 17, 14, "#5b3a55", "left");
    rr(W - 80, ny + 5, 44, 22, 11, S.notif ? "#ff7fa6" : "#d9d2d6"); ell(W - 80 + (S.notif ? 33 : 11), ny + 16, 8.5, 8.5, "#fff");
    hit(20, ny, W - 40, 32, () => { S.notif = !S.notif; save(); if (S.notif) notifPerm(); });
  }
}
function drawNav() {
  const items: Panel[] = ["feed", "shop", "quests", "settings"];
  items.forEach((id, i) => {
    const x = 8 + i * 88, y = H - 70, on = panel === id;
    rr(x, y + 3, 80, 62, 20, "rgba(0,0,0,.1)"); rr(x, y, 80, 62, 20, on ? "#ff7fa6" : "#fff");
    icon(id, x + 40, y + 24, on ? "#fff" : "#ff9fbe"); txt(tr(id), x + 40, y + 50, 11.5, on ? "#fff" : "#5b3a55");
    hit(x, y, 80, 62, () => (panel = panel === id ? "" : id));
  });
}
function drawFx(dt: number) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 40 * dt;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    g.globalAlpha = Math.min(1, p.life * 1.5);
    if (p.k === "heart") heart(p.x, p.y, 9, "#ff6b9a"); else if (p.k === "star") star(p.x, p.y, 9, "#ffc93c"); else coin(p.x, p.y, 8);
    g.globalAlpha = 1;
  }
  if (toast.t > 0) {
    g.font = `800 14px ${FONT}`; const w = g.measureText(toast.s).width + 36; g.globalAlpha = Math.min(1, toast.t * 3);
    rr((W - w) / 2, H - 112, w, 34, 17, "rgba(70,40,70,.88)"); txt(toast.s, W / 2, H - 94, 14, "#fff"); g.globalAlpha = 1;
  }
}

// ---------- Loop ----------
let last = performance.now(), saveT = 0;
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T0 += dt;
  const nm = Date.now(); decay((nm - lastTick) / 1000); lastTick = nm; if (Math.floor(T0 * 4) % 20 === 0) dailyReset();
  if (pet.jump > 0) { pet.jump += dt * 2.2; if (pet.jump >= 1) pet.jump = 0; }
  pet.eat = Math.max(0, pet.eat - dt); pet.joy = Math.max(0, pet.joy - dt); pet.awake = Math.max(0, pet.awake - dt); say.t = Math.max(0, say.t - dt); toast.t = Math.max(0, toast.t - dt);
  idleTimer -= dt; if (idleTimer <= 0) { idleTimer = 6 + Math.random() * 4; if (say.t <= 0 && !sleeping()) speak(pick(S.hunger < 30 ? "hungry" : "idle"), 3.2); }
  saveT += dt; if (saveT > 5) { saveT = 0; save(); }
  petY += ((panel ? H * 0.32 : H * 0.4) - petY) * Math.min(1, dt * 8); petSc += ((panel ? 0.7 : 1) - petSc) * Math.min(1, dt * 8);

  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
  g.setTransform(K, 0, 0, K, OX, OY); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  hits.length = 0;
  drawBg(); drawPet(W / 2, petY, petSc); drawTop(); drawSheet(); drawNav(); drawFx(dt);
  g.restore();
  requestAnimationFrame(frame);
}
cv.addEventListener("pointerdown", (e) => {
  notifPerm();
  const x = (e.clientX * DPR - OX) / K, y = (e.clientY * DPR - OY) / K;
  for (let i = hits.length - 1; i >= 0; i--) { const h = hits[i]; if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) { h.f(); return; } }
  if (Math.abs(x - W / 2) < 85 * petSc && Math.abs(y - petY) < 85 * petSc) patPet();
});
document.addEventListener("visibilitychange", () => { if (document.hidden) { save(); scheduleNotif(); } else { cancelNotif(); resume(); } });
petY = H * 0.4; resume(); speak(pick(sleeping() ? "sleepy" : S.hunger < 30 ? "hungry" : "idle"), 3.5);
requestAnimationFrame(frame);
