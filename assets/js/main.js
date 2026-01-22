// assets/js/main.js
(() => {
  "use strict";

  // 1) Menu mobile
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!links.classList.contains("is-open")) return;
      const clickedInside = links.contains(e.target) || toggle.contains(e.target);
      if (!clickedInside) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2) Ano no footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
