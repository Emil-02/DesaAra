const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const terbuka = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!terbuka));
    navToggle.setAttribute("aria-label", terbuka ? "Buka menu navigasi" : "Tutup menu navigasi");
    nav.classList.toggle("buka", !terbuka);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Buka menu navigasi");
      nav.classList.remove("buka");
    }
  });
}

const wisataGrid = document.getElementById("wisata-grid");
const wisataEmpty = document.getElementById("wisata-empty");
const filterButtons = document.querySelectorAll(".filter-btn");

function buatKartu(wisata, indeks) {
  return `
    <article class="wisata-card" data-kategori="${wisata.kategori}">
      <div class="card-media">
        <img src="${wisata.gambar}" alt="${wisata.alt}" width="400" height="280">
        <span class="card-tag">${wisata.labelKategori}</span>
        <span class="card-nomor">${String(indeks + 1).padStart(2, "0")}</span>
        <span class="card-kredit">${wisata.kredit}</span>
      </div>
      <div class="card-body">
        <h3>${wisata.nama}</h3>
        <p class="card-ringkas">${wisata.ringkas}</p>
        <p class="card-desc">${wisata.deskripsi}</p>
        <ul class="card-aktivitas">${wisata.aktivitas.map((item) => `<li>${item}</li>`).join("")}</ul>
        <dl class="card-meta">
          <div><dt>Tiket</dt><dd>${wisata.tiket}</dd></div>
          <div><dt>Jam buka</dt><dd>${wisata.jam}</dd></div>
          <div><dt>Lokasi</dt><dd>${wisata.lokasi}</dd></div>
        </dl>
      </div>
    </article>
  `;
}

function renderWisata(filter = "semua") {
  if (!wisataGrid) return;
  const daftar = filter === "semua" ? DESTINASI : DESTINASI.filter((wisata) => wisata.kategori === filter);
  wisataGrid.innerHTML = daftar.map((wisata, indeks) => buatKartu(wisata, indeks)).join("");
  wisataEmpty.hidden = daftar.length > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const aktif = item === button;
      item.classList.toggle("aktif", aktif);
      item.setAttribute("aria-pressed", String(aktif));
    });
    renderWisata(button.dataset.filter);
  });
});

renderWisata();
