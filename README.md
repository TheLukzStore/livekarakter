# THELUKZ HRD GALAK 3D — tes AI gratis

Paket ini membuat game dapat mengirim komentar ke backend Cloudflare Worker, lalu backend memanggil Gemini API. Fallback lokal tetap aktif jika URL belum dipasang atau AI gagal.

## Yang diperlukan
- HP Android + Chrome
- Akun Cloudflare
- Akun Google untuk Google AI Studio
- Internet
- Paket free tier yang tersedia untuk akun/model kamu. Kuota dan ketersediaan dapat berubah.

## A. Dapatkan Gemini API key
1. Buka https://aistudio.google.com/apikey
2. Login, buat API key.
3. Jangan kirim API key ke orang lain dan jangan tempelkan ke `index.html`.
4. Simpan sementara di tempat aman untuk dimasukkan sebagai secret Worker.

## B. Buat backend gratis di Cloudflare
1. Buka https://dash.cloudflare.com/ dan login/daftar.
2. Cari **Workers & Pages**.
3. Pilih **Create** → **Worker** (nama menu dapat berubah), lalu deploy worker kosong.
4. Buka Worker → **Edit code**.
5. Ganti seluruh kode contoh dengan isi `worker.js` dalam ZIP ini, lalu **Deploy**.
6. Buka **Settings** → **Variables and Secrets** (nama menu dapat sedikit berbeda).
7. Tambahkan secret bernama `GEMINI_API_KEY`, isi dengan key dari AI Studio. Simpan lalu deploy/restart jika diminta.
8. Salin URL Worker, bentuknya kira-kira `https://nama-worker.nama-akun.workers.dev`. Gunakan URL milikmu sendiri.

## C. Hubungkan game ke Worker
1. Buka `index.html` di editor kode Android.
2. Cari teks `PASTE_CLOUDFLARE_WORKER_URL_HERE`.
3. Ganti hanya teks itu dengan URL Worker milikmu, misalnya `https://nama-worker.nama-akun.workers.dev`.
4. Simpan file.
5. Unggah `index.html` ke hosting statis seperti Cloudflare Pages atau Netlify. Untuk uji sederhana, kamu juga dapat menjalankannya lewat local web server Android yang menyajikan file via HTTP.
6. Buka situs di Chrome. Coba komentar "Saya belum punya pengalaman kerja." Jika backend benar, status akan berubah menjadi "AI aktif • respons dari backend".

## D. Tes backend sebelum hosting game
Buka URL Worker langsung di Chrome. Jika muncul pesan bahwa metode harus POST, Worker merespons dan itu normal. Untuk tes POST, gunakan fitur API tester yang mengirim:
- URL: URL Worker kamu
- Method: POST
- Header: `Content-Type: application/json`
- Body: `{"comment":"Saya datang terlambat, Pak HRD."}`

Respons sukses berbentuk `{"reply":"..."}`.

## Keamanan penting sebelum dipublikasikan
- Kode Worker di paket ini menggunakan `Access-Control-Allow-Origin: *` agar gampang dites. Untuk penggunaan publik, batasi origin ke URL situsmu.
- Tambahkan rate limiting agar orang tidak menghabiskan kuota API.
- Jangan pernah memasukkan API key ke `index.html` atau mengirimkannya ke browser.
- Jangan anggap free tier tanpa batas. Periksa kuota dan syarat provider di akunmu.
- AI hanya aktif jika akun, key, kuota, jaringan, dan model tersedia.

## Troubleshooting
- `AI aktif` tidak muncul: cek URL Worker dalam `index.html`, deploy Worker lagi, dan periksa apakah secret bernama persis `GEMINI_API_KEY`.
- `502`: periksa status/error di Worker logs; mungkin key, kuota, model, atau jaringan.
- Game tidak terbuka dari file manager: jalankan melalui HTTPS hosting atau server lokal, karena browser dapat membatasi JavaScript module dari `file://`.
- Tidak ada suara: periksa volume media dan dukungan SpeechSynthesis di Chrome.
- Paket ini belum membaca komentar TikTok LIVE. Ini hanya menghubungkan input simulasi ke AI.

## File
- `index.html` — game Three.js + UI + pemanggilan backend AI
- `worker.js` — backend proxy yang menjaga API key di server
- `README.md` — panduan lengkap
