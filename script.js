// === SEMUA AKAN JALAN SETELAH HALAMAN SIAP ===
document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     1️⃣ FADE-IN EFEK UTAMA
  ======================================================= */
  const main = document.querySelector("main");
  if (main) {
    main.style.opacity = "0";
    main.style.transition = "opacity 1.2s ease-out";
    setTimeout(() => {
      main.style.opacity = "1";
    }, 200);
  }

  /* =======================================================
     2️⃣ GLOW EFEK UNTUK H2 & H3
  ======================================================= */
  const headings = document.querySelectorAll("main h2, main h3");
  headings.forEach(h => {
    h.innerHTML = h.textContent
      .split("")
      .map(ch => `<span>${ch}</span>`)
      .join("");
  });

  const spans = document.querySelectorAll("main span");
  spans.forEach(span => {
    span.style.transition = "color 0.5s, text-shadow 0.5s";
    span.addEventListener("mouseover", () => {
      span.style.color = "#fff";
      span.style.textShadow = "0 0 10px #00e5ff";
    });
    span.addEventListener("mouseout", () => {
      span.style.color = "#00e5ff";
      span.style.textShadow = "none";
    });
  });

  /* =======================================================
     3️⃣ FADE-IN FOTO PROFIL (JIKA ADA)
  ======================================================= */
  const fotoProfil = document.querySelector(".foto-profil");
  if (fotoProfil) {
    fotoProfil.style.opacity = "0";
    fotoProfil.style.transition = "opacity 1.5s ease-in-out";
    setTimeout(() => {
      fotoProfil.style.opacity = "1";
    }, 300);
  }

  /* =======================================================
     4️⃣ HIGHLIGHT MENU BERDASARKAN HALAMAN
  ======================================================= */
  const navLinks = document.querySelectorAll("nav a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  /* =======================================================
     5️⃣ MENU TOGGLE UNTUK MOBILE
  ======================================================= */
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });
  }

  /* =======================================================
     6️⃣ AUTO TUTUP MENU SAAT LINK DIKLIK (HP MODE)
  ======================================================= */
  const navItems = document.querySelectorAll("nav ul li a");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navMenu.classList.remove("show"); // otomatis tutup setelah pilih menu
    });
  });

});
