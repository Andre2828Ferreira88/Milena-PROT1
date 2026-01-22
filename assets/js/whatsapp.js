// assets/js/whatsapp.js
(() => {
  "use strict";

  // 1) Configure aqui o WhatsApp do cliente (DDD + número, sem espaços)
  const WA_PHONE = "5511999999999"; // <-- TROQUE

  // 2) Mensagem pré-preenchida
  const WA_MESSAGE =
    "Olá! Tenho uma empresa de comércio/serviços com até 20 funcionários e gostaria de entender como funciona a assessoria jurídica mensal.";

  // 3) Evento GTM
  function pushGTM(eventName) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName });
  }

  // 4) Bind nos botões/links
  document.querySelectorAll(".js-wa").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();

      const eventName = el.getAttribute("data-event") || "wa_click_assessoria";
      pushGTM(eventName);

      const url = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(WA_MESSAGE)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
})();
