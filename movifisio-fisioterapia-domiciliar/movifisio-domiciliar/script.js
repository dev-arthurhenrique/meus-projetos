/* =========================================================
       PERSONALIZAÇÃO PRINCIPAL
       Troque o número abaixo pelo WhatsApp da clínica:
       código do país + DDD + número, somente dígitos.
       Exemplo: 5582999999999
    ========================================================== */
    const CLINICA = {
      whatsapp: "5582996355177"
    };

    // Cria links wa.me com mensagem pré-preenchida.
    function whatsappUrl(message) {
      return `https://wa.me/${CLINICA.whatsapp}?text=${encodeURIComponent(message)}`;
    }

    document.querySelectorAll("[data-whatsapp]").forEach(link => {
      const message = link.dataset.message || "Olá! Gostaria de informações sobre os atendimentos.";
      link.href = whatsappUrl(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    // Cabeçalho com efeito de vidro ao rolar.
    const header = document.getElementById("header");
    const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 16);
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    // Menu mobile acessível: abre, fecha e recolhe após selecionar um link.
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      navLinks.classList.remove("open");
      document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      navLinks.classList.toggle("open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    // Animações de entrada com IntersectionObserver.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reduceMotion) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
      revealElements.forEach(element => revealObserver.observe(element));
    } else {
      revealElements.forEach(element => element.classList.add("visible"));
    }

    // Contadores: animam uma única vez quando a faixa entra na tela.
    const counters = document.querySelectorAll(".counter");
    function animateCounter(element) {
      const target = Number(element.dataset.target);
      const suffix = element.dataset.suffix || "";
      const duration = 1500;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = Math.floor(target * eased).toLocaleString("pt-BR") + suffix;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if ("IntersectionObserver" in window && !reduceMotion) {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.55 });
      counters.forEach(counter => counterObserver.observe(counter));
    } else {
      counters.forEach(counter => {
        counter.textContent = Number(counter.dataset.target).toLocaleString("pt-BR") + (counter.dataset.suffix || "");
      });
    }

    // FAQ: acordeão com altura animada via CSS Grid.
    document.querySelectorAll(".faq-question").forEach(button => {
      button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const willOpen = !item.classList.contains("open");

        document.querySelectorAll(".faq-item").forEach(other => {
          other.classList.remove("open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });

        if (willOpen) {
          item.classList.add("open");
          button.setAttribute("aria-expanded", "true");
        }
      });
    });

    // Pré-agendamento: valida os campos e monta a mensagem no WhatsApp.
    document.getElementById("leadForm").addEventListener("submit", event => {
      event.preventDefault();

      const region = document.getElementById("painArea").value;
      const duration = document.getElementById("painDuration").value;
      const neighborhood = document.getElementById("neighborhood").value.trim();
      const shift = document.getElementById("shift").value;

      if (!region || !duration || !neighborhood || !shift) {
        event.target.reportValidity();
        return;
      }

      const message = [
        "Olá! Gostaria de informações e de verificar a disponibilidade de fisioterapia domiciliar.",
        "",
        "*Pré-agendamento*",
        `• Região do desconforto: ${region}`,
        `• Há quanto tempo: ${duration}`,
        `• Bairro/região: ${neighborhood}`,
        `• Turno de preferência: ${shift}`,
        "",
        "Gostaria de confirmar se há atendimento disponível na minha região. Aguardo o retorno!"
      ].join("\n");

      window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    });

    // Ano automático no rodapé.
    document.getElementById("year").textContent = new Date().getFullYear();
