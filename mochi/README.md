# Mochi Pet 🐾
Game merawat pet (portrait, Android). TypeScript + Canvas 2D + Capacitor. 5 bahasa: Indonesia, English, Español, Français, Português.

## Build APK lewat GitHub Actions
1. Push folder ini ke repo GitHub (branch `main`).
2. Siapkan keystore (lewati kalau sudah punya, pakai yang lama supaya update tetap sama):
   `keytool -genkeypair -v -keystore mochi.jks -alias mochi -keyalg RSA -keysize 2048 -validity 10000`
   lalu ubah ke base64: `base64 -w0 mochi.jks`
3. Di GitHub: Settings → Secrets and variables → Actions → New repository secret:
   `KEYSTORE_BASE64` (isi base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
4. Tab Actions → "Build signed APK" → Run workflow. Hasil: artifact `mochi-pet-signed-N` berisi APK ter-sign (zipalign + apksigner v2/v3).
5. versionCode otomatis naik tiap build (nomor run).

## Soal Play Protect meminta scan
Normal untuk APK di luar Play Store (hash file tiap build beda). Cara mengurangi: matikan "Improve harmful app detection" di Play Protect, atau pasang lewat `adb install -r mochi-pet-N.apk`. Hilang total hanya lewat Play Console (Internal Testing).

## Struktur
- `src/core.ts` state, simpan data, waktu nyata, cuaca, event, achievement
- `src/art.ts` gambar pet, aksesori, latar, dekor, cuaca, event
- `src/act.ts` aksi (makan, mandi, telur, quest, kerja, bank, notifikasi, backup)
- `src/games.ts` 6 mini-game, `src/ui.ts` semua panel, `src/main.ts` loop & input
- `src/i18n.ts` + `src/legacy.ts` teks 5 bahasa, `src/data.ts` pet/item/quest/pencapaian
- `scripts/android-setup.mjs` portrait, izin notifikasi, versi, ikon (dijalankan di CI)

## Catatan
- Parameter `?h=22.5` (jam), `?w=rain|snow|cloud`, `?ev=christmas` hanya untuk uji di browser.
- Kecepatan lapar/senang: konstanta `HR`/`AR` di `src/core.ts`. Batas koin mini-game harian: `CAP` di `src/act.ts`.
- Workflow ini belum pernah dijalankan di GitHub; kalau gagal, kirim log error-nya.
