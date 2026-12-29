const WHATSAPP_NUMBER = "55011940341935";

// No celular, evite sobrepor o botão fixo à chamada da primeira dobra.
if ("IntersectionObserver" in window) {
  const floating = document.querySelector(".floating-whatsapp");
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([entry]) => {
    floating.classList.toggle("hero-visible", entry.isIntersecting);
  }).observe(hero);
}

document.querySelectorAll("details").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll("details[open]").forEach((openItem) => {
      if (openItem !== item) openItem.open = false;
    });
  });
});

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "whatsapp_click",
      phone: WHATSAPP_NUMBER,
      page: "lp_dr_fernando_trabalhista"
    });
  });
});
