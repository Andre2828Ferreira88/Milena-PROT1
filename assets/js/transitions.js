// assets/js/transitions.js
(() => {
  "use strict";

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================
  // 1) Smooth scroll + offset do header (âncoras)
  // =========================
  const header = document.querySelector(".topbar");
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);

  function smoothScrollTo(target) {
    const y = target.getBoundingClientRect().top + window.scrollY - headerH() - 10;
    window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const el = id && id.length > 1 ? document.querySelector(id) : null;
      if (!el) return;

      e.preventDefault();
      smoothScrollTo(el);
      history.pushState(null, "", id);
    });
  });

  // =========================
  // 2) Scrollspy: destaca link do menu conforme seção visível
  // =========================
  const navLinks = Array.from(
    document.querySelectorAll('.nav__links a[href^="#"]')
  );

  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach((a) => {
      const active = a.getAttribute("href") === `#${id}`;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function scrollSpy() {
    const y = window.scrollY + headerH() + 20;

    let current = null;
    for (const sec of sections) {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (y >= top && y < bottom) {
        current = sec;
        break;
      }
    }

    if (current && current.id) setActiveLink(current.id);
  }

  window.addEventListener(
    "scroll",
    () => requestAnimationFrame(scrollSpy),
    { passive: true }
  );
  window.addEventListener(
    "resize",
    () => requestAnimationFrame(scrollSpy),
    { passive: true }
  );
  scrollSpy();

  // =========================
  // 3) FAQ: anima abertura/fechamento (max-height)
  // =========================
  const details = Array.from(document.querySelectorAll(".faq details"));

  if (details.length) {
    details.forEach((d) => {
      const content = d.querySelector(".faq__content");
      if (!content) return;

      // estado inicial
      content.style.overflow = "hidden";
      content.style.maxHeight = d.open ? content.scrollHeight + "px" : "0px";
      content.style.transition = prefersReduced ? "none" : "max-height 300ms ease";

      d.addEventListener("toggle", () => {
        if (!content) return;

        if (d.open) {
          // abre
          content.style.maxHeight = content.scrollHeight + "px";
        } else {
          // fecha
          content.style.maxHeight = "0px";
        }
      });
    });

    // Recalcula altura ao resize para evitar corte
    window.addEventListener(
      "resize",
      () => {
        details.forEach((d) => {
          if (!d.open) return;
          const content = d.querySelector(".faq__content");
          if (!content) return;
          content.style.maxHeight = content.scrollHeight + "px";
        });
      },
      { passive: true }
    );
  }
})();
