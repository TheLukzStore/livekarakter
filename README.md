# THELUKZ HRD GALAK 3D

Prototipe game web kantor wawancara 3D menggunakan HTML, CSS, JavaScript, dan Three.js. UI dibuat untuk layar portrait Android. Three.js dimuat dari CDN, jadi koneksi internet dibutuhkan saat membuka game.

## Cara menjalankan dari HP Android

### Opsi A — paling mudah (hosting statis)
1. Ekstrak ZIP.
2. Unggah `index.html` ke layanan hosting statis yang kamu gunakan (misalnya GitHub Pages, Netlify, atau Vercel).
3. Buka URL situs di Chrome Android.
4. Gunakan orientasi portrait. Jika perlu, pilih Chrome ⋮ → **Tambahkan ke layar utama**.
5. Pastikan internet aktif karena Three.js diambil dari CDN.

### Opsi B — uji lokal lewat editor Android
1. Pasang editor kode Android yang dapat menjalankan local web server.
2. Buka folder proyek dan jalankan server statis pada folder ini.
3. Buka alamat lokal yang diberikan server, biasanya `http://127.0.0.1:PORT`.
4. Jika file dibuka langsung dengan `file://` dan modul Three.js diblokir, gunakan server lokal.

## Kontrol
- Tombol contoh komentar: mengirim komentar simulasi.
- Kolom komentar + **Kirim**: mengetes jawaban dialog.
- 🔊 Suara: mengaktifkan/menonaktifkan suara.
- ⚙️: kualitas, TTS, animasi, komposisi kamera.
- ⛶: fullscreen jika didukung browser.

## Fitur yang sudah ada dalam prototipe
- Ruang kantor 3D berbentuk blocky: lantai, dinding, plafon, panel lampu, meja, monitor, keyboard, pintu, kursi tunggu, dan tanaman sederhana.
- Karakter HRD blocky dengan jas gelap, dasi merah, ekspresi tegas, gerakan kepala/tangan, dan gerakan mulut saat TTS aktif.
- NPC pelamar dan NPC ruang tunggu dengan animasi sederhana.
- Kamera 3D dengan komposisi portrait.
- Panel komentar simulasi, input, tombol kirim, dan jawaban berbasis aturan lokal.
- Browser Text-to-Speech melalui `SpeechSynthesis` jika tersedia.
- Tombol fullscreen dan pengaturan kualitas/animasi/kamera.

## Belum terintegrasi / batasan
- **TikTok LIVE belum terhubung.** Komentar yang terlihat di sini adalah komentar simulasi lokal, bukan komentar sungguhan dari live.
- **AI generatif belum terhubung.** Dialog saat ini memakai aturan/teks contoh lokal.
- **Backend AI belum disertakan sebagai layanan siap produksi.** Untuk menghubungkan AI, buat endpoint backend sendiri yang menyimpan API key di server. Jangan pernah menaruh secret/API key di HTML atau JavaScript browser.
- Belum ada sistem akun, ekonomi game, multiplayer, atau penyimpanan komentar.
- TTS memakai suara yang disediakan perangkat/browser; ketersediaan suara Bahasa Indonesia berbeda-beda.
- Model dan lingkungan dibuat dari geometri sederhana, bukan aset karakter Roblox asli.

## Titik integrasi backend AI (rancangan)
Di dalam fungsi `respond(comment)`, ganti pemilihan jawaban lokal dengan permintaan `fetch('/api/chat', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({comment}) })`. Endpoint `/api/chat` harus berjalan di server milikmu, memvalidasi input, menerapkan rate limit, dan memanggil penyedia AI dari server. Jangan menerima API key dari browser.

## Troubleshooting
- Layar kosong: pastikan dibuka melalui HTTP/HTTPS, internet aktif, dan Chrome diperbarui.
- TTS tidak bersuara: cek volume media, izin suara, dan dukungan `speechSynthesis` pada browser.
- FPS rendah: pilih kualitas Rendah, tutup tab lain, dan hindari perangkat panas saat live.
- Fullscreen gagal: beberapa browser membatasi fullscreen; coba mode Tambahkan ke layar utama.
