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
