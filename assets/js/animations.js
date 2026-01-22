// assets/js/animations.js
(() => {
  "use strict";

  console.log("[ANIMATE] animations.js carregado ✅");

  // Marca JS ativo (usado no CSS: html.js [data-animate] ...)
  document.documentElement.classList.add("js");

  // Se quiser FORÇAR animação mesmo com "reduzir movimento" no sistema:
  // - deixe true enquanto testa
  // - depois coloque false para respeitar acessibilidade
  const FORCE_MOTION = true;

  if (FORCE_MOTION) {
    document.documentElement.classList.add("force-motion");
  }

  const prefersReduced =
    !FORCE_MOTION &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const els = Array.from(document.querySelectorAll("[data-animate]"));
  console.log("[ANIMATE] elementos [data-animate]:", els.length);

  if (!els.length) return;

  // Aplica delay via atributo data-animate-delay (AGORA: animationDelay)
  els.forEach((el) => {
    const d = el.getAttribute("data-animate-delay");
    if (d) el.style.animationDelay = `${parseInt(d, 10)}ms`;
  });

  // Se preferir reduzir movimento: mostra tudo direto
  if (prefersReduced) {
    els.forEach((el) => el.classList.add("is-inview"));
    console.log("[ANIMATE] reduced-motion: mostrou tudo.");
    return;
  }

  // IntersectionObserver (padrão moderno)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    els.forEach((el) => io.observe(el));
    console.log("[ANIMATE] observer ativo ✅");
    return;
  }

  // Fallback (sem IO)
  console.log("[ANIMATE] sem IntersectionObserver — usando fallback scroll");

  const check = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;

    els.forEach((el) => {
      if (el.classList.contains("is-inview")) return;

      const r = el.getBoundingClientRect();
      if (r.top <= vh * 0.88 && r.bottom >= 0) {
        el.classList.add("is-inview");
      }
    });
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          check();
        });
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "resize",
    () => requestAnimationFrame(check),
    { passive: true }
  );

  check();
  console.log("[ANIMATE] fallback scroll ativo ✅");
})();
