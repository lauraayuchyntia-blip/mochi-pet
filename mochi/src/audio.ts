// Suara (WebAudio, tanpa file) + getar. Tidak bergantung modul lain.
export const AU = { sfx: true, music: true, haptic: false };
let ac: AudioContext | null = null, master: GainNode | null = null, mt = 0, mi = 0;
function ctx() {
  if (!ac) { try { ac = new (window.AudioContext || (window as any).webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination); } catch { return null; } }
  if (ac.state === "suspended") ac.resume();
  return ac;
}
function tone(f: number, d: number, type: OscillatorType = "sine", v = 0.2, at = 0) {
  const a = ctx(); if (!a || !master) return; const o = a.createOscillator(), gn = a.createGain(), t = a.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(v, t + 0.01); gn.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(gn); gn.connect(master); o.start(t); o.stop(t + d + 0.05);
}
export function sfx(n: string) {
  if (!AU.sfx) return;
  if (n === "tap") tone(660, 0.07, "triangle", 0.12);
  else if (n === "coin") { tone(988, 0.08, "square", 0.08); tone(1319, 0.14, "square", 0.08, 0.07); }
  else if (n === "eat") { tone(220, 0.05, "sawtooth", 0.1); tone(260, 0.05, "sawtooth", 0.1, 0.08); tone(200, 0.06, "sawtooth", 0.1, 0.16); }
  else if (n === "up") [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, "triangle", 0.15, i * 0.09));
  else if (n === "err") tone(150, 0.2, "square", 0.1);
  else if (n === "pop") tone(880, 0.05, "sine", 0.15);
  else if (n === "win") [659, 784, 988].forEach((f, i) => tone(f, 0.15, "triangle", 0.14, i * 0.08));
  else if (n === "love") { tone(784, 0.1, "sine", 0.1); tone(988, 0.16, "sine", 0.1, 0.08); }
}
export function unlockAudio() { ctx(); }
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659];
export function musicTick(dt: number) { // melodi pentatonik lembut, dibuat acak
  if (!AU.music || !ac || ac.state !== "running") return;
  mt -= dt; if (mt > 0) return;
  mt = 0.55 + Math.random() * 0.35; mi = Math.max(0, Math.min(7, mi + Math.round((Math.random() - 0.5) * 4)));
  if (Math.random() < 0.8) tone(SCALE[mi], 0.9, "sine", 0.045);
  if (Math.random() < 0.15) tone(SCALE[mi] / 2, 1.4, "triangle", 0.03);
}
export function buzz(ms = 15) {
  if (!AU.haptic) return;
  try { const H = (window as any).Capacitor?.registerPlugin?.("Haptics"); if (H) H.vibrate({ duration: ms }); else navigator.vibrate?.(ms); } catch { /* abaikan */ }
}
