/**
 * CUPAL RESTOBAR & CAFETERÍA - SCRIPT PRINCIPAL
 * =============================================
 * Lógica interactiva para la web de CUPAL:
 * - Sincronización con config.js
 * - Renderizado interactivo y filtrado de la carta digital
 * - Buscador en tiempo real de productos
 * - Galería fotográfica con Lightbox completo
 * - Turismo y servicios locales (datos en turismo-data.js)
 * - Generador de reservas y consultas vía WhatsApp (confirmación manual)
 * - Navegación móvil accesible y navbar sticky
 * - Animaciones sutiles de scroll reveal
 */

/** Scroll suave con Lenis, sincronizado con GSAP ScrollTrigger */
function initSmoothScroll() {
  if (typeof Lenis === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lenis = new Lenis({ anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  // Respetar el bloqueo de scroll del menú móvil y del lightbox (clase no-scroll en body)
  new MutationObserver(() => {
    document.body.classList.contains("no-scroll") ? lenis.stop() : lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
}

document.addEventListener("DOMContentLoaded", () => {
  initBusinessConfig();
  initNavigation();
  initMenu();
  initGallery();
  initTourism(); // IMPORTANTE: debe ir antes de initScrollAnimations()
  initReservationForm();
  initScrollAnimations();
  initDateConstraints();
  initSmoothScroll();
  initPetCarousel();

  // Re-renderizar contenido dinámico cuando cambie el idioma (se registra antes de initI18n
  // para que también se aplique el idioma guardado al cargar la página)
  window.addEventListener("cupal:idioma-cambiado", () => {
    initBusinessConfig(); // enlace de WhatsApp con el texto en el idioma activo
    initMenu();
    initTourism();
    const feedback = document.getElementById("reservation-feedback");
    if (feedback) feedback.style.display = "none"; // el aviso quedaría en el idioma anterior
  });

  // Inicializar multidioma
  if (typeof initI18n === "function") {
    initI18n();
  }
});

// Traducción con texto de respaldo si i18n.js no está cargado o la clave no existe
function t(clave, respaldo) {
  return (typeof traducir === "function" && typeof claveExiste === "function" && claveExiste(clave)) ? traducir(clave) : respaldo;
}

// Campo de datos traducido (ej: descripcion_en); respaldo: texto en español
function tCampo(item, campo) {
  return typeof campoTraducido === "function" ? campoTraducido(item, campo) : item[campo];
}

/* ==========================================================================
   1. SINCRONIZACIÓN DE DATOS DEL NEGOCIO (CONFIG.JS)
   ========================================================================== */
function initBusinessConfig() {
  if (typeof CUPAL_CONFIG === "undefined") {
    console.warn("CUPAL_CONFIG no está definido.");
    return;
  }

  // Actualizar textos básicos
  document.querySelectorAll("[data-config='nombre']").forEach(el => el.textContent = CUPAL_CONFIG.nombre);
  document.querySelectorAll("[data-config='subtitulo']").forEach(el => el.textContent = CUPAL_CONFIG.subtitulo);
  document.querySelectorAll("[data-config='ciudad']").forEach(el => el.textContent = CUPAL_CONFIG.ciudad);
  document.querySelectorAll("[data-config='region']").forEach(el => el.textContent = CUPAL_CONFIG.region);
  document.querySelectorAll("[data-config='direccion']").forEach(el => el.textContent = CUPAL_CONFIG.direccion);
  document.querySelectorAll("[data-config='telefonoMostrar']").forEach(el => el.textContent = CUPAL_CONFIG.telefonoMostrar);

  // Enlaces de Google Maps
  document.querySelectorAll("[data-config-href='googleMapsUrl']").forEach(el => {
    el.href = CUPAL_CONFIG.googleMapsUrl;
  });

  // Enlaces de WhatsApp directo
  const defaultWaUrl = `https://wa.me/${CUPAL_CONFIG.whatsappNumero}?text=${encodeURIComponent(t("wa.default", CUPAL_CONFIG.whatsappTextoDefault))}`;
  document.querySelectorAll("[data-config-href='whatsappUrl']").forEach(el => {
    el.href = defaultWaUrl;
  });

  // Horarios
  const hLunes = document.getElementById("horario-lunes");
  const hViernes = document.getElementById("horario-viernes");
  const hDomingo = document.getElementById("horario-domingo");
  const hNota = document.getElementById("horario-nota");

  if (hLunes) hLunes.textContent = CUPAL_CONFIG.horarios.lunesAJueves;
  if (hViernes) hViernes.textContent = CUPAL_CONFIG.horarios.viernesYSabado;
  if (hDomingo) hDomingo.textContent = CUPAL_CONFIG.horarios.domingo;
  if (hNota) hNota.textContent = CUPAL_CONFIG.horarios.nota;

  // Redes sociales
  const igLink = document.querySelectorAll("[data-config-href='instagram']");
  igLink.forEach(link => {
    link.href = CUPAL_CONFIG.redes.instagram.url;
  });

  const fbLink = document.querySelectorAll("[data-config-href='facebook']");
  fbLink.forEach(link => {
    link.href = CUPAL_CONFIG.redes.facebook.url;
  });
}

/* ==========================================================================
   2. NAVEGACIÓN Y NAVBAR STICKY
   ========================================================================== */
function initNavigation() {
  const navbar = document.querySelector(".cupal-navbar");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("navbar-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky navbar al hacer scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // Marcar la pestaña de la página actual (también con URLs sin .html, como las sirve Netlify)
  const paginaActual = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  document.querySelectorAll("#navbar-menu .nav-link").forEach(link => {
    const destino = (link.getAttribute("href") || "").replace(/\.html$/, "");
    link.classList.toggle("active", destino === paginaActual);
  });

  // Toggle menú móvil
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", !isExpanded);
      navMenu.classList.toggle("open");
      mobileToggle.classList.toggle("is-active");
      document.body.classList.toggle("no-scroll");
    });

    // Cerrar menú móvil al hacer clic en un enlace
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileToggle.classList.remove("is-active");
        mobileToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      });
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove("open");
        mobileToggle.classList.remove("is-active");
        mobileToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      }
    });
  }
}

/* ==========================================================================
   3. LOS MÁS VENDIDOS (datos en BEST_SELLERS, archivo menu-data.js)
   ========================================================================== */
function initMenu() {
  const menuGrid = document.getElementById("menu-grid");
  if (!menuGrid || typeof BEST_SELLERS === "undefined") return;

  menuGrid.innerHTML = BEST_SELLERS.map(item => `
    <article class="menu-card reveal">
      <div class="menu-card-img-wrap">
        <div class="menu-card-img-missing"><i class="fas fa-camera"></i><span>${t("menu.faltaimagen", "Falta imagen")}</span></div>
        ${item.imagen ? `
        <img
          src="${item.imagen}"
          alt="${tCampo(item, "nombre")}"
          loading="lazy"
          class="menu-card-img"
          onerror="this.remove()"
        />` : ""}
      </div>
      <div class="menu-card-body">
        <div class="menu-card-header">
          <h3 class="menu-card-title">${tCampo(item, "nombre")}</h3>
        </div>
        ${item.descripcion ? `<p class="menu-card-desc">${tCampo(item, "descripcion")}</p>` : ""}
      </div>
    </article>
  `).join("");

  initCardReveals();
}

/* ==========================================================================
   4. GALERÍA FOTOGRÁFICA Y LIGHTBOX
   ========================================================================== */
let activeLightboxIndex = 0;

function initGallery() {
  const galleryGrid = document.getElementById("gallery-grid");
  const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");

  if (!galleryGrid || typeof GALLERY_ITEMS === "undefined") return;

  function renderGallery(filter = "todos") {
    const items = filter === "todos" 
      ? GALLERY_ITEMS 
      : GALLERY_ITEMS.filter(it => it.categoria === filter);

    galleryGrid.innerHTML = items.map((item, idx) => `
      <div class="gallery-item reveal" data-category="${item.categoria}" data-index="${idx}">
        <div class="gallery-item-inner">
          <img src="${item.thumb || item.imagen}" alt="${item.titulo}" loading="lazy" class="gallery-img" />
          <div class="gallery-overlay">
            <span class="gallery-zoom-icon"><i class="fas fa-expand-alt"></i></span>
            <div class="gallery-info">
              <h4 class="gallery-item-title">${item.titulo}</h4>
              <p class="gallery-item-desc">${item.descripcion}</p>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Click listener para abrir lightbox
    const cards = galleryGrid.querySelectorAll(".gallery-item");
    cards.forEach((card, index) => {
      card.addEventListener("click", () => {
        openLightbox(index, items);
      });
    });

    initCardReveals();
  }

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      galleryFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  renderGallery("todos");
  setupLightboxListeners();
}

function openLightbox(index, items = GALLERY_ITEMS) {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;

  activeLightboxIndex = index;
  window.currentLightboxItems = items;

  updateLightboxContent();
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function updateLightboxContent() {
  const items = window.currentLightboxItems || GALLERY_ITEMS;
  const currentItem = items[activeLightboxIndex];
  if (!currentItem) return;

  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbCounter = document.getElementById("lightbox-counter");

  if (lbImg) {
    lbImg.src = currentItem.imagen;
    lbImg.alt = currentItem.titulo;
  }
  if (lbTitle) lbTitle.textContent = currentItem.titulo;
  if (lbDesc) lbDesc.textContent = currentItem.descripcion;
  if (lbCounter) lbCounter.textContent = `${activeLightboxIndex + 1} de ${items.length}`;
}

function closeLightbox() {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function setupLightboxListeners() {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;

  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const items = window.currentLightboxItems || GALLERY_ITEMS;
      activeLightboxIndex = (activeLightboxIndex - 1 + items.length) % items.length;
      updateLightboxContent();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const items = window.currentLightboxItems || GALLERY_ITEMS;
      activeLightboxIndex = (activeLightboxIndex + 1) % items.length;
      updateLightboxContent();
    });
  }

  // Cerrar al hacer clic en el backdrop
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-backdrop")) {
      closeLightbox();
    }
  });

  // Navegación por teclado
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      const items = window.currentLightboxItems || GALLERY_ITEMS;
      activeLightboxIndex = (activeLightboxIndex - 1 + items.length) % items.length;
      updateLightboxContent();
    }
    if (e.key === "ArrowRight") {
      const items = window.currentLightboxItems || GALLERY_ITEMS;
      activeLightboxIndex = (activeLightboxIndex + 1) % items.length;
      updateLightboxContent();
    }
  });
}

/* ==========================================================================
   5. TURISMO Y SERVICIOS LOCALES (datos en turismo-data.js)
   ========================================================================== */
function initTourism() {
  const escapeHtml = (str = "") =>
    String(str).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const renderCard = (item) => {
    const waLink = item.whatsapp
      ? `https://wa.me/${encodeURIComponent(item.whatsapp)}`
      : "";

    // Con web, toda la tarjeta es el enlace: el "Ver más" es solo visual y WhatsApp se omite (no se anidan enlaces)
    const actions = item.web
      ? `<span class="btn btn-outline btn-sm"><i class="fas fa-arrow-up-right-from-square"></i> ${t("tourism.vermas", "Ver más")}</span>`
      : waLink
        ? `<a href="${waLink}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp"></i> ${t("tourism.contactar", "Contactar")}</a>`
        : "";
    const tag = item.web ? "a" : "article";
    const linkAttrs = item.web ? ` href="${escapeHtml(item.web)}" target="_blank" rel="noopener noreferrer"` : "";

    return `
      <${tag} class="tourism-card reveal"${linkAttrs}>
        ${item.imagen ? `<img src="${escapeHtml(item.imagen)}" alt="${escapeHtml(item.nombre)}" loading="lazy" class="tourism-card-img" onerror="this.remove()" />` : ""}
        <div class="tourism-card-icon"><i class="${escapeHtml(item.icono || "fas fa-location-dot")}"></i></div>
        ${item.etiqueta ? `<span class="tourism-card-tag">${escapeHtml(tCampo(item, "etiqueta"))}</span>` : ""}
        <h4>${escapeHtml(tCampo(item, "nombre"))}</h4>
        ${item.descripcion ? `<p>${escapeHtml(tCampo(item, "descripcion"))}</p>` : ""}
        ${item.dato ? `<span class="tourism-meta"><i class="${escapeHtml(item.datoIcono || "fas fa-circle-info")}"></i> ${escapeHtml(tCampo(item, "dato"))}</span>` : ""}
        ${actions}
      </${tag}>`;
  };

  const fill = (id, data) => {
    const el = document.getElementById(id);
    if (!el || !Array.isArray(data)) return;
    el.innerHTML = data.map(renderCard).join("");
  };

  // Cada sección tiene su propio grid interno
  const atractivosEl = document.querySelector("#turismo-atractivos .tourism-grid");
  const alojamientosEl = document.querySelector("#turismo-alojamientos .tourism-grid");

  if (atractivosEl) atractivosEl.innerHTML = (Array.isArray(TURISMO_ATRACTIVOS) ? TURISMO_ATRACTIVOS : []).map(renderCard).join("");
  if (alojamientosEl) alojamientosEl.innerHTML = (Array.isArray(TURISMO_ALOJAMIENTOS) ? TURISMO_ALOJAMIENTOS : []).map(renderCard).join("");

  // Al re-renderizar (cambio de idioma) las tarjetas nuevas deben volver a revelarse
  initCardReveals();
}

/* ==========================================================================
   6. RESERVAS Y CONSULTAS (WHATSAPP CON CONFIRMACIÓN MANUAL)
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById("reservation-form");
  const feedback = document.getElementById("reservation-feedback");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("res-nombre")?.value.trim();
    const telefono = document.getElementById("res-telefono")?.value.trim();
    const personasSel = document.getElementById("res-personas");
    const horaSel = document.getElementById("res-hora");
    // Texto visible de la opción (traducido) para el mensaje; el value queda en español
    const personas = personasSel?.value ? personasSel.options[personasSel.selectedIndex].text : "";
    const fecha = document.getElementById("res-fecha")?.value;
    const hora = horaSel?.value ? horaSel.options[horaSel.selectedIndex].text : "";
    const mensaje = document.getElementById("res-mensaje")?.value.trim() || t("wa.sinobs", "Sin observaciones adicionales");

    if (!nombre || !telefono || !personas || !fecha || !hora) {
      showFeedback(t("form.error", "Por favor completa los campos obligatorios del formulario."), "error");
      return;
    }

    // Formatear fecha legible (DD/MM/AAAA)
    const fechaParts = fecha.split("-");
    const fechaFormateada = fechaParts.length === 3 ? `${fechaParts[2]}/${fechaParts[1]}/${fechaParts[0]}` : fecha;

    // Crear mensaje estructurado y profesional
    const textoWhatsApp = 
      `${t("wa.saludo", "¡Hola equipo de CUPAL!")}\n\n` +
      `${t("wa.intro", "Quisiera consultar disponibilidad de mesa para una reserva:")}\n` +
      `──────────────────────────\n` +
      `👤 ${t("wa.nombre", "Nombre")}: ${nombre}\n` +
      `👥 ${t("wa.personas", "Personas")}: ${personas}\n` +
      `📅 ${t("wa.fecha", "Fecha")}: ${fechaFormateada}\n` +
      `⏰ ${t("wa.hora", "Hora preferida")}: ${hora}\n` +
      `📱 ${t("wa.telefono", "Teléfono de contacto")}: ${telefono}\n` +
      `💬 ${t("wa.mensaje", "Mensaje")}: ${mensaje}\n` +
      `──────────────────────────\n` +
      `${t("wa.cierre", "¿Tienen disponibilidad para ese horario? Quedo atento/a a su confirmación manual. ¡Muchas gracias!")}`;

    const waNumero = (typeof CUPAL_CONFIG !== "undefined" && CUPAL_CONFIG.whatsappNumero) 
      ? CUPAL_CONFIG.whatsappNumero 
      : "56900000000";

    const url = `https://wa.me/${waNumero}?text=${encodeURIComponent(textoWhatsApp)}`;

    // Mostrar feedback claro de redirección
    showFeedback(t("form.exito", "¡Generando tu mensaje! Abriendo WhatsApp para enviar la consulta directamente a CUPAL..."), "success");

    setTimeout(() => {
      window.open(url, "_blank");
    }, 700);
  });

  function showFeedback(msg, type = "info") {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.className = `reservation-feedback ${type}`;
    feedback.style.display = "block";
  }
}

// Configurar restricción de fecha mínima (hoy) en el selector
function initDateConstraints() {
  const dateInput = document.getElementById("res-fecha");
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
}

/* ==========================================================================
   7. ANIMACIONES DE SCROLL (REVEAL SUTIL)
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function initCardReveals() {
  const observerOptions = {
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px"
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".menu-card.reveal:not(.revealed), .gallery-item.reveal:not(.revealed), .tourism-card.reveal:not(.revealed)").forEach(el => {
    observer.observe(el);
  });
}

// Flechas del carrusel pet friendly: avanzan ~una pantalla del carrusel
function initPetCarousel() {
  document.querySelectorAll(".pet-carousel").forEach(carousel => {
    const track = carousel.querySelector(".pet-carousel-track");
    carousel.querySelectorAll(".pet-carousel-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.8, behavior: "smooth" });
      });
    });
  });
}
