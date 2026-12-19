(function () {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const backdrop = document.querySelector(".mobile-nav-backdrop");
  const icon = toggle ? toggle.querySelector("i") : null;
  const submenuToggle = document.querySelector(".submenu-toggle");
  const productNavItem = document.querySelector(".nav-item--products");

  submenuToggle?.addEventListener("click", () => {
    const expanded = submenuToggle.getAttribute("aria-expanded") === "true";
    submenuToggle.setAttribute("aria-expanded", String(!expanded));
    submenuToggle.setAttribute("aria-label", expanded ? "Mostrar productos" : "Ocultar productos");
    productNavItem?.classList.toggle("submenu-open", !expanded);
  });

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
    const submenuLinks = document.querySelectorAll(".nav-submenu-link");
    [...navLinks, ...submenuLinks].forEach((link) => {
      link.addEventListener("click", () => {
        setMenuOpen(false);
        submenuToggle?.setAttribute("aria-expanded", "false");
        productNavItem?.classList.remove("submenu-open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }
})();
