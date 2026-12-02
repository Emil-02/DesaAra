# Desa Wisata Ara

Website statis untuk mengenalkan wisata, budaya, kuliner, dan informasi kunjungan **Desa Ara**, Kecamatan Bonto Bahari, Kabupaten Bulukumba, Sulawesi Selatan.

**🌐 Lihat situsnya: [emil-02.github.io/DesaAra](https://emil-02.github.io/DesaAra/)**

![Tampilan beranda website Desa Wisata Ara](docs/screenshot.webp)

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
├── assets/images/        # foto objek wisata dalam format WebP
├── docs/screenshot.webp  # screenshot untuk README
├── .nojekyll             # agar GitHub Pages tidak memproses file dengan underscore
├── LICENSE               # MIT, hanya untuk kode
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

## Gambar dan kredit

Foto di `assets/images/` berasal dari Disparpora Kabupaten Bulukumba, Genpi (IG @ardylastt, @unielizeer, travelingyuk.com), dan Wikimedia Commons (Midori, Dave Bunnell, Abusalwasalmanshakila). Kredit juga ditampilkan di bawah tiap foto pada halaman.

Gua So'bolang dan Tahura Ara memakai foto ilustrasi karena foto khusus kedua lokasi tersebut belum tersedia. Jika kamu memiliki foto asli, ganti berkas WebP dengan nama yang sama dan perbarui `alt` serta `kredit` di `js/data.js`.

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

## Lisensi

Kode (HTML, CSS, dan JavaScript) berlisensi [MIT](LICENSE).

Lisensi MIT **tidak** berlaku untuk foto di `assets/images/` maupun yang tampak di `docs/screenshot.webp`. Foto-foto tersebut tetap milik pemegang hak masing-masing seperti tercantum di bagian [Gambar dan kredit](#gambar-dan-kredit). Jika kamu memakai ulang kode ini, ganti fotonya atau minta izin langsung kepada pemiliknya.
