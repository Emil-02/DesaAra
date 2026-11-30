const DESTINASI = [
  {
    id: "tebing-apparalang",
    nama: "Tebing Apparalang",
    kategori: "pantai",
    labelKategori: "Pantai & Laut",
    ringkas: "Terjun dari tebing cadas langsung ke birunya Teluk Bone.",
    deskripsi: "Deretan batu cadas kokoh di sisi timur desa yang dihempas gelombang. Di bawah tebing, air laut yang jernih dengan terumbu karang masih lestari menjadi daya tarik utama.",
    aktivitas: ["Terjun tebing", "Snorkeling", "Berenang"],
    tiket: "Rp5.000",
    jam: "Perlu dikonfirmasi",
    lokasi: "Sisi timur Desa Ara",
    gambar: "assets/images/tebing-apparalang.webp",
    alt: "Wisatawan melompat dari tebing kapur Apparalang ke laut biru",
    kredit: "Foto: Genpi / travelingyuk.com"
  },
  {
    id: "pantai-mandala-ria",
    nama: "Pantai Mandala Ria",
    kategori: "pantai",
    labelKategori: "Pantai & Laut",
    ringkas: "Pantai tempat para panrita lopi merakit perahu Pinisi.",
    deskripsi: "Sentra pembuatan perahu Pinisi di Desa Ara. Selain menikmati gradasi air laut, pengunjung bisa menyaksikan langsung keahlian pembuatan kapal yang diwariskan turun-temurun.",
    aktivitas: ["Berenang", "Lihat pembuatan Pinisi", "Foto"],
    tiket: "Rp5.000",
    jam: "Perlu dikonfirmasi",
    lokasi: "Pusat sentra Pinisi Desa Ara",
    gambar: "assets/images/pantai-mandala-ria.webp",
    alt: "Ayunan kayu menghadap pasir putih dan laut di Pantai Mandala Ria",
    kredit: "Foto: Disparpora Kab. Bulukumba"
  },
  {
    id: "pantai-apparalang",
    nama: "Pantai Apparalang",
    kategori: "pantai",
    labelKategori: "Pantai & Laut",
    ringkas: "Terumbu karang dan biota laut yang masih sangat lestari.",
    deskripsi: "Hamparan pantai dengan terumbu karang yang terjaga baik. Kawasan ini juga berpotensi sebagai pusat pendidikan lingkungan hidup karena hutan di sekitarnya masih utuh.",
    aktivitas: ["Snorkeling", "Jelajah pantai", "Edukasi lingkungan"],
    tiket: "Rp5.000",
    jam: "Perlu dikonfirmasi",
    lokasi: "Kawasan Tebing Apparalang",
    gambar: "assets/images/pantai-apparalang.webp",
    alt: "Perenang mengapung di air jernih di bawah tebing Apparalang",
    kredit: "Foto: Genpi / IG @unielizeer"
  },
  {
    id: "gua-passohara",
    nama: "Gua Passohara",
    kategori: "gua",
    labelKategori: "Gua",
    ringkas: "Gua sepanjang ±100 meter dengan danau di dalamnya.",
    deskripsi: "Panjang gua tidak kurang dari seratus meter. Jalurnya terbilang menantang karena cukup terjal untuk mencapai rongga gua dan masuk ke aliran danau di dalamnya.",
    aktivitas: ["Trekking", "Jelajah gua", "Foto"],
    tiket: "Rp5.000",
    jam: "Perlu dikonfirmasi",
    lokasi: "Kawasan perbukitan kapur Desa Ara",
    gambar: "assets/images/gua-passohara.webp",
    alt: "Kolam air jernih berwarna toska di dalam Gua Passohara",
    kredit: "Foto: Disparpora Kab. Bulukumba"
  },
  {
    id: "gua-sobolang",
    nama: "Gua So'bolang",
    kategori: "gua",
    labelKategori: "Gua",
    ringkas: "Gua lain di Ara dengan formasi batu dan cerita lokal.",
    deskripsi: "Salah satu destinasi gua di Desa Ara yang menyimpan formasi batu kapur dan cerita masyarakat setempat. Aksesnya sebaiknya didampingi warga lokal yang mengetahui medannya.",
    aktivitas: ["Trekking", "Jelajah gua"],
    tiket: "Perlu dikonfirmasi",
    jam: "Perlu dikonfirmasi",
    lokasi: "Kawasan perbukitan kapur Desa Ara",
    gambar: "assets/images/gua-sobolang.webp",
    alt: "Formasi stalaktit dan stalagmit di dalam gua",
    kredit: "Foto ilustrasi: Dave Bunnell / Wikimedia Commons"
  },
  {
    id: "tahura",
    nama: "Tahura Ara",
    kategori: "hutan",
    labelKategori: "Hutan",
    ringkas: "Hutan adat yang dijaga turun-temurun tanpa aturan tertulis.",
    deskripsi: "Taman Hutan Raya di wilayah Ara. Hamparan pepohonan dan hutan adat ini dipelihara secara turun-temurun oleh masyarakat, berdampingan dengan tebing kapur di sisi timur desa.",
    aktivitas: ["Jalan santai", "Edukasi alam", "Foto"],
    tiket: "Perlu dikonfirmasi",
    jam: "Perlu dikonfirmasi",
    lokasi: "Kawasan hutan adat Desa Ara",
    gambar: "assets/images/tahura.webp",
    alt: "Rindangnya kanopi hutan tropis di kawasan hutan lindung",
    kredit: "Foto ilustrasi: Abusalwasalmanshakila / Wikimedia Commons"
  }
];

const FAQ = [
  {
    kataKunci: ["halo", "hai", "hi", "hey", "selamat pagi", "selamat siang", "selamat sore", "selamat malam", "assalamu alaikum"],
    jawaban: "Halo! Saya asisten Desa Ara. Saya bisa bantu soal objek wisata, tiket, budaya, kuliner, rute, dan kontak. Ada yang ingin ditanyakan?"
  },
  {
    kataKunci: ["terima kasih", "terimakasih", "makasih", "thanks"],
    jawaban: "Sama-sama! Senang bisa membantu. Kalau ada pertanyaan lain soal Desa Ara, langsung saja tanya ya."
  },
  {
    kataKunci: ["wisata apa saja", "apa saja", "objek wisata", "daftar wisata", "tempat wisata", "destinasi", "atraksi", "attraction", "places"],
    jawaban: "Ada 6 objek wisata utama di Desa Ara: Tebing Apparalang, Pantai Mandala Ria, Pantai Apparalang, Gua Passohara, Gua So'bolang, dan Tahura Ara. Kamu juga bisa filter berdasarkan kategori di halaman wisata.",
    tautan: "#wisata",
    teksTautan: "Lihat daftar wisata"
  },
  {
    kataKunci: ["tiket", "harga", "biaya", "tarif", "bayar", "berapa", "ticket", "price"],
    jawaban: "Tiket sejumlah atraksi mulai Rp5.000, antara lain Tebing Apparalang, Pantai Mandala Ria, Pantai Apparalang, dan Gua Passohara. Untuk Gua So'bolang dan Tahura Ara, harganya perlu dikonfirmasi langsung ke desa.",
    tautan: "#wisata",
    teksTautan: "Cek detail tiket"
  },
  {
    kataKunci: ["lokasi", "alamat", "di mana", "dimana", "letak", "koordinat", "where"],
    jawaban: "Desa Ara berada di Kecamatan Bonto Bahari, Kabupaten Bulukumba, Sulawesi Selatan. Titiknya sekitar 5°32′5″S 120°25′18″E, menghadap langsung Teluk Bone.",
    tautan: "#profil",
    teksTautan: "Lihat profil desa"
  },
  {
    kataKunci: ["rute", "akses", "cara ke", "bagaimana ke", "makassar", "dari bulukumba", "transportasi", "pergi ke", "datang ke", "how to"],
    jawaban: "Dari Makassar, Ara bisa ditempuh lewat jalur pantai selatan sekitar 190 km atau 5–6 jam. Dari pusat Kabupaten Bulukumba, jaraknya sekitar 40 km dengan akses jalan yang tergolong baik.",
    tautan: "#kontak",
    teksTautan: "Lihat panduan akses"
  },
  {
    kataKunci: ["pinisi", "butta panrita lopi", "panrita lopi", "unesco", "perahu", "warisan budaya", "keahlian membuat"],
    jawaban: "Ara dikenal sebagai Butta Panrita Lopi, tanah para ahli pembuat perahu Pinisi. Keahlian ini diwariskan turun-temurun dan diakui UNESCO sebagai Warisan Budaya Takbenda Dunia pada 7 Desember 2017.",
    tautan: "#budaya",
    teksTautan: "Baca budaya Ara"
  },
  {
    kataKunci: ["tari", "salonreng", "pakarena", "tarian", "ukir", "anjong", "teba", "gong", "gendang", "gandrang", "kelong", "doangang", "budaya apa saja", "kesenian", "dance"],
    jawaban: "Ragam budaya Ara meliputi Tari Salonreng Ara, Tari Pakarena, seni ukir Anjong dan Teba, Assiusiri, kesenian gong dan gendang (tunrung gandrang), Kelong, Doangang, dan Pattoengang.",
    tautan: "#budaya",
    teksTautan: "Lihat ragam budaya"
  },
  {
    kataKunci: ["dumpi", "kuliner", "makanan", "makan", "camilan", "food", "snack"],
    jawaban: "Kuliner khas Ara antara lain Dumpi, kue merah dari beras ketan dan gula merah, serta ikan segar hasil Teluk Bone. Dumpi bisa dibeli mulai Rp20.000.",
    tautan: "#budaya",
    teksTautan: "Lihat kuliner Ara"
  },
  {
    kataKunci: ["suvenir", "oleh oleh", "oleh-oleh", "miniatur", "beli", "souvenir", "buah tangan"],
    jawaban: "Buah tangan yang terkenal di Ara adalah miniatur perahu Pinisi buatan warga, mulai sekitar Rp50.000. Cocok untuk koleksi atau oleh-oleh.",
    tautan: "#budaya",
    teksTautan: "Lihat buah tangan"
  },
  {
    kataKunci: ["kontak", "telepon", "no hp", "nomor", "whatsapp", "wa", "email", "hubungi", "reservasi", "contact"],
    jawaban: "Hubungi Pokdarwis ARA BERSINAR lewat Jusniati di 0852-4270-1074 atau email robbyamrullah.amir01@gmail.com.",
    tautan: "#kontak",
    teksTautan: "Lihat semua kontak",
    tombolWA: true
  },
  {
    kataKunci: ["jam buka", "jam buka?", "operasional", "kapan buka", "jam berapa", "open"],
    jawaban: "Jam buka belum dipublikasikan secara resmi. Sebaiknya konfirmasi dulu ke Pokdarwis desa sebelum berangkat supaya kunjunganmu lancar.",
    tautan: "#kontak",
    teksTautan: "Konfirmasi ke desa",
    tombolWA: true
  },
  {
    kataKunci: ["sejarah", "lembanna", "1992", "dimekarkan", "konjo", "bahasa", "suku", "history", "tanah bale", "bonto bahari"],
    jawaban: "Ara dan Lembanna dulu satu wilayah, lalu dimekarkan tahun 1992. Kecamatan Bonto Bahari awalnya bernama Tanah Bale dan diubah namanya pada 1967. Warga Ara umumnya bersuku Makassar-Konjo dan memakai bahasa Makassar dialek Konjo.",
    tautan: "#profil",
    teksTautan: "Baca sejarah desa"
  },
  {
    kataKunci: ["aktivitas", "snorkeling", "berenang", "renang", "terjun", "trekking", "jelajah", "things to do"],
    jawaban: "Di Ara kamu bisa terjun dari Tebing Apparalang, snorkeling di Pantai Apparalang, berenang di Mandala Ria, trekking ke Gua Passohara, atau jalan santai di Tahura. Untuk gua dan tebing, sebaiknya didampingi warga lokal.",
    tautan: "#wisata",
    teksTautan: "Lihat aktivitas"
  }
];

const ALIAS = {
  "tebing-apparalang": ["tebing", "apparalang", "terjun tebing", "cliff", "nyebur"],
  "pantai-mandala-ria": ["mandala", "mandala ria", "pembuatan perahu", "galangan", "tempat pinisi"],
  "pantai-apparalang": ["terumbu", "karang", "biota laut", "snorkeling"],
  "gua-passohara": ["passohara", "gua danau", "cave"],
  "gua-sobolang": ["sobolang", "so'bolang"],
  "tahura": ["tahura", "hutan", "hutan raya", "forest"]
};

const PENGETAHUAN = [
  ...FAQ,
  ...DESTINASI.map((wisata) => ({
    kataKunci: [wisata.nama.toLowerCase(), ...(ALIAS[wisata.id] || [])],
    jawaban: `${wisata.nama} — ${wisata.ringkas} ${wisata.deskripsi} Tiket: ${wisata.tiket}. Jam buka: ${wisata.jam}. Aktivitas: ${wisata.aktivitas.join(", ")}.`,
    tautan: "#wisata",
    teksTautan: "Lihat detail wisata"
  }))
];
