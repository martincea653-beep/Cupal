/**
 * CUPAL · EFECTOS VISUALES (GSAP + ScrollTrigger)
 * ===============================================
 * Solo presentación: no cambia textos, enlaces ni datos.
 * Efectos inspirados en React Bits, hechos en JavaScript normal
 * porque el sitio no usa React:
 *  - Blur Text: títulos que aparecen palabra por palabra
 *  - Spotlight Card: luz que sigue al cursor en las tarjetas
 *  - Magnet: botones que se acercan al cursor
 *  - Tilted Card: imágenes que se inclinan con el mouse
 *  - Parallax y revelado de imágenes al hacer scroll
 * Se carga después de main.js, cuando el idioma ya está aplicado.
 */

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initSpotlight();

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);
  initHeroIntro();
  initHeroParallax();
  initTitleReveals();
  initImageReveals();

  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    initMagnet();
    initTilt();
  }

  // Las imágenes cambian la altura de la página al cargar
  window.addEventListener("load", () => ScrollTrigger.refresh());
});

/* Envuelve cada palabra en <span class="fx-word">. Conserva los espacios exactos,
   así el texto de la página queda igual. Si i18n cambia el idioma, reemplaza el
   contenido por texto plano y el título simplemente queda visible. */
function splitWords(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.append(part);
      } else {
        const span = document.createElement("span");
        span.className = "fx-word";
        span.textContent = part;
        frag.append(span);
      }
    });
    node.replaceWith(frag);
  });
  return el.querySelectorAll(".fx-word");
}

/* Barra de progreso de lectura (body::before en styles.css) */
function initScrollProgress() {
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.body.style.setProperty("--scroll-progress", max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

/* Spotlight: delegado en document porque las tarjetas se regeneran al cambiar de idioma */
function initSpotlight() {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".menu-card, .tourism-card, .info-box-card, .pillar-item");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* Entrada de la portada */
function initHeroIntro() {
  if (!document.querySelector(".hero-section")) return; // solo en la página de inicio
  const title = document.querySelector(".hero-title > span");
  const words = title ? splitWords(title) : [];

  gsap.timeline({ defaults: { ease: "expo.out" } })
    .fromTo(".hero-section", { "--hero-scale": 1.3 }, { "--hero-scale": 1.08, duration: 2.4, ease: "power3.out" }, 0)
    .from(".hero-logo-badge", { scale: 0.4, rotate: -90, opacity: 0, duration: 1.4 }, 0.2)
    .from(".hero-location-pill", { y: 20, opacity: 0, duration: 1 }, 0.45)
    .from(words, { y: 60, opacity: 0, filter: "blur(14px)", duration: 1.4, stagger: 0.08 }, 0.55)
    .from(".hero-subtitle", { y: 24, opacity: 0, duration: 1.2 }, 0.95)
    .from(".hero-buttons .btn", { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, 1.1)
    .from(".hero-highlight-item", { y: 20, opacity: 0, duration: 0.9, stagger: 0.06 }, 1.3);
}

/* La foto de portada se desplaza más lento y el contenido se aleja al bajar */
function initHeroParallax() {
  const hero = document.querySelector(".hero-section");
  if (!hero) return;
  gsap.fromTo(hero, { "--hero-shift": "0vh" }, {
    "--hero-shift": "18vh",
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
  });
  gsap.to(".hero-section > .container", {
    y: -80,
    opacity: 0.15,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
  });
}

/* Blur Text en los títulos de sección */
function initTitleReveals() {
  document.querySelectorAll(".section-title, .social-banner-text h3").forEach(title => {
    const words = splitWords(title);
    gsap.from(words, {
      y: 40,
      opacity: 0,
      filter: "blur(10px)",
      duration: 1.1,
      stagger: 0.06,
      ease: "expo.out",
      scrollTrigger: { trigger: title, start: "top 88%", once: true }
    });
  });
}

/* Imágenes grandes: se descubren con un recorte y luego tienen parallax suave */
function initImageReveals() {
  document.querySelectorAll(".welcome-img-main, .about-visual-img, .location-map-wrap").forEach(img => {
    gsap.fromTo(img,
      { clipPath: "inset(12% 8% 12% 8%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: img, start: "top 85%", once: true },
        onComplete: () => gsap.set(img, { clearProps: "clipPath" })
      }
    );
  });

  document.querySelectorAll(".welcome-img-main, .about-visual-img").forEach(img => {
    gsap.fromTo(img, { y: 40 }, {
      y: -40,
      ease: "none",
      scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true }
    });
  });
}

/* Magnet: el botón se acerca un poco al cursor */
function initMagnet() {
  const selector = ".hero-buttons .btn, .menu-bottom-cta .btn, .navbar-actions .btn, .social-pill-btn, .floating-whatsapp-btn, .tourism-notice .btn";
  document.querySelectorAll(selector).forEach(btn => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
    });
    btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });
}

/* Tilted Card: inclinación 3D de las imágenes principales */
function initTilt() {
  document.querySelectorAll(".welcome-image-stack, .about-visual").forEach(box => {
    const rx = gsap.quickTo(box, "rotationX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(box, "rotationY", { duration: 0.8, ease: "power3.out" });
    // La perspectiva se pone al primer contacto para no pisar la animación .reveal
    box.addEventListener("pointerenter", () => gsap.set(box, { transformPerspective: 1000 }), { once: true });
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 10);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
    });
    box.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });
}
