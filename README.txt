# Birthday Surprise — 17 Mei 2027

Project ini berisi:
- `index.html`, `style.css`, `script.js`: website yang dipasang di GitHub Pages.
- `worker.js`: endpoint Cloudflare Worker yang mengunci konten sampai 17 Mei 2027 pukul 00.00 WIB.

## 1. Pasang Cloudflare Worker
1. Buka Cloudflare Dashboard → Workers & Pages.
2. Buat Worker baru (atau gunakan Worker baru khusus website ini).
3. Pilih Edit Code, ganti seluruh kode dengan isi `worker.js`.
4. Deploy, lalu salin URL Worker (contoh: `https://nama-worker.username.workers.dev`).

## 2. Hubungkan website
1. Buka `script.js`.
2. Ganti `PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE` dengan URL Worker kamu.
3. Upload ke repository GitHub Pages bersama `index.html` dan `style.css`.

## 3. Personalisasi ucapan
Di `worker.js`, edit:
- `recipient`: nama/panggilan penerima.
- `message`: ucapan pembuka.
- `letter`: isi surat rahasia.

Konten kejutan disimpan di Worker, bukan di file website. Sebelum waktu pembukaan, endpoint hanya mengirim status terkunci dan waktu server. Setelah 17 Mei 2027 pukul 00.00 WIB, endpoint mengirim isi kejutan.

## Catatan
- Pastikan tanggal dan zona waktu sudah benar sebelum deploy.
- Uji tampilan terkunci sekarang. Untuk menguji halaman terbuka, sementara ubah `UNLOCK_AT` di Worker ke waktu beberapa menit ke depan; setelah tes, kembalikan ke `2027-05-17T00:00:00+07:00`.
- Jangan menaruh informasi pribadi atau foto sensitif di dalam website publik.
