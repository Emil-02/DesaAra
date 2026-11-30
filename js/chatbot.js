const chatBuka = document.getElementById("chat-buka");
const chatPanel = document.getElementById("chat-panel");
const chatTutup = document.getElementById("chat-tutup");
const chatPesan = document.getElementById("chat-pesan");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatCepat = document.getElementById("chat-cepat");
const ctaChatbot = document.getElementById("cta-chatbot");

if (chatBuka && chatPanel && chatPesan && chatForm && chatInput) {
  let sudahSapa = false;
  const nomorWA = "6285242701074";

  function normalisasi(teks) {
    return teks
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cocokKata(teks, kata) {
    if (kata.length <= 3) {
      return teks.split(" ").includes(kata);
    }
    return teks.includes(kata);
  }

  function cariJawaban(pertanyaan) {
    const teks = normalisasi(pertanyaan);
    let terbaik = null;
    let skorTerbaik = 0;

    PENGETAHUAN.forEach((entri) => {
      let skor = 0;
      entri.kataKunci.forEach((kata) => {
        const k = normalisasi(kata);
        if (cocokKata(teks, k)) {
          skor += Math.max(k.length, 2);
        }
      });
      if (skor > skorTerbaik) {
        skorTerbaik = skor;
        terbaik = entri;
      }
    });

    return terbaik;
  }

  function tambahPesan(teks, peran) {
    const baris = document.createElement("div");
    baris.className = `chat-baris ${peran}`;
    const gelembung = document.createElement("div");
    gelembung.className = "chat-gelembung";
    gelembung.textContent = teks;
    baris.appendChild(gelembung);
    chatPesan.appendChild(baris);
    chatPesan.scrollTop = chatPesan.scrollHeight;
    return gelembung;
  }

  function tambahTautan(gelembung, entri) {
    if (entri.tautan) {
      const tautan = document.createElement("a");
      tautan.className = "chat-tautan";
      tautan.href = entri.tautan;
      tautan.textContent = entri.teksTautan || "Pelajari lebih lanjut";
      if (entri.tautan.startsWith("#")) {
        tautan.addEventListener("click", tutupChat);
      } else {
        tautan.target = "_blank";
        tautan.rel = "noopener";
      }
      gelembung.appendChild(tautan);
    }

    if (entri.tombolWA) {
      const wa = document.createElement("a");
      wa.className = "chat-tautan chat-tautan-wa";
      wa.href = `https://wa.me/${nomorWA}`;
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.textContent = "Tanya via WhatsApp";
      gelembung.appendChild(wa);
    }
  }

  function tampilkanMengetik() {
    const baris = document.createElement("div");
    baris.className = "chat-baris bot";
    const gelembung = document.createElement("div");
    gelembung.className = "chat-gelembung chat-mengetik";
    for (let i = 0; i < 3; i += 1) {
      gelembung.appendChild(document.createElement("span"));
    }
    baris.appendChild(gelembung);
    chatPesan.appendChild(baris);
    chatPesan.scrollTop = chatPesan.scrollHeight;
    return baris;
  }

  function kirim(pertanyaan) {
    const teks = pertanyaan.trim();
    if (!teks) return;

    tambahPesan(teks, "user");
    chatInput.value = "";
    const mengetik = tampilkanMengetik();

    window.setTimeout(() => {
      mengetik.remove();
      const entri = cariJawaban(teks);

      if (entri) {
        const gelembung = tambahPesan(entri.jawaban, "bot");
        tambahTautan(gelembung, entri);
      } else {
        const gelembung = tambahPesan(
          "Maaf, saya belum punya informasi soal itu. Saya hanya bisa menjawab pertanyaan seputar Desa Ara dan wisatanya. Untuk hal lain, hubungi Pokdarwis ARA BERSINAR.",
          "bot"
        );
        tambahTautan(gelembung, {
          tautan: `https://wa.me/${nomorWA}`,
          teksTautan: "Tanya via WhatsApp"
        });
      }
    }, 450);
  }

  function bukaChat() {
    chatPanel.hidden = false;
    chatBuka.setAttribute("aria-expanded", "true");
    chatBuka.setAttribute("aria-label", "Tutup chatbot Desa Ara");
    if (!sudahSapa) {
      tambahPesan("Halo! Saya asisten Desa Ara. Tanya saya soal wisata, tiket, budaya, kuliner, rute, atau kontak ya.", "bot");
      sudahSapa = true;
    }
    chatInput.focus();
  }

  function tutupChat() {
    chatPanel.hidden = true;
    chatBuka.setAttribute("aria-expanded", "false");
    chatBuka.setAttribute("aria-label", "Buka chatbot Desa Ara");
    chatBuka.focus();
  }

  chatBuka.addEventListener("click", () => {
    if (chatPanel.hidden) bukaChat();
    else tutupChat();
  });

  if (chatTutup) chatTutup.addEventListener("click", tutupChat);
  if (ctaChatbot) ctaChatbot.addEventListener("click", bukaChat);

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    kirim(chatInput.value);
  });

  if (chatCepat) {
    chatCepat.querySelectorAll("button").forEach((tombol) => {
      tombol.addEventListener("click", () => kirim(tombol.dataset.pertanyaan));
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !chatPanel.hidden) {
      tutupChat();
    }
  });
}
