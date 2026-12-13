// Dijalankan setelah `npx cap add android`: portrait, izin notifikasi, versi, ikon launcher & ikon notifikasi.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import sharp from "sharp";
const RES = "android/app/src/main/res", MAN = "android/app/src/main/AndroidManifest.xml", GRADLE = "android/app/build.gradle";
const run = process.env.GITHUB_RUN_NUMBER || "1";

let m = readFileSync(MAN, "utf8");
if (!m.includes("screenOrientation")) m = m.replace("<activity", '<activity android:screenOrientation="portrait"');
if (!m.includes("POST_NOTIFICATIONS")) m = m.replace("</manifest>", '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>');
writeFileSync(MAN, m);

let gr = readFileSync(GRADLE, "utf8");
gr = gr.replace(/versionCode\s+\d+/, `versionCode ${run}`).replace(/versionName\s+"[^"]*"/, `versionName "0.2.${run}"`);
writeFileSync(GRADLE, gr);

const face = (s) => `<g transform="${s}">
<g transform="translate(-50 -58) rotate(-20)"><ellipse rx="24" ry="36" fill="#ffc9dd" stroke="#e7a9c0" stroke-width="3"/><ellipse cy="5" rx="12" ry="23" fill="#ff9fbe"/></g>
<g transform="translate(50 -58) rotate(20)"><ellipse rx="24" ry="36" fill="#ffc9dd" stroke="#e7a9c0" stroke-width="3"/><ellipse cy="5" rx="12" ry="23" fill="#ff9fbe"/></g>
<ellipse rx="80" ry="70" fill="#ffc9dd" stroke="#e7a9c0" stroke-width="3"/><ellipse cy="28" rx="48" ry="34" fill="#fff0f6"/>
<ellipse cx="-29" cy="-6" rx="9.5" ry="12" fill="#3b2a3f"/><ellipse cx="29" cy="-6" rx="9.5" ry="12" fill="#3b2a3f"/>
<circle cx="-32" cy="-10" r="4" fill="#fff"/><circle cx="26" cy="-10" r="4" fill="#fff"/>
<ellipse cx="-50" cy="16" rx="12" ry="7.5" fill="#ff6e96" opacity=".45"/><ellipse cx="50" cy="16" rx="12" ry="7.5" fill="#ff6e96" opacity=".45"/>
<ellipse cy="9" rx="4.5" ry="3.2" fill="#ff7fa6"/><path d="M-12 14 q6 8 12 0 q6 8 12 0" fill="none" stroke="#7a3f5c" stroke-width="3" stroke-linecap="round"/>
<path d="M-62 8 L-88 3 M-62 14 L-88 16 M62 8 L88 3 M62 14 L88 16" stroke="#e9a2bc" stroke-width="2" stroke-linecap="round"/></g>`;
const BG = "#ffe3ee";
const legacy = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${BG}"/>${face("translate(256 280) scale(2.3)")}</svg>`;
const fg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 432 432">${face("translate(216 236) scale(1.5)")}</svg>`;
const dens = { mdpi: [48, 108], hdpi: [72, 162], xhdpi: [96, 216], xxhdpi: [144, 324], xxxhdpi: [192, 432] };
for (const [d, [l, f]] of Object.entries(dens)) {
  const dir = `${RES}/mipmap-${d}`; mkdirSync(dir, { recursive: true });
  for (const n of readdirSync(dir)) if (n.startsWith("ic_launcher")) unlinkSync(`${dir}/${n}`);
  const circle = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${l}"><circle cx="${l / 2}" cy="${l / 2}" r="${l / 2}"/></svg>`);
  await sharp(Buffer.from(legacy)).resize(l, l).png().toFile(`${dir}/ic_launcher.png`);
  await sharp(Buffer.from(legacy)).resize(l, l).composite([{ input: circle, blend: "dest-in" }]).png().toFile(`${dir}/ic_launcher_round.png`);
  await sharp(Buffer.from(fg)).resize(f, f).png().toFile(`${dir}/ic_launcher_foreground.png`);
}
mkdirSync(`${RES}/mipmap-anydpi-v26`, { recursive: true }); mkdirSync(`${RES}/values`, { recursive: true }); mkdirSync(`${RES}/drawable`, { recursive: true });
const adaptive = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n  <background android:drawable="@color/ic_launcher_background"/>\n  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n`;
writeFileSync(`${RES}/mipmap-anydpi-v26/ic_launcher.xml`, adaptive); writeFileSync(`${RES}/mipmap-anydpi-v26/ic_launcher_round.xml`, adaptive);
writeFileSync(`${RES}/values/ic_launcher_background.xml`, `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n  <color name="ic_launcher_background">${BG}</color>\n</resources>\n`);
writeFileSync(`${RES}/drawable/ic_stat_icon.xml`, `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24"><path android:fillColor="#FFFFFFFF" android:pathData="M12,21.35l-1.45,-1.32C5.4,15.36 2,12.28 2,8.5 2,5.42 4.42,3 7.5,3c1.74,0 3.41,0.81 4.5,2.09C13.09,3.81 14.76,3 16.5,3 19.58,3 22,5.42 22,8.5c0,3.78 -3.4,6.86 -8.55,11.54L12,21.35z"/></vector>\n`);
console.log("android-setup selesai (portrait, izin, versi", run + ", ikon)");
