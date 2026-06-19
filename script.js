// ============================================
// VOIDRUNNER — Téléchargement
// ============================================

// 👉 Remplacez ce lien par votre vraie URL de téléchargement
// (lien direct vers le .exe / .zip, ou lien vers Itch.io / Steam / votre serveur)
const DOWNLOAD_URL = "https://example.com/voidrunner-setup.exe";

document.addEventListener("DOMContentLoaded", () => {
  const downloadBtn = document.getElementById("download-btn");

  if (downloadBtn) {
    downloadBtn.setAttribute("href", DOWNLOAD_URL);

    downloadBtn.addEventListener("click", (e) => {
      // Si le lien n'a pas encore été configuré, on prévient au lieu de rediriger vers "#"
      if (DOWNLOAD_URL.includes("example.com")) {
        e.preventDefault();
        alert(
          "Lien de téléchargement non configuré.\n\n" +
            "Ouvrez script.js et remplacez la variable DOWNLOAD_URL par votre vrai lien."
        );
      }
    });
  }

  // Header : légère opacité/ombre supplémentaire au scroll
  const topbar = document.querySelector(".topbar");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    if (current > 12) {
      topbar.style.boxShadow = "0 8px 24px rgba(0,0,0,0.35)";
    } else {
      topbar.style.boxShadow = "none";
    }
    lastScroll = current;
  });

  // Reveal au scroll pour les sections (respecte prefers-reduced-motion)
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".about-card, .gshot, .specs-col, .download-panel"
    );

    revealTargets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
});
