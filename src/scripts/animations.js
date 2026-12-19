import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.15.0/+esm";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.15.0/ScrollTrigger/+esm";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const introItems = document.querySelectorAll(
    ".site-header .brand, .site-header .nav-link, .site-header .mobile-menu-toggle, .hero .eyebrow, .hero h1, .hero .hero-lead, .hero .hero-actions > *",
  );

  gsap.from(introItems, {
    y: 22,
    autoAlpha: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: "power3.out",
    delay: 0.12,
    clearProps: "all",
  });

  const revealGroups = [
    ".section-title",
    ".stats-grid > *",
    ".feature-grid > *",
    ".pricing-grid > *",
    ".clients-grid > *",
    ".tech-content",
    ".contact-card",
    ".contact-form-intro",
    ".contact-form > *",
    ".footer-inner > *",
  ];

  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      gsap.from(element, {
        y: 28,
        autoAlpha: 0,
        duration: 0.72,
        ease: "power2.out",
        clearProps: "all",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    });
  });

  gsap.from(".hero-panel, .dashboard", {
    y: 30,
    scale: 0.97,
    autoAlpha: 0,
    duration: 0.9,
    delay: 0.2,
    ease: "power3.out",
    clearProps: "all",
  });

  gsap.from(".floating-socials, .floating-whatsapp", {
    x: (index, target) => (target.classList.contains("floating-socials") ? -24 : 24),
    autoAlpha: 0,
    duration: 0.7,
    delay: 0.7,
    ease: "power2.out",
    clearProps: "all",
  });
}
