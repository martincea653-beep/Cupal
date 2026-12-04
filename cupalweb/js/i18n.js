/**
 * CUPAL RESTOBAR & CAFETERÍA - SISTEMA MULTIIDIOMA (i18n)
 * =========================================================
 * Estructura:
 *   TRANSLATIONS[idioma][clave] = texto traducido
 *
 * Uso en HTML:
 *   <span data-i18n="seccion.clave">Texto en español (fallback)</span>
 *   <input data-i18n-attr="placeholder|seccion.clave">
 *
 * El idioma se guarda en localStorage (clave: cupal_idioma).
 * Por defecto: español (es).
 */

const IDIOMAS_DISPONIBLES = {
  es: { nombre: "Español", bandera: "🇨🇱" },
  en: { nombre: "English", bandera: "🇺🇸" },
  pt: { nombre: "Português", bandera: "🇧🇷" }
};

const TRANSLATIONS = {
  es: {
    /* ---------- META / SEO ---------- */
    "meta.title": "CUPAL | Restaurant en Curarrehue, Araucanía",
    "meta.description": "CUPAL: Restaurant en Curarrehue, Región de La Araucanía. Buena gastronomía, pizzas caseras, cervezas artesanales y ambiente acogedor en el sur de Chile.",
    "meta.keywords": "CUPAL, restaurant Curarrehue, where to eat Curarrehue, chilena food Araucanía, pizzas Curarrehue, cafe Curarrehue, craft beer Curarrehue",
    "og.title": "CUPAL | Restaurant en Curarrehue, Araucanía",
    "og.description": "Ven a disfrutar de una buena experiencia gastronómica en un ambiente acogedor. Platos caseros, pizzas, sándwiches y cervezas en Curarrehue.",
    "twitter.title": "CUPAL | Restaurant en Curarrehue",
    "twitter.description": "Un lugar para disfrutar en Curarrehue, Región de La Araucanía. Gastronomía y ambiente acogedor.",

    /* ---------- NAVEGACIÓN ---------- */
    "nav.inicio": "Inicio",
    "nav.masvendidos": "Más vendidos",
    "nav.turismo": "Turismo",
    "nav.nosotros": "Nosotros",
    "nav.contacto": "Ubicación y contacto",
    "nav.alojamientos": "Alojamientos",
    "nav.atracciones": "Atracciones turísticas",
    "page.alojamientos": "Alojamientos | CUPAL, Curarrehue",
    "page.atracciones": "Atracciones turísticas | CUPAL, Curarrehue",
    "page.masvendidos": "Más vendidos | CUPAL, Curarrehue",
    "page.nosotros": "Nosotros | CUPAL, Curarrehue",
    "page.contacto": "Ubicación y contacto | CUPAL, Curarrehue",
    "nav.cocina": "Nuestra cocina",
    "nav.traslados": "Traslados",
    "page.cocina": "Nuestra cocina | CUPAL, Curarrehue",
    "page.traslados": "Traslados | CUPAL, Curarrehue",
    "cocina.tag": "Nuestra cocina",
    "cocina.titulo": "Cocina chilena y de recolección",
    "cocina.trad.titulo": "Cocina tradicional chilena",
    "cocina.trad1": "Nuestra cocina se enfoca en la riqueza de la gastronomía tradicional chilena y el alma culinaria del sur de Chile. Cada plato nace de recetas de antaño, elaboradas con dedicación, cariño y productos frescos de temporada que honran el territorio de La Araucanía y nuestra hermosa comuna de Curarrehue.",
    "cocina.trad2": "Desde preparaciones caseras que reconfortan hasta acompañamientos artesanales de nuestra cocina y productores locales, buscamos rescatar los aromas y texturas de siempre. Queremos que cada plato sea un encuentro con nuestras raíces, ofreciendo una mesa generosa, con identidad y llena de sabor, ideal para disfrutar en familia y sentirse en el extraordinario entorno del Sur de Chile.",
    "cocina.rec.titulo": "Cocina de recolección",
    "cocina.rec1": "En CUPAL llevamos el territorio directamente a la mesa. Nuestra cocina de recolección nace del profundo respeto por los ciclos de la naturaleza y el bosque nativo. Salimos a recorrer los campos o trabajamos codo a codo con recolectores locales de Curarrehue para rescatar en cada temporada lo mejor que la tierra nos regala de forma silvestre: hongos, frutos e insumos únicos del sur de Chile.",
    "cocina.texto2": "Cada ingrediente cuenta una historia y se transforma en preparaciones frescas y auténticas, ofreciéndote un sabor genuino que solo nuestra cordillera puede entregar.",
    "cocina.imgalt": "Cultivando nuestra huerta en Curarrehue",
    "cocina.ing.titulo": "Ingredientes de recolección",
    "cocina.p1": "Digüeñes",
    "cocina.p1d": "El digüeñe (<em>Cyttaria espinosae</em>) es un hongo silvestre comestible nativo que crece de forma parasitaria en las ramas de los robles o hualles. Se recolecta a mano entre septiembre y octubre. En gastronomía destaca por su textura esponjosa y sabor suave, resaltando fresco en ensaladas, pebres y empanadas.",
    "cocina.p2": "Nalca",
    "cocina.p2d": "La nalca (<em>Gunnera tinctoria</em>) es una planta nativa gigante cuyo tallo comestible (pecíolo) destaca por su sabor ácido y refrescante. Crece silvestre en zonas húmedas, quebradas y orillas de cursos de agua, recolectándose principalmente entre septiembre y noviembre. En gastronomía destaca por su textura fibrosa y frescor ácido debido a su alto contenido acuoso, usada cruda en ensaladas, pebres y jugos.",
    "cocina.p3": "Changle",
    "cocina.p3d": "El changle (<em>Ramaria flava</em>) es un hongo silvestre comestible, reconocido por su forma ramificada tipo coral y tonos amarillos. Crece bajo la hojarasca húmeda de los bosques nativos de hualles, robles y coihues, recolectándose principalmente entre abril y mayo. En gastronomía destaca por su textura carnosa y sabor terroso, sobresaliendo en empanadas, guisos, salteados, caldillos, sopas y como un sabroso acompañamiento para carnes.",
    "cocina.p4": "Murta",
    "cocina.p4d": "La murta o murtilla (<em>Ugni molinae</em>) es un pequeño fruto silvestre comestible nativo, reconocido por su intenso aroma dulce y color rojizo.",
    "cocina.btn": "Consultar por WhatsApp",
    "traslados.tag": "Servicios",
    "traslados.titulo": "Traslados en taxi y 4x4",
    "traslados.texto1": "Con <strong>35 años de servicio</strong> en la comuna de Curarrehue, somos uno de los primeros taxis y servicios de traslado de la zona. Contamos con taxi para tus viajes del día a día y con un vehículo <strong>4x4</strong> para llegar a sectores rurales, caminos de montaña y atractivos de difícil acceso.",
    "traslados.texto2": "Seguridad y confianza de quienes llevan más de tres décadas recorriendo cada camino de Curarrehue.",
    "traslados.p1": "Taxi",
    "traslados.p1d": "Traslados cómodos dentro de la comuna y hacia ciudades cercanas.",
    "traslados.p2": "Vehículo 4x4",
    "traslados.p2d": "Ideal para caminos rurales, ripio, nieve y sectores de montaña.",
    "traslados.p3": "Propuestas para visitar",
    "traslados.p3d": "Te recomendamos y llevamos a termas, saltos, parques y otros atractivos de la zona.",
    "traslados.p4": "Seguridad y confianza",
    "traslados.p4d": "35 años trasladando a vecinos y visitantes de la comuna.",
    "traslados.btn": "Coordinar un traslado por WhatsApp",
    "traslados.imgalt": "Nuestro vehículo de traslados en Curarrehue",
    "nav.reservar": "Consultar o reservar",

    /* ---------- HERO ---------- */
    "hero.ubi": "Curarrehue · Región de La Araucanía · Chile",
    "hero.titulo": "CUPAL: un lugar para disfrutar",
    "hero.subtitulo": "Restaurant en Curarrehue. Ven a disfrutar de una buena experiencia gastronómica en un ambiente acogedor.",
    "hero.carta": "Ver la carta",
    "hero.cocina": "Cocina de recolección",
    "hero.atractivos": "Atractivos turísticos",
    "hero.servicios": "Servicios locales",
    "highlight.cafeg": "Café de grano",
    "highlight.cerveza": "Cerveza artesanal & Tragos",
    "highlight.cocinachilena": "Cocina tradicional Chilena",
    "highlight.recoleccion": "Cocina de recolección",
    "highlight.pizzas": "Pizzas artesanales",
    "highlight.empanadas": "Empanadas",
    "highlight.cervezas": "Cervezas artesanales",
    "hero.atractivos2": "Atractivos turísticos",
    "hero.servicios2": "Servicios locales",

    /* ---------- BIENVENIDA ---------- */
    "welcome.tag": "Bienvenidos",
    "welcome.titulo": "Bienvenido a CUPAL",
    "welcome.lead": "Un punto de encuentro en Curarrehue pensado para hacer una pausa, compartir y disfrutar de los mejores sabores en la cordillera.",
    "welcome.texto1": "Ubicado en el entorno natural de la Región de La Araucanía, <strong>CUPAL</strong> es un restaurant concebido para quienes aprecian la buena mesa, el café bien preparado y un espacio cómodo donde relajarse.",
    "welcome.texto2": "Tanto si buscas comenzar la jornada con un café caliente y un desayuno reparador, como si deseas compartir un almuerzo, una pizza con amigos o una cerveza al atardecer, en CUPAL te esperamos con las puertas abiertas y la calidez del sur.",
    "welcome.cafes": "Cafés e infusiones",
    "welcome.cafesdesc": "Variedad de preparaciones calientes y opciones para acompañar.",
    "welcome.btn": "Conoce nuestros favoritos",

    /* ---------- MÁS VENDIDOS ---------- */
    "bestsellers.tag": "Favoritos de la casa",
    "bestsellers.titulo": "Los Más Vendidos",
    "bestsellers.subtitulo": "Los platos que más disfrutan quienes nos visitan en CUPAL.",
    "bestsellers.vercarta": "Ver la carta completa",
    "bestsellers.reservar": "¿Te gustaría reservar una mesa?",
    "pet.tag": "Pet friendly",
    "pet.titulo": "Tu mascota también es bienvenida",
    "pet.subtitulo": "En CUPAL somos pet friendly: ven a disfrutar con tu perro, aquí siempre hay un lugar para él.",
    "pet.prev": "Foto anterior",
    "pet.next": "Foto siguiente",
    "pet.imgalt": "Perro disfrutando en CUPAL, restaurante pet friendly",
    "menu.faltaimagen": "Falta imagen",

    /* ---------- TURISMO ---------- */
    "tourism.tag": "Explora la zona",
    "tourism.titulo": "Atractivos Turísticos y Servicios Locales",
    "tourism.subtitulo": "Curarrehue es puerta de entrada a la cordillera. Aquí te dejamos dónde alojar y qué visitar para que aproveches tu viaje al máximo.",
    "tourism.quevisitar": "Qué visitar",
    "lodging.titulo": "Lugares donde alojar",
    "tourism.dondealojar": "Dónde alojar / Servicios locales",
    "tourism.notice": "<strong>Información referencial.</strong> Horarios, valores y disponibilidad pueden cambiar; confirma directamente con cada servicio antes de tu visita. ¿Necesitas una recomendación? Escríbenos y te orientamos.",
    "tourism.btn": "Pedir recomendación",

    /* ---------- NOSOTROS ---------- */
    "about.tag": "Sobre Nosotros",
    "about.titulo": "Nuestra Historia CUPAL",
    "about.texto1": "<strong>CUPAL</strong> nació de un profundo amor por nuestra tierra y de las ganas de compartir lo mejor de ella, donde la calidez cordillerana y el buen sabor del sur se unen en cada visita.<br><br>Este espacio tiene alma propia aquí, <strong>desde el año 1995</strong> que se construyó esta casa donde vivíamos junto a mis padres. Con el tiempo y a partir del año 2023 con mucho cariño, transformamos y refaccionamos cada rincón de lo que fue nuestro hogar familiar para darle vida al restaurant. Conservamos esa misma esencia íntima y hospitalaria para abrir las puertas a vecinos de la comuna, familias y viajeros, ofreciendo un espacio cálido y acogedor donde cada preparación se elabora con cariño para que te sientas bienvenido.",
    "about.texto2": "El nombre de nuestro espacio CUPAL no es casualidad. En lengua mapudungun, küpal significa familia o descendencia, y encierra también esa conexión profunda con nuestra tierra, el origen y el territorio que habitamos.",
    "about.p1": "Hospitalidad del Sur",
    "about.p1d": "Atención amable, sincera y familiar en cada mesa.",
    "about.p2": "Sabor y Dedicación",
    "about.p2d": "Comida apetitosa, café aromatizado y bebidas frescas.",
    "about.p3": "Espíritu Araucanía",
    "about.p3d": "Inspirados en los bosques de araucarias y ríos de Curarrehue.",
    "about.p4": "Punto de Encuentro",
    "about.p4d": "El lugar perfecto para juntarse, conversar y celebrar.",

    /* ---------- RESERVAS ---------- */
    "res.tag": "Reservas y Contacto",
    "res.titulo": "Consultar o Reservar Mesa",
    "res.subtitulo": "Planifica tu visita a CUPAL. Envíanos tu solicitud y nuestro equipo confirmará la disponibilidad directamente contigo por WhatsApp.",
    "res.comotitulo": "¿Cómo funciona la reserva?",
    "res.comotexto": "Para garantizar la mejor experiencia y una atención personalizada, en CUPAL confirmamos cada consulta de forma manual y transparente:",
    "res.paso1": "Completa el formulario",
    "res.paso1d": "Indica tu nombre, número de personas, fecha deseada y hora preferida.",
    "res.paso2": "Envía por WhatsApp",
    "res.paso2d": "El sistema creará un mensaje listo para enviar directamente a CUPAL.",
    "res.paso3": "Confirmación manual",
    "res.paso3d": "Nuestro personal responderá para confirmar la mesa y recibirte como te mereces.",
    "res.guarantee": "Compromiso de Disponibilidad Real",
    "res.guaranteed": "No generamos confirmaciones automáticas sin verificar el local. Así evitamos esperas o sobrecupos.",
    "form.nombre": "Tu Nombre completo *",
    "form.nombreph": "Ej: Marcela González",
    "form.telefono": "Teléfono o WhatsApp *",
    "form.telefonoph": "Ej: +56 9 1234 5678",
    "form.personas": "Cantidad de comensales *",
    "form.personasph": "Selecciona personas...",
    "form.fecha": "Fecha deseada *",
    "form.horario": "Hora preferida de llegada *",
    "form.horarioph": "Selecciona un horario aproximado...",
    "form.mensaje": "Mensaje o requerimiento especial (opcional)",
    "form.mensajeph": "¿Celebras un cumpleaños? ¿Prefieres terraza o interior? Escríbelo aquí...",
    "form.enviar": "Consultar disponibilidad por WhatsApp",
    "form.nota": "Al pulsar el botón se abrirá WhatsApp con el mensaje estructurado para que puedas enviarlo directamente a CUPAL.",
    "form.error": "Por favor completa los campos obligatorios del formulario.",
    "form.exito": "¡Generando tu mensaje! Abriendo WhatsApp para enviar la consulta directamente a CUPAL...",

    /* ---------- CONTACTO ---------- */
    "contact.tag": "Encuéntranos",
    "contact.titulo": "Ubicación y Horarios",
    "contact.subtitulo": "Visítanos en Curarrehue y disfruta de una experiencia gastronómica única en la cordillera.",
    "contact.direccion": "Dirección",
    "contact.horarios": "Horario sujeto a cambios por temporada",
    "contact.horariosd": "Los horarios de atención pueden variar según la temporada. Revisalos directamente en Google Maps para confirmar disponibilidad antes de tu visita.",
    "contact.contacto": "Contacto",
    "contact.wa": "WhatsApp y llamadas:",
    "contact.wad": "Consultas y reservas manuales directamente a nuestro canal oficial.",
    "contact.mapabtn": "Abrir en Google Maps",
    "contact.wabtn": "Hablar por WhatsApp",

    /* ---------- SOCIALES ---------- */
    "social.titulo": "Conecta con la comunidad de CUPAL",
    "social.texto": "Síguenos para enterarte de platos del día, promociones locales y novedades en Curarrehue.",
    "social.instagram": "Instagram Oficial",
    "social.facebook": "Facebook Oficial",

    /* ---------- FOOTER ---------- */
    "footer.desc": "Tu punto de encuentro en Curarrehue, Región de La Araucanía. Platos caseros, pizzas, café y las mejores cervezas en un ambiente cálido.",
    "footer.nav": "Navegación",
    "footer.propuesta": "Nuestra Propuesta",
    "footer.contacto": "Ubicación & Contacto",
    "footer.direccion": "Curarrehue, Región de La Araucanía, Chile",
    "footer.email": "restocupal@gmail.com",
    "footer.copy": "© 2026 <strong>CUPAL Restaurant</strong>. Curarrehue, La Araucanía, Chile. Todos los derechos reservados.",
    "footer.creditos": "Sitio web preparado para publicación en Netlify · Optimizado para alta velocidad y dispositivos móviles.",

    /* ---------- COMÚN ---------- */
    "common.inicio": "Inicio",
    "common.whatsapp": "¿Consultas o reservas? Escríbenos",
    "common.whatsapparia": "Hablar por WhatsApp con CUPAL",
    "lang.aria": "Cambiar idioma",
    "nav.menuaria": "Abrir menú de navegación",

    /* ---------- TEXTOS ADICIONALES ---------- */
    "welcome.badge": "Inspirado en la naturaleza y tradición de Curarrehue",
    "welcome.imgalt": "Hamburguesas caseras con papas fritas en CUPAL",
    "about.quote": "El sabor de un buen almuerzo, la calidez de un buen café y la alegría de un brindis: eso es CUPAL...",    "about.imgalt": "Fachada del restaurante CUPAL al atardecer en Curarrehue",
    "contact.mapaaria": "Abrir la ubicación de CUPAL en Google Maps",
    "contact.mapalt": "Mapa de ubicación de CUPAL en Curarrehue, Araucanía",
    "tourism.contactar": "Contactar",
    "tourism.vermas": "Ver más",
    "footer.l.masvendidos": "Los más vendidos",
    "footer.l.turismo": "Turismo y alojamiento",
    "footer.l.reservas": "Reservas y consultas",
    "footer.l.ubicacion": "Ubicación y horarios",
    "footer.l.reservar": "Reservar mesa",

    /* Opciones del formulario (el texto visible también va en el mensaje de WhatsApp) */
    "form.p1": "1 persona",
    "form.p2": "2 personas",
    "form.p3": "3 personas",
    "form.p4": "4 personas",
    "form.p5": "5 personas",
    "form.p6": "6 personas",
    "form.p7": "7 a 10 personas (Grupo)",
    "form.p8": "Más de 10 personas (Grupo grande)",
    "form.h1": "10:30 hrs (Desayuno / Café)",
    "form.h2": "11:30 hrs (Mañana)",
    "form.h3": "13:00 hrs (Almuerzo)",
    "form.h4": "14:00 hrs (Almuerzo)",
    "form.h5": "15:30 hrs (Café)",
    "form.h6": "17:00 hrs (Media tarde)",
    "form.h7": "18:30 hrs (Once / Café)",
    "form.h8": "20:00 hrs (Cena)",
    "form.h9": "21:30 hrs (Noche)",

    /* Mensaje de reserva por WhatsApp */
    "wa.saludo": "¡Hola equipo de CUPAL!",
    "wa.intro": "Quisiera consultar disponibilidad de mesa para una reserva:",
    "wa.nombre": "Nombre",
    "wa.personas": "Personas",
    "wa.fecha": "Fecha",
    "wa.hora": "Hora preferida",
    "wa.telefono": "Teléfono de contacto",
    "wa.mensaje": "Mensaje",
    "wa.sinobs": "Sin observaciones adicionales",
    "wa.cierre": "¿Tienen disponibilidad para ese horario? Quedo atento/a a su confirmación manual. ¡Muchas gracias!"
  },

  en: {
    /* ---------- META / SEO ---------- */
    "meta.title": "CUPAL | Restaurant in Curarrehue, Araucanía",
    "meta.description": "CUPAL: Restaurant in Curarrehue, Araucanía Region, Chile. Homemade food, wood-fired pizzas, craft beers and a cozy atmosphere in southern Chile.",
    "meta.keywords": "CUPAL, restaurant Curarrehue, where to eat Curarrehue, Chilean food Araucanía, pizzas Curarrehue, coffee Curarrehue, craft beer Curarrehue",
    "og.title": "CUPAL | Restaurant in Curarrehue, Araucanía",
    "og.description": "Come and enjoy a great gastronomic experience in a cozy atmosphere. Homemade dishes, pizzas, sandwiches and craft beers in Curarrehue.",
    "twitter.title": "CUPAL | Restaurant in Curarrehue",
    "twitter.description": "A place to enjoy in Curarrehue, Araucanía Region. Gastronomy and cozy atmosphere.",

    /* ---------- NAVEGACIÓN ---------- */
    "nav.inicio": "Home",
    "nav.masvendidos": "Bestsellers",
    "nav.turismo": "Tourism",
    "nav.nosotros": "About Us",
    "nav.contacto": "Location & contact",
    "nav.alojamientos": "Accommodation",
    "nav.atracciones": "Tourist attractions",
    "page.alojamientos": "Accommodation | CUPAL, Curarrehue",
    "page.atracciones": "Tourist attractions | CUPAL, Curarrehue",
    "page.masvendidos": "Bestsellers | CUPAL, Curarrehue",
    "page.nosotros": "About Us | CUPAL, Curarrehue",
    "page.contacto": "Location & contact | CUPAL, Curarrehue",
    "nav.cocina": "Our cuisine",
    "nav.traslados": "Transfers",
    "page.cocina": "Our cuisine | CUPAL, Curarrehue",
    "page.traslados": "Transfers | CUPAL, Curarrehue",
    "cocina.tag": "Our cuisine",
    "cocina.titulo": "Chilean and foraged cuisine",
    "cocina.trad.titulo": "Traditional Chilean cuisine",
    "cocina.trad1": "Our cooking celebrates the richness of traditional Chilean gastronomy and the culinary soul of southern Chile. Every dish comes from time-honored recipes, made with dedication, care and fresh seasonal produce that honors the land of La Araucanía and our beautiful town of Curarrehue.",
    "cocina.trad2": "From comforting homemade dishes to handmade sides from our kitchen and local producers, we aim to bring back the aromas and textures of old. We want every dish to be a meeting with our roots: a generous table, full of identity and flavor, perfect to enjoy with family in the extraordinary setting of southern Chile.",
    "cocina.rec.titulo": "Foraged cuisine",
    "cocina.rec1": "At CUPAL we bring the land straight to the table. Our foraged cuisine is born from a deep respect for the cycles of nature and the native forest. We go out into the countryside, or work side by side with local foragers from Curarrehue, to gather the best of what the land offers in the wild each season: mushrooms, fruits and ingredients unique to southern Chile.",
    "cocina.texto2": "Every ingredient tells a story and becomes a fresh, authentic dish, offering you a genuine flavor that only our mountains can provide.",
    "cocina.imgalt": "Tending our vegetable garden in Curarrehue",
    "cocina.ing.titulo": "Foraged ingredients",
    "cocina.p1": "Digüeñes",
    "cocina.p1d": "The digüeñe (<em>Cyttaria espinosae</em>) is a native edible wild fungus that grows as a parasite on the branches of roble (hualle) trees. It is hand-picked between September and October. In cooking it stands out for its spongy texture and mild flavor, shining fresh in salads, pebre and empanadas.",
    "cocina.p2": "Nalca",
    "cocina.p2d": "Nalca (<em>Gunnera tinctoria</em>) is a giant native plant whose edible stalk (petiole) is known for its tart, refreshing taste. It grows wild in damp areas, ravines and stream banks, and is gathered mainly between September and November. In cooking it stands out for its fibrous texture and tangy freshness thanks to its high water content, eaten raw in salads, pebre and juices.",
    "cocina.p3": "Changle",
    "cocina.p3d": "Changle (<em>Ramaria flava</em>) is an edible wild mushroom known for its coral-like branching shape and yellow tones. It grows under the damp leaf litter of native hualle, roble and coihue forests, and is gathered mainly between April and May. In cooking it stands out for its meaty texture and earthy flavor, excelling in empanadas, stews, stir-fries, broths, soups and as a tasty side for meat.",
    "cocina.p4": "Murta",
    "cocina.p4d": "Murta or murtilla (<em>Ugni molinae</em>) is a small native edible wild berry, known for its intense sweet aroma and reddish color.",
    "cocina.btn": "Ask on WhatsApp",
    "traslados.tag": "Services",
    "traslados.titulo": "Taxi and 4x4 transfers",
    "traslados.texto1": "With <strong>35 years of service</strong> in Curarrehue, we are one of the first taxi and transfer services in the area. We have a taxi for everyday trips and a <strong>4x4</strong> vehicle to reach rural areas, mountain roads and hard-to-reach attractions.",
    "traslados.texto2": "The safety and trust of people who have travelled every road in Curarrehue for over three decades.",
    "traslados.p1": "Taxi",
    "traslados.p1d": "Comfortable trips within the area and to nearby towns.",
    "traslados.p2": "4x4 vehicle",
    "traslados.p2d": "Ideal for rural roads, gravel, snow and mountain areas.",
    "traslados.p3": "Places to visit",
    "traslados.p3d": "We suggest and take you to hot springs, waterfalls, parks and other local attractions.",
    "traslados.p4": "Safety and trust",
    "traslados.p4d": "35 years driving locals and visitors around the area.",
    "traslados.btn": "Arrange a transfer on WhatsApp",
    "traslados.imgalt": "Our transfer vehicle in Curarrehue",
    "nav.reservar": "Book or inquire",

    /* ---------- HERO ---------- */
    "hero.ubi": "Curarrehue · Araucanía Region · Chile",
    "hero.titulo": "CUPAL: a place to enjoy",
    "hero.subtitulo": "Restaurant in Curarrehue. Come and enjoy a great gastronomic experience in a cozy atmosphere.",
    "hero.carta": "View the menu",
    "hero.cocina": "Foraged cuisine",
    "hero.atractivos": "Tourist attractions",
    "hero.servicios": "Local services",
    "highlight.cafeg": "Grain coffee",
    "highlight.cerveza": "Craft beer & Cocktails",
    "highlight.cocinachilena": "Traditional Chilean cuisine",
    "highlight.recoleccion": "Foraged cuisine",
    "highlight.pizzas": "Artisan pizzas",
    "highlight.empanadas": "Empanadas",
    "highlight.cervezas": "Craft beers",

    /* ---------- BIENVENIDA ---------- */
    "welcome.tag": "Welcome",
    "welcome.titulo": "Welcome to CUPAL",
    "welcome.lead": "A meeting point in Curarrehue designed to pause, share and enjoy the best flavors of the mountain range.",
    "welcome.texto1": "<strong>CUPAL</strong> is a restaurant located in the natural setting of the Araucanía Region, conceived for those who appreciate good food, well-prepared coffee and a comfortable space to relax.",
    "welcome.texto2": "Whether you want to start the day with a hot coffee and a hearty breakfast, or share lunch, a pizza with friends or a beer at sunset, at CUPAL we wait for you with open doors and the warmth of the south.",
    "welcome.cafes": "Coffees and infusions",
    "welcome.cafesdesc": "Variety of hot preparations and options to accompany.",
    "welcome.btn": "Meet our favorites",

    /* ---------- MÁS VENDIDOS ---------- */
    "bestsellers.tag": "House favorites",
    "bestsellers.titulo": "Bestsellers",
    "bestsellers.subtitulo": "The dishes most enjoyed by those who visit us at CUPAL.",
    "bestsellers.vercarta": "View the full menu",
    "bestsellers.reservar": "Would you like to reserve a table?",
    "pet.tag": "Pet friendly",
    "pet.titulo": "Your pet is welcome too",
    "pet.subtitulo": "CUPAL is pet friendly: come and enjoy a meal with your dog, there is always room for them here.",
    "pet.prev": "Previous photo",
    "pet.next": "Next photo",
    "pet.imgalt": "Dog enjoying CUPAL, a pet friendly restaurant",
    "menu.faltaimagen": "Image missing",

    /* ---------- TURISMO ---------- */
    "tourism.tag": "Explore the area",
    "tourism.titulo": "Tourist Attractions and Local Services",
    "tourism.subtitulo": "Curarrehue is the gateway to the mountains. Here we leave you where to stay and what to visit so you can make the most of your trip.",
    "tourism.quevisitar": "What to visit",
    "lodging.titulo": "Places to stay",
    "tourism.dondealojar": "Where to stay / Local services",
    "tourism.notice": "<strong>For reference only.</strong> Hours, prices and availability may change; confirm directly with each service before your visit. Need a recommendation? Write to us and we will guide you.",
    "tourism.btn": "Ask for a recommendation",

    /* ---------- NOSOTROS ---------- */
    "about.tag": "About Us",
    "about.titulo": "Get to know CUPAL",
    "about.texto1": "<strong>CUPAL</strong> was born in Curarrehue with the desire to create a space where mountain warmth and good flavor come together in every visit.",
    "about.texto2": "We are a restaurant designed to welcome neighbors of the municipality, families and travelers touring the beautiful Araucanía Region. Our commitment is to offer close service, preparations made with care and an environment where you always feel welcome.",
    "about.p1": "Southern Hospitality",
    "about.p1d": "Friendly, sincere and familiar attention at every table.",
    "about.p2": "Flavor and Dedication",
    "about.p2d": "Appetizing food, aromatic coffee and fresh drinks.",
    "about.p3": "Araucanía Spirit",
    "about.p3d": "Inspired in the araucaria forests and rivers of Curarrehue.",
    "about.p4": "Meeting Point",
    "about.p4d": "The perfect place to get together, talk and celebrate.",

    /* ---------- RESERVAS ---------- */
    "res.tag": "Reservations & Contact",
    "res.titulo": "Book or Inquire about a Table",
    "res.subtitulo": "Plan your visit to CUPAL. Send us your request and our team will confirm availability with you directly via WhatsApp.",
    "res.comotitulo": "How the reservation works",
    "res.comotexto": "To guarantee the best experience and personalized attention, at CUPAL we confirm each inquiry manually and transparently:",
    "res.paso1": "Complete the form",
    "res.paso1d": "Indicate your name, number of people, desired date and preferred time.",
    "res.paso2": "Send via WhatsApp",
    "res.paso2d": "The system will create a ready-to-send message directly to CUPAL.",
    "res.paso3": "Manual confirmation",
    "res.paso3d": "Our staff will respond to confirm the table and welcome you as you deserve.",
    "res.guarantee": "Real Availability Commitment",
    "res.guaranteed": "We do not generate automatic confirmations without checking the restaurant. Thus we avoid waits or overbooking.",
    "form.nombre": "Full Name *",
    "form.nombreph": "Ej: Marcela González",
    "form.telefono": "Phone or WhatsApp *",
    "form.telefonoph": "Ej: +56 9 1234 5678",
    "form.personas": "Number of guests *",
    "form.personasph": "Select people...",
    "form.fecha": "Desired date *",
    "form.horario": "Preferred arrival time *",
    "form.horarioph": "Select an approximate time...",
    "form.mensaje": "Message or special request (optional)",
    "form.mensajeph": "Celebrating a birthday? Prefer terrace or interior? Write it here...",
    "form.enviar": "Check availability via WhatsApp",
    "form.nota": "By pressing the button, WhatsApp will open with the structured message so you can send it directly to CUPAL.",
    "form.error": "Please complete the required fields of the form.",
    "form.exito": "Generating your message! Opening WhatsApp to send the inquiry directly to CUPAL...",

    /* ---------- CONTACTO ---------- */
    "contact.tag": "Find us",
    "contact.titulo": "Location and Hours",
    "contact.subtitulo": "Visit us in Curarrehue and enjoy a unique gastronomic experience in the mountain range.",
    "contact.direccion": "Address",
    "contact.horarios": "Hours subject to seasonal changes",
    "contact.horariosd": "Opening hours may vary according to the season. Check them directly on Google Maps to confirm availability before your visit.",
    "contact.contacto": "Contact",
    "contact.wa": "WhatsApp and calls:",
    "contact.wad": "Inquiries and manual reservations directly through our official channel.",
    "contact.mapabtn": "Open in Google Maps",
    "contact.wabtn": "Talk on WhatsApp",

    /* ---------- SOCIALES ---------- */
    "social.titulo": "Connect with the CUPAL community",
    "social.texto": "Follow us to find out about daily dishes, local promotions and news in Curarrehue.",
    "social.instagram": "Official Instagram",
    "social.facebook": "Official Facebook",

    /* ---------- FOOTER ---------- */
    "footer.desc": "Your meeting point in Curarrehue, Araucanía Region. Homemade dishes, pizzas, coffee and the best craft beers in a warm atmosphere.",
    "footer.nav": "Navigation",
    "footer.propuesta": "Our Proposal",
    "footer.contacto": "Location & Contact",
    "footer.direccion": "Curarrehue, Araucanía Region, Chile",
    "footer.email": "restocupal@gmail.com",
    "footer.copy": "© 2026 <strong>CUPAL Restaurant</strong>. Curarrehue, Araucanía Region, Chile. All rights reserved.",
    "footer.creditos": "Website ready for publication on Netlify · Optimized for speed and mobile devices.",

    /* ---------- COMÚN ---------- */
    "common.inicio": "Home",
    "common.whatsapp": "Inquiries or reservations? Write to us",
    "common.whatsapparia": "Chat with CUPAL on WhatsApp",
    "lang.aria": "Change language",
    "nav.menuaria": "Open navigation menu",

    /* ---------- TEXTOS ADICIONALES ---------- */
    "welcome.badge": "Inspired by the nature and traditions of Curarrehue",
    "welcome.imgalt": "Homemade burgers with french fries at CUPAL",
    "about.quote": "“A hot coffee in the morning, a good conversation in the afternoon and a toast at sunset: that is CUPAL.”",
    "about.imgalt": "Front of CUPAL restaurant at sunset in Curarrehue",
    "contact.mapaaria": "Open CUPAL's location in Google Maps",
    "contact.mapalt": "Location map of CUPAL in Curarrehue, Araucanía",
    "tourism.contactar": "Contact",
    "tourism.vermas": "Learn more",
    "footer.l.masvendidos": "Bestsellers",
    "footer.l.turismo": "Tourism & lodging",
    "footer.l.reservas": "Reservations & inquiries",
    "footer.l.ubicacion": "Location & hours",
    "footer.l.reservar": "Book a table",

    "form.p1": "1 person",
    "form.p2": "2 people",
    "form.p3": "3 people",
    "form.p4": "4 people",
    "form.p5": "5 people",
    "form.p6": "6 people",
    "form.p7": "7 to 10 people (Group)",
    "form.p8": "More than 10 people (Large group)",
    "form.h1": "10:30 (Breakfast / Coffee)",
    "form.h2": "11:30 (Morning)",
    "form.h3": "13:00 (Lunch)",
    "form.h4": "14:00 (Lunch)",
    "form.h5": "15:30 (Coffee)",
    "form.h6": "17:00 (Afternoon)",
    "form.h7": "18:30 (Afternoon tea / Coffee)",
    "form.h8": "20:00 (Dinner)",
    "form.h9": "21:30 (Night)",

    "wa.default": "Hi CUPAL! I would like to ask a question about your restaurant.",
    "wa.saludo": "Hello CUPAL team!",
    "wa.intro": "I would like to check table availability for a reservation:",
    "wa.nombre": "Name",
    "wa.personas": "Guests",
    "wa.fecha": "Date",
    "wa.hora": "Preferred time",
    "wa.telefono": "Contact phone",
    "wa.mensaje": "Message",
    "wa.sinobs": "No additional comments",
    "wa.cierre": "Do you have availability at that time? I look forward to your confirmation. Thank you very much!"
  },

  pt: {
    /* ---------- META / SEO ---------- */
    "meta.title": "CUPAL | Restaurante em Curarrehue, Araucanía",
    "meta.description": "CUPAL: Restaurante em Curarrehue, Região da Araucanía, Chile. Comida caseira, pizzas artesanais, cervejas artesanais e ambiente aconchegante no sul do Chile.",
    "meta.keywords": "CUPAL, restaurante Curarrehue, onde comer Curarrehue, comida chilena Araucanía, pizzas Curarrehue, café Curarrehue, cerveja artesanal Curarrehue",
    "og.title": "CUPAL | Restaurante em Curarrehue, Araucanía",
    "og.description": "Venha desfrutar de uma boa experiência gastronômica em um ambiente acolhedor. Pratos caseiros, pizzas, sanduíches e cervejas em Curarrehue.",
    "twitter.title": "CUPAL | Restaurante em Curarrehue",
    "twitter.description": "Um lugar para desfrutar em Curarrehue, Região da Araucanía. Gastronomia e ambiente aconchegante.",

    /* ---------- NAVEGACIÓN ---------- */
    "nav.inicio": "Início",
    "nav.masvendidos": "Mais vendidos",
    "nav.turismo": "Turismo",
    "nav.nosotros": "Sobre nós",
    "nav.contacto": "Localização e contato",
    "nav.alojamientos": "Hospedagem",
    "nav.atracciones": "Atrações turísticas",
    "page.alojamientos": "Hospedagem | CUPAL, Curarrehue",
    "page.atracciones": "Atrações turísticas | CUPAL, Curarrehue",
    "page.masvendidos": "Mais vendidos | CUPAL, Curarrehue",
    "page.nosotros": "Sobre nós | CUPAL, Curarrehue",
    "page.contacto": "Localização e contato | CUPAL, Curarrehue",
    "nav.cocina": "Nossa cozinha",
    "nav.traslados": "Traslados",
    "page.cocina": "Nossa cozinha | CUPAL, Curarrehue",
    "page.traslados": "Traslados | CUPAL, Curarrehue",
    "cocina.tag": "Nossa cozinha",
    "cocina.titulo": "Cozinha chilena e de coleta",
    "cocina.trad.titulo": "Cozinha tradicional chilena",
    "cocina.trad1": "Nossa cozinha valoriza a riqueza da gastronomia tradicional chilena e a alma culinária do sul do Chile. Cada prato nasce de receitas antigas, preparadas com dedicação, carinho e produtos frescos da estação que honram o território da Araucanía e a nossa bela comuna de Curarrehue.",
    "cocina.trad2": "Das preparações caseiras que confortam aos acompanhamentos artesanais da nossa cozinha e de produtores locais, buscamos resgatar os aromas e texturas de sempre. Queremos que cada prato seja um encontro com as nossas raízes, oferecendo uma mesa generosa, com identidade e cheia de sabor, ideal para aproveitar em família no extraordinário cenário do Sul do Chile.",
    "cocina.rec.titulo": "Cozinha de coleta",
    "cocina.rec1": "No CUPAL levamos o território direto para a mesa. Nossa cozinha de coleta nasce do profundo respeito pelos ciclos da natureza e pelo bosque nativo. Saímos pelos campos ou trabalhamos lado a lado com coletores locais de Curarrehue para resgatar, a cada estação, o melhor que a terra nos oferece de forma silvestre: cogumelos, frutos e ingredientes únicos do sul do Chile.",
    "cocina.texto2": "Cada ingrediente conta uma história e se transforma em preparações frescas e autênticas, oferecendo um sabor genuíno que só a nossa cordilheira pode entregar.",
    "cocina.imgalt": "Cultivando nossa horta em Curarrehue",
    "cocina.ing.titulo": "Ingredientes de coleta",
    "cocina.p1": "Digüeñes",
    "cocina.p1d": "O digüeñe (<em>Cyttaria espinosae</em>) é um cogumelo silvestre comestível nativo que cresce de forma parasitária nos galhos dos carvalhos chilenos (hualles). É colhido à mão entre setembro e outubro. Na gastronomia destaca-se pela textura esponjosa e sabor suave, brilhando fresco em saladas, pebres e empanadas.",
    "cocina.p2": "Nalca",
    "cocina.p2d": "A nalca (<em>Gunnera tinctoria</em>) é uma planta nativa gigante cujo talo comestível (pecíolo) se destaca pelo sabor ácido e refrescante. Cresce silvestre em áreas úmidas, ravinas e margens de cursos d'água, sendo colhida principalmente entre setembro e novembro. Na gastronomia destaca-se pela textura fibrosa e frescor ácido devido ao alto teor de água, usada crua em saladas, pebres e sucos.",
    "cocina.p3": "Changle",
    "cocina.p3d": "O changle (<em>Ramaria flava</em>) é um cogumelo silvestre comestível, conhecido pela forma ramificada semelhante a um coral e pelos tons amarelos. Cresce sob as folhas úmidas dos bosques nativos de hualles, carvalhos e coihues, sendo colhido principalmente entre abril e maio. Na gastronomia destaca-se pela textura carnuda e sabor terroso, sobressaindo em empanadas, ensopados, salteados, caldos, sopas e como saboroso acompanhamento para carnes.",
    "cocina.p4": "Murta",
    "cocina.p4d": "A murta ou murtilla (<em>Ugni molinae</em>) é um pequeno fruto silvestre comestível nativo, conhecido pelo intenso aroma doce e pela cor avermelhada.",
    "cocina.btn": "Consultar pelo WhatsApp",
    "traslados.tag": "Serviços",
    "traslados.titulo": "Traslados de táxi e 4x4",
    "traslados.texto1": "Com <strong>35 anos de serviço</strong> na comuna de Curarrehue, somos um dos primeiros táxis e serviços de traslado da região. Temos táxi para as viagens do dia a dia e um veículo <strong>4x4</strong> para chegar a áreas rurais, estradas de montanha e atrações de difícil acesso.",
    "traslados.texto2": "Segurança e confiança de quem percorre cada caminho de Curarrehue há mais de três décadas.",
    "traslados.p1": "Táxi",
    "traslados.p1d": "Viagens confortáveis dentro da comuna e para cidades próximas.",
    "traslados.p2": "Veículo 4x4",
    "traslados.p2d": "Ideal para estradas rurais, cascalho, neve e áreas de montanha.",
    "traslados.p3": "Sugestões de passeio",
    "traslados.p3d": "Sugerimos e levamos você a termas, cachoeiras, parques e outras atrações da região.",
    "traslados.p4": "Segurança e confiança",
    "traslados.p4d": "35 anos levando moradores e visitantes da comuna.",
    "traslados.btn": "Combinar um traslado pelo WhatsApp",
    "traslados.imgalt": "Nosso veículo de traslados em Curarrehue",
    "nav.reservar": "Consultar ou reservar",

    /* ---------- HERO ---------- */
    "hero.ubi": "Curarrehue · Região da Araucanía · Chile",
    "hero.titulo": "CUPAL: um lugar para desfrutar",
    "hero.subtitulo": "Restaurante em Curarrehue. Venha desfrutar de uma boa experiência gastronômica em um ambiente acolhedor.",
    "hero.carta": "Ver o cardápio",
    "hero.cocina": "Cozinha de coleta",
    "hero.atractivos": "Atrativos turísticos",
    "hero.servicios": "Serviços locais",
    "highlight.cafeg": "Café de grão",
    "highlight.cerveza": "Cerveja artesanal & Drinks",
    "highlight.cocinachilena": "Cozinha tradicional chilena",
    "highlight.recoleccion": "Cozinha de coleta",
    "highlight.pizzas": "Pizzas artesanais",
    "highlight.empanadas": "Empanadas",
    "highlight.cervezas": "Cervejas artesanais",

    /* ---------- BIENVENIDA ---------- */
    "welcome.tag": "Bem-vindos",
    "welcome.titulo": "Bem-vindo ao CUPAL",
    "welcome.lead": "Um ponto de encontro em Curarrehue pensado para fazer uma pausa, compartilhar e desfrutar dos melhores sabores da cordilheira.",
    "welcome.texto1": "<strong>CUPAL</strong> é um restaurante localizado no ambiente natural da Região da Araucanía, concebido para quem aprecia boa comida, café bem preparado e um espaço confortável para relaxar.",
    "welcome.texto2": "Seja para começar o dia com um café quente e um café da manhã reforçado, ou compartilhar um almoço, uma pizza com amigos ou uma cerveja ao pôr do sol, no CUPAL esperamos você com as portas abertas e o calor do sul.",
    "welcome.cafes": "Cafés e infusões",
    "welcome.cafesdesc": "Variedade de preparações quentes e opções para acompanhar.",
    "welcome.btn": "Conheça nossos favoritos",

    /* ---------- MÁS VENDIDOS ---------- */
    "bestsellers.tag": "Favoritos da casa",
    "bestsellers.titulo": "Os Mais Vendidos",
    "bestsellers.subtitulo": "Os pratos que mais agradam quem nos visita no CUPAL.",
    "bestsellers.vercarta": "Ver o cardápio completo",
    "bestsellers.reservar": "Gostaria de reservar uma mesa?",
    "pet.tag": "Pet friendly",
    "pet.titulo": "Seu pet também é bem-vindo",
    "pet.subtitulo": "No CUPAL somos pet friendly: venha aproveitar com seu cachorro, aqui sempre há um lugar para ele.",
    "pet.prev": "Foto anterior",
    "pet.next": "Próxima foto",
    "pet.imgalt": "Cachorro aproveitando o CUPAL, restaurante pet friendly",
    "menu.faltaimagen": "Falta imagem",

    /* ---------- TURISMO ---------- */
    "tourism.tag": "Explore a região",
    "tourism.titulo": "Atrativos Turísticos e Serviços Locais",
    "tourism.subtitulo": "Curarrehue é a porta de entrada para a cordilheira. Aqui deixamos onde se hospedar e o que visitar para aproveitar ao máximo sua viagem.",
    "tourism.quevisitar": "O que visitar",
    "lodging.titulo": "Lugares para se hospedar",
    "tourism.dondealojar": "Onde se hospedar / Serviços locais",
    "tourism.notice": "<strong>Informações de referência.</strong> Horários, valores e disponibilidade podem mudar; confirme diretamente com cada serviço antes de sua visita. Precisa de uma recomendação? Escreva para nós e orientaremos.",
    "tourism.btn": "Pedir recomendação",

    /* ---------- NOSOTROS ---------- */
    "about.tag": "Sobre nós",
    "about.titulo": "Conheça o CUPAL",
    "about.texto1": "<strong>CUPAL</strong> nasceu em Curarrehue com o desejo de criar um espaço onde o calor da montanha e o bom sabor se unam em cada visita.",
    "about.texto2": "Somos um restaurante pensado para acolher moradores da comuna, famílias e viajantes que percorrem a bela Região da Araucanía. Nosso compromisso é oferecer atendimento próximo, preparações feitas com carinho e um ambiente onde você sempre se sinta bem-vindo.",
    "about.p1": "Hospitalidade do Sul",
    "about.p1d": "Atendimento amigável, sincero e familiar em cada mesa.",
    "about.p2": "Sabor e Dedicação",
    "about.p2d": "Comida apetitosa, café aromatizado e bebidas frescas.",
    "about.p3": "Espírito Araucanía",
    "about.p3d": "Inspirados nas florestas de araucárias e rios de Curarrehue.",
    "about.p4": "Ponto de Encontro",
    "about.p4d": "O lugar perfeito para se reunir, conversar e celebrar.",

    /* ---------- RESERVAS ---------- */
    "res.tag": "Reservas e Contato",
    "res.titulo": "Consultar ou Reservar Mesa",
    "res.subtitulo": "Planeje sua visita ao CUPAL. Envie sua solicitação e nossa equipe confirmará a disponibilidade diretamente com você pelo WhatsApp.",
    "res.comotitulo": "Como funciona a reserva",
    "res.comotexto": "Para garantir a melhor experiência e um atendimento personalizado, no CUPAL confirmamos cada consulta de forma manual e transparente:",
    "res.paso1": "Preencha o formulário",
    "res.paso1d": "Informe seu nome, número de pessoas, data desejada e horário preferido.",
    "res.paso2": "Envie pelo WhatsApp",
    "res.paso2d": "O sistema criará uma mensagem pronta para enviar diretamente ao CUPAL.",
    "res.paso3": "Confirmação manual",
    "res.paso3d": "Nossa equipe responderá para confirmar a mesa e recebê-lo como você merece.",
    "res.guarantee": "Compromisso de Disponibilidade Real",
    "res.guaranteed": "Não geramos confirmações automáticas sem verificar o local. Assim evitamos esperas ou superlotação.",
    "form.nombre": "Nome completo *",
    "form.nombreph": "Ex: Marcela González",
    "form.telefono": "Telefone ou WhatsApp *",
    "form.telefonoph": "Ex: +56 9 1234 5678",
    "form.personas": "Quantidade de convidados *",
    "form.personasph": "Selecione pessoas...",
    "form.fecha": "Data desejada *",
    "form.horario": "Horário preferido de chegada *",
    "form.horarioph": "Selecione um horário aproximado...",
    "form.mensaje": "Mensagem ou solicitação especial (opcional)",
    "form.mensajeph": "Está comemorando um aniversário? Prefere varanda ou interior? Escreva aqui...",
    "form.enviar": "Consultar disponibilidade pelo WhatsApp",
    "form.nota": "Ao apertar o botão, o WhatsApp será aberto com a mensagem estruturada para que você envie diretamente ao CUPAL.",
    "form.error": "Por favor, preencha os campos obrigatórios do formulário.",
    "form.exito": "Gerando sua mensagem! Abrindo o WhatsApp para enviar a consulta diretamente ao CUPAL...",

    /* ---------- CONTACTO ---------- */
    "contact.tag": "Nos encontre",
    "contact.titulo": "Localização e Horários",
    "contact.subtitulo": "Visite-nos em Curarrehue e desfrute de uma experiência gastronômica única na cordilheira.",
    "contact.direccion": "Endereço",
    "contact.horarios": "Horário sujeito a mudanças sazonais",
    "contact.horariosd": "Os horários de atendimento podem variar de acordo com a estação. Consulte-os diretamente no Google Maps para confirmar a disponibilidade antes de sua visita.",
    "contact.contacto": "Contato",
    "contact.wa": "WhatsApp e ligações:",
    "contact.wad": "Consultas e reservas manuais diretamente através do nosso canal oficial.",
    "contact.mapabtn": "Abrir no Google Maps",
    "contact.wabtn": "Falar pelo WhatsApp",

    /* ---------- SOCIALES ---------- */
    "social.titulo": "Conecte-se com a comunidade do CUPAL",
    "social.texto": "Siga-nos para ficar por dentro dos pratos do dia, promoções locais e novidades em Curarrehue.",
    "social.instagram": "Instagram Oficial",
    "social.facebook": "Facebook Oficial",

    /* ---------- FOOTER ---------- */
    "footer.desc": "Seu ponto de encontro em Curarrehue, Região da Araucanía. Pratos caseiros, pizzas, café e as melhores cervejas artesanais em um ambiente acolhedor.",
    "footer.nav": "Navegação",
    "footer.propuesta": "Nossa Proposta",
    "footer.contacto": "Localização & Contato",
    "footer.direccion": "Curarrehue, Região da Araucanía, Chile",
    "footer.email": "restocupal@gmail.com",
    "footer.copy": "© 2026 <strong>CUPAL Restaurante</strong>. Curarrehue, Região da Araucanía, Chile. Todos os direitos reservados.",
    "footer.creditos": "Site preparado para publicação na Netlify · Otimizado para alta velocidade e dispositivos móveis.",

    /* ---------- COMÚN ---------- */
    "common.inicio": "Início",
    "common.whatsapp": "Dúvidas ou reservas? Fale conosco",
    "common.whatsapparia": "Falar com o CUPAL pelo WhatsApp",
    "lang.aria": "Mudar idioma",
    "nav.menuaria": "Abrir menu de navegação",

    /* ---------- TEXTOS ADICIONALES ---------- */
    "welcome.badge": "Inspirado na natureza e nas tradições de Curarrehue",
    "welcome.imgalt": "Hambúrgueres caseiros com batatas fritas no CUPAL",
    "about.quote": "“Um café quente pela manhã, uma boa conversa à tarde e um brinde ao pôr do sol: isso é o CUPAL.”",
    "about.imgalt": "Fachada do restaurante CUPAL ao pôr do sol em Curarrehue",
    "contact.mapaaria": "Abrir a localização do CUPAL no Google Maps",
    "contact.mapalt": "Mapa de localização do CUPAL em Curarrehue, Araucanía",
    "tourism.contactar": "Contatar",
    "tourism.vermas": "Ver mais",
    "footer.l.masvendidos": "Os mais vendidos",
    "footer.l.turismo": "Turismo e hospedagem",
    "footer.l.reservas": "Reservas e consultas",
    "footer.l.ubicacion": "Localização e horários",
    "footer.l.reservar": "Reservar mesa",

    "form.p1": "1 pessoa",
    "form.p2": "2 pessoas",
    "form.p3": "3 pessoas",
    "form.p4": "4 pessoas",
    "form.p5": "5 pessoas",
    "form.p6": "6 pessoas",
    "form.p7": "7 a 10 pessoas (Grupo)",
    "form.p8": "Mais de 10 pessoas (Grupo grande)",
    "form.h1": "10:30 (Café da manhã / Café)",
    "form.h2": "11:30 (Manhã)",
    "form.h3": "13:00 (Almoço)",
    "form.h4": "14:00 (Almoço)",
    "form.h5": "15:30 (Café)",
    "form.h6": "17:00 (Meio da tarde)",
    "form.h7": "18:30 (Lanche da tarde / Café)",
    "form.h8": "20:00 (Jantar)",
    "form.h9": "21:30 (Noite)",

    "wa.default": "Olá CUPAL! Gostaria de fazer uma pergunta sobre o restaurante.",
    "wa.saludo": "Olá equipe do CUPAL!",
    "wa.intro": "Gostaria de consultar a disponibilidade de mesa para uma reserva:",
    "wa.nombre": "Nome",
    "wa.personas": "Pessoas",
    "wa.fecha": "Data",
    "wa.hora": "Horário preferido",
    "wa.telefono": "Telefone de contato",
    "wa.mensaje": "Mensagem",
    "wa.sinobs": "Sem observações adicionais",
    "wa.cierre": "Vocês têm disponibilidade nesse horário? Fico no aguardo da confirmação. Muito obrigado(a)!"
  }
};

let idiomaActual = "es";

function obtenerIdioma() {
  return idiomaActual;
}

function traducir(clave) {
  const dict = TRANSLATIONS[idiomaActual];
  if (dict && dict[clave]) return dict[clave];
  const def = TRANSLATIONS.es;
  if (def && def[clave]) return def[clave];
  return clave;
}

function claveExiste(clave) {
  const dict = TRANSLATIONS[idiomaActual];
  if (dict && dict[clave]) return true;
  const def = TRANSLATIONS.es;
  if (def && def[clave]) return true;
  return false;
}

function aplicarTraducciones() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const clave = el.getAttribute("data-i18n");
    const traduccion = traducir(clave);
    const tieneHijos = el.querySelector(":scope > *");

    if (tieneHijos) {
      // Contenedores con HTML interno: traducir con innerHTML solo si la clave
      // existe realmente. Así no se destruyen íconos, enlaces ni <span> con
      // estilos por claves inventadas; sus hijos deben llevar su propio
      // data-i18n para traducirse.
      if (!claveExiste(clave)) return;
      el.innerHTML = traduccion;
    } else {
      // Elementos hoja: texto puro, se usa textContent para no romper nada.
      el.textContent = traduccion;
    }
  });

  // Atributos: data-i18n-attr="atributo|clave"  (ej: placeholder|form.nombre)
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    const spec = el.getAttribute("data-i18n-attr");
    const [attr, clave] = spec.split("|");
    if (attr && clave) {
      el.setAttribute(attr, traducir(clave));
    }
  });

  // Actualizar atributo lang del HTML
  document.documentElement.lang = idiomaActual;

  // Marcar el selector visual del idioma activo
  actualizarSelectorIdioma();

  // Dispatch para que otros scripts reaccionen si es necesario
  window.dispatchEvent(new CustomEvent("cupal:idioma-cambiado", { detail: { idioma: idiomaActual } }));
}

function cambiarIdioma(codigo) {
  if (!IDIOMAS_DISPONIBLES[codigo]) return;
  idiomaActual = codigo;
  try { localStorage.setItem("cupal_idioma", codigo); } catch (e) {}
  aplicarTraducciones();
}

function actualizarSelectorIdioma() {
  const btn = document.getElementById("btn-idioma-actual");
  const info = IDIOMAS_DISPONIBLES[idiomaActual];
  // El nombre se oculta por CSS en pantallas pequeñas (queda solo la bandera)
  if (btn) btn.innerHTML = `${info.bandera} <span class="idioma-nombre">${info.nombre}</span>`;
  document.querySelectorAll("#opciones-idiomas [data-lang]").forEach(opt => {
    opt.classList.toggle("active", opt.getAttribute("data-lang") === idiomaActual);
  });
}

// Campo traducido de un objeto de datos (menu-data.js, turismo-data.js):
// usa item[campo_en] / item[campo_pt] si existe; si no, el texto original en español.
function campoTraducido(item, campo) {
  return (idiomaActual !== "es" && item[`${campo}_${idiomaActual}`]) || item[campo];
}

let i18nIniciado = false;

function initI18n() {
  // Prioridad: ?lang=xx en la URL (enlaces hreflang) > idioma guardado > español
  let guardado = null;
  try { guardado = new URLSearchParams(location.search).get("lang") || localStorage.getItem("cupal_idioma"); } catch (e) {}
  idiomaActual = IDIOMAS_DISPONIBLES[guardado] ? guardado : "es";
  aplicarTraducciones();

  // Los listeners del selector se registran una sola vez (antes se duplicaban y el menú no abría)
  if (i18nIniciado) return;
  i18nIniciado = true;

  const selector = document.getElementById("selector-idiomas");
  const opciones = document.getElementById("opciones-idiomas");
  const btnActual = document.getElementById("btn-idioma-actual");
  if (!selector || !opciones || !btnActual) return;

  const abrir = (abierto) => {
    opciones.classList.toggle("open", abierto);
    btnActual.setAttribute("aria-expanded", String(abierto));
  };

  opciones.querySelectorAll("[data-lang]").forEach(opt => {
    opt.addEventListener("click", (e) => {
      e.preventDefault();
      cambiarIdioma(opt.getAttribute("data-lang"));
      abrir(false);
    });
  });

  btnActual.addEventListener("click", (e) => {
    e.stopPropagation();
    abrir(!opciones.classList.contains("open"));
  });

  // Cerrar al hacer clic fuera o con Escape
  document.addEventListener("click", (e) => {
    if (!selector.contains(e.target)) abrir(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") abrir(false);
  });
}

if (typeof window !== "undefined") {
  window.TRANSLATIONS = TRANSLATIONS;
  window.IDIOMAS_DISPONIBLES = IDIOMAS_DISPONIBLES;
  window.obtenerIdioma = obtenerIdioma;
  window.initI18n = initI18n;
  window.cambiarIdioma = cambiarIdioma;
  window.aplicarTraducciones = aplicarTraducciones;
  window.traducir = traducir;
  window.campoTraducido = campoTraducido;
}
