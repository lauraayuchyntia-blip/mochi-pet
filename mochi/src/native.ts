// Jembatan ke plugin Capacitor (aman dijalankan tanpa plugin)
const C: any = (window as any).Capacitor;
const plug = (n: string): any => { try { return C?.registerPlugin?.(n); } catch { return null; } };
const LN = plug("LocalNotifications");
export const hasNative = !!LN;
export async function askPerm() { try { await LN?.requestPermissions(); } catch { /* abaikan */ } }
export async function cancelAll() { try { await LN?.cancel({ notifications: [1, 2, 3, 4, 5].map((id) => ({ id })) }); } catch { /* abaikan */ } }
export interface Notif { id: number; title: string; body: string; at: Date }
export async function schedule(list: Notif[]) {
  if (!LN) return;
  try { await LN.cancel({ notifications: [1, 2, 3, 4, 5].map((id) => ({ id })) }); if (list.length) await LN.schedule({ notifications: list.map((n) => ({ id: n.id, title: n.title, body: n.body, schedule: { at: n.at, allowWhileIdle: true } })) }); } catch { /* abaikan */ }
}
// Bagikan gambar PNG: plugin Filesystem+Share di Android, Web Share / unduh sebagai cadangan.
export async function shareBlob(blob: Blob, name: string, title: string): Promise<boolean> {
  const FS = plug("Filesystem"), SH = plug("Share");
  try {
    if (FS && SH) {
      const data: string = await new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
      const w = await FS.writeFile({ path: name, data, directory: "CACHE" });
      await SH.share({ title, files: [w.uri] }); return true;
    }
    const f = new File([blob], name, { type: "image/png" });
    if ((navigator as any).canShare?.({ files: [f] })) { await (navigator as any).share({ files: [f], title }); return true; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); return true;
  } catch { return false; }
}
export async function copyText(s: string): Promise<boolean> { try { await navigator.clipboard.writeText(s); return true; } catch { return false; } }
