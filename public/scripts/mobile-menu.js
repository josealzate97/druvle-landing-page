(function () {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const backdrop = document.querySelector(".mobile-nav-backdrop");
  const icon = toggle ? toggle.querySelector("i") : null;

  const setMenuOpen = (open) => {
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    navMenu?.classList.toggle("active", open);
    backdrop?.classList.toggle("active", open);
    document.body.classList.toggle("mobile-nav-open", open);
    icon?.classList.toggle("fa-bars", !open);
    icon?.classList.toggle("fa-xmark", open);
  };

  if (toggle) {
    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    backdrop?.addEventListener("click", () => setMenuOpen(false));

    // Cerrar menú al hacer click en un link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }
})();
