# Desa Wisata Ara

Website statis untuk mengenalkan wisata, budaya, kuliner, dan informasi kunjungan **Desa Ara**, Kecamatan Bonto Bahari, Kabupaten Bulukumba, Sulawesi Selatan.

## Fitur

- Halaman utama responsif: hero, profil desa, objek wisata, budaya, kuliner, akses, dan kontak.
- Filter objek wisata: semua, pantai & laut, gua, dan hutan.
- Chatbot FAQ berbasis kata kunci dengan balasan otomatis dan tombol lanjut ke WhatsApp.
- Link cepat ke WhatsApp dan email Pokdarwis ARA BERSINAR.
- Tidak memerlukan framework, build tool, atau API key.

## Struktur proyek

```
DesaAra/
├── index.html            # seluruh konten halaman
├── css/style.css         # tema, layout, dan media query
├── js/data.js            # data wisata, FAQ, alias, dan knowledge base chatbot
├── js/main.js            # render kartu, filter, dan menu navigasi
├── js/chatbot.js         # widget chat dan pencocokan kata kunci
├── assets/images/        # placeholder SVG objek wisata
├── .nojekyll             # agar GitHub Pages tidak memproses file dengan underscore
└── README.md
```

## Menjalankan secara lokal

```bash
cd DesaAra
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Deploy

Website di-deploy menggunakan GitHub Pages dari branch `main`. Setiap push ke `main` akan memperbarui situs yang tayang.

## Mengganti gambar

Semua gambar di `assets/images/` adalah placeholder SVG. Ganti file dengan foto asli Desa Ara dengan nama berkas yang sama, lalu perbarui nilai `gambar` dan `alt` di `js/data.js` jika nama berkas berubah.

## Mengubah jawaban chatbot

Jawaban diatur di `js/data.js`:

- `DESTINASI` — data objek wisata yang juga dipakai kartu di halaman.
- `FAQ` — pertanyaan umum beserta `kataKunci`, `jawaban`, `tautan`, dan opsi `tombolWA`.
- `ALIAS` — kata kunci tambahan untuk tiap objek wisata.
- `PENGETAHUAN` — gabungan FAQ dan data wisata yang dipakai chatbot.

Untuk menambah jawaban, tambahkan entri baru ke array `FAQ` dengan kata kunci yang relevan.

## Informasi kontak

Pokdarwis ARA BERSINAR — Jusniati  
WhatsApp: 0852-4270-1074  
Email: robbyamrullah.amir01@gmail.com

Harga tiket dan jam buka perlu dikonfirmasi langsung ke pihak desa sebelum kunjungan.
