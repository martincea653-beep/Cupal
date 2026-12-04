/**
 * DATOS DE TURISMO Y SERVICIOS LOCALES
 * ====================================================
 * Listado entregado por el cliente (ATRACTIVOS.docx), en su mismo orden de prioridad.
 * Edita este archivo para agregar, quitar o reordenar tarjetas. No hace falta tocar el HTML.
 *
 * Campos de cada tarjeta:
 *   nombre       (obligatorio)
 *   etiqueta     texto corto sobre el título (+ etiqueta_en / etiqueta_pt)
 *   descripcion  frase breve (opcional)
 *   icono        clase de Font Awesome, ej: "fas fa-tree"
 *   dato         línea inferior (opcional)
 *   imagen       ruta de foto, ej: "assets/img/turismo/panqui.jpg" (opcional)
 *   web          enlace; si existe, toda la tarjeta lo abre en una pestaña nueva
 *   whatsapp     número con código país, sin + ni espacios (opcional, solo si no hay web)
 */

const TURISMO_ATRACTIVOS = [
  {
    "nombre": "Aldea Intercultural Trawupeyum - Museo Mapuche y Sendero Natural",
    "etiqueta": "Atractivo urbano y sendero",
    "etiqueta_en": "Urban attraction & trail",
    "etiqueta_pt": "Atrativo urbano e trilha",
    "icono": "fas fa-person-hiking",
    "web": "https://maps.app.goo.gl/ma1joxW9FgDkroAp8",
    "imagen": "assets/img/turismo/01-aldea-intercultural-trawupeyum-museo-map.jpg"
  },
  {
    "nombre": "Biblioteca Pública Municipal Curarrehue",
    "etiqueta": "Atractivo urbano",
    "etiqueta_en": "Urban attraction",
    "etiqueta_pt": "Atrativo urbano",
    "icono": "fas fa-landmark",
    "web": "https://www.instagram.com/bibliotecacurarrehue/",
    "imagen": "assets/img/turismo/02-biblioteca-publica-municipal-curarrehue.jpg"
  },
  {
    "nombre": "Espacio Arte Ko Panqui - Centro de Exhibición y Residencia Artística",
    "etiqueta": "Centro cultural",
    "etiqueta_en": "Cultural center",
    "etiqueta_pt": "Centro cultural",
    "icono": "fas fa-palette",
    "web": "https://espacioartekopanqui.cl/",
    "imagen": "assets/img/turismo/espacio-arte-ko-panqui.jpg"
  },
  {
    "nombre": "Capilla San Francisco de Carén",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/N1ygaVSX8D6GrrCS7",
    "imagen": "assets/img/turismo/03-capilla-san-francisco-de-caren.jpg"
  },
  {
    "nombre": "Granja Educativa Paula Alto",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://www.turismocurarrehue.cl/servicio/puala-granja-educativa",
    "imagen": "assets/img/turismo/04-granja-educativa-paula-alto.jpg"
  },
  {
    "nombre": "Expo Arte Curarrehue",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://www.turismocurarrehue.cl/servicio/expo-arte-curarrehue",
    "imagen": "assets/img/turismo/05-expo-arte-curarrehue.jpg"
  },
  {
    "nombre": "Cooperativa Zomo Ngen",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://www.turismocurarrehue.cl/servicio/cooperativa-zomo-ngen",
    "imagen": "assets/img/turismo/06-cooperativa-zomo-ngen.jpg"
  },
  {
    "nombre": "Nudos del Sur",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://www.nudosdelsur.cl/",
    "imagen": "assets/img/turismo/07-nudos-del-sur.jpg"
  },
  {
    "nombre": "Telares Juanita Becerra",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://share.google/nUMlco1MoAFTVfmqo",
    "imagen": "assets/img/turismo/08-telares-juanita-becerra.jpg"
  },
  {
    "nombre": "Artesanía Rústica Curarrehue",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://share.google/wkIlZqeTLzyAO5P4L",
    "imagen": "assets/img/turismo/09-artesania-rustica-curarrehue.jpg"
  },
  {
    "nombre": "Artesanía Quinchahue",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://maps.app.goo.gl/KdZJyoiZqaTNDa8o8",
    "imagen": "assets/img/turismo/10-artesania-quinchahue.jpg"
  },
  {
    "nombre": "Granja Chankin Trankurra",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://www.turismocurarrehue.cl/servicio/granja-chankin-trankurra",
    "imagen": "assets/img/turismo/11-granja-chankin-trankurra.jpg"
  },
  {
    "nombre": "Colmenares Trankurra",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://kutralkura.cl/servicios/colmenares-trankurra?lang=",
    "imagen": "assets/img/turismo/12-colmenares-trankurra.jpg"
  },
  {
    "nombre": "Cervecería Puesco",
    "etiqueta": "Mercado local",
    "etiqueta_en": "Local market",
    "etiqueta_pt": "Mercado local",
    "icono": "fas fa-store",
    "web": "https://share.google/4V2oxjsbKC4IO7UKK",
    "imagen": "assets/img/turismo/13-cerveceria-puesco.jpg"
  },
  {
    "nombre": "Kayak Maichin",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://share.google/jMTRvXsUh9PooAZvr",
    "imagen": "assets/img/turismo/14-kayak-maichin.jpg"
  },
  {
    "nombre": "Kurarrewe Kayak",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://www.instagram.com/kurarrewekayak/",
    "imagen": "assets/img/turismo/15-kurarrewe-kayak.jpg"
  },
  {
    "nombre": "Canopy Vias de Montaña",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://share.google/6YqLSNHRYG9ca7X9b",
    "imagen": "assets/img/turismo/16-canopy-vias-de-montana.jpg"
  },
  {
    "nombre": "Arborismo Curarrehue",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://arborismocurarrehue.cl/",
    "imagen": "assets/img/turismo/17-arborismo-curarrehue.jpg"
  },
  {
    "nombre": "Cabalgatas Curipillan",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://www.turismocurarrehue.cl/servicio/cabalgatas-curipillan",
    "imagen": "assets/img/turismo/18-cabalgatas-curipillan.jpg"
  },
  {
    "nombre": "Cabalgatas Catripulli",
    "etiqueta": "Deporte aventura",
    "etiqueta_en": "Adventure sports",
    "etiqueta_pt": "Esporte de aventura",
    "icono": "fas fa-person-hiking",
    "web": "https://www.turismocurarrehue.cl/servicio/cabalgatas-catripulli",
    "imagen": "assets/img/turismo/19-cabalgatas-catripulli.jpg"
  },
  {
    "nombre": "Mirador Chiguaihue",
    "etiqueta": "Atractivo urbano y sendero",
    "etiqueta_en": "Urban attraction & trail",
    "etiqueta_pt": "Atrativo urbano e trilha",
    "icono": "fas fa-person-hiking",
    "web": "https://www.turismocurarrehue.cl/servicio/mirador-chiguaihue",
    "imagen": "assets/img/turismo/20-mirador-chiguaihue.jpg"
  },
  {
    "nombre": "Laguna Careau",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://www.google.com/maps/place/Laguna+Careau/@-39.3623288,-71.5771578,872m/data=!3m2!1e3!4b1!4m6!3m5!1s0x96139779d52a8a9d:0x6ba9fd51a2316a9b!8m2!3d-39.3623288!4d-71.5745829!16s%2Fg%2F11tsdvb603?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
    "imagen": "assets/img/turismo/21-laguna-careau.jpg"
  },
  {
    "nombre": "Saltos Maichín",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://www.instagram.com/saltosmaichin/",
    "imagen": "assets/img/turismo/23-saltos-maichin.jpg"
  },
  {
    "nombre": "Pocolpen Aventura / Saltos y Expediciones",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://www.pocolpen.cl/?srsltid=AY6E960ltz2v1tn_-lIdwXElFCuPP6CexbvBAHc3DPHz_CQdJTInQz9T",
    "imagen": "assets/img/turismo/24-pocolpen-aventura-saltos-y-expediciones.jpg"
  },
  {
    "nombre": "Cuevas Volcan Lanin / Solo con guía autorizado",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://es.wikiloc.com/rutas-senderismo/cuevas-del-lanin-35126456",
    "imagen": "assets/img/turismo/25-cuevas-volcan-lanin-solo-con-guia-autori.jpg"
  },
  {
    "nombre": "Saltos y Carverna Carén / Camping",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://www.instagram.com/saltos_caren/?hl=es",
    "imagen": "assets/img/turismo/26-saltos-y-carverna-caren-camping.jpg"
  },
  {
    "nombre": "Saltos Malalco / Centro Turístico",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/0DOPP211PxvU4kFC3",
    "imagen": "assets/img/turismo/27-saltos-malalco-centro-turistico.jpg"
  },
  {
    "nombre": "Saltos el Encanto de Relicura",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/kNJpkuZ6oFoYMjl0j",
    "imagen": "assets/img/turismo/28-saltos-el-encanto-de-relicura.jpg"
  },
  {
    "nombre": "Termas de Panqui",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "imagen": "assets/img/turismo/29-termas-de-panqui.jpg"
  },
  {
    "nombre": "Termas Arrekolawen",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://share.google/zUUAH3fXirAT3qtUd",
    "imagen": "assets/img/turismo/30-termas-arrekolawen.jpg"
  },
  {
    "nombre": "Termas el Recuerdo de Ancamil",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://www.turismocurarrehue.cl/servicio/termas-el-recuerdo-de-ancamil",
    "imagen": "assets/img/turismo/31-termas-el-recuerdo-de-ancamil.jpg"
  },
  {
    "nombre": "Termas Angostura",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://share.google/vjm2RNv19JUZ5RoO5",
    "imagen": "assets/img/turismo/32-termas-angostura.jpg"
  },
  {
    "nombre": "Termas Rio Blanco",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://www.instagram.com/ecotermasrioblanco/?hl=es",
    "imagen": "assets/img/turismo/33-termas-rio-blanco.jpg"
  },
  {
    "nombre": "Masajes Rukalawen",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://share.google/bESqEmgoiWE1EmVb8",
    "imagen": "assets/img/turismo/34-masajes-rukalawen.jpg"
  },
  {
    "nombre": "Lemukufun",
    "etiqueta": "Bienestar",
    "etiqueta_en": "Wellness",
    "etiqueta_pt": "Bem-estar",
    "icono": "fas fa-spa",
    "web": "https://www.turismocurarrehue.cl/servicio/lemukufun",
    "imagen": "assets/img/turismo/35-lemukufun.jpg"
  },
  {
    "nombre": "Lago Quillelhue / Sendero Fauna",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/kDDHtdNqjYXxMe5A6",
    "imagen": "assets/img/turismo/36-lago-quillelhue-sendero-fauna.jpg"
  },
  {
    "nombre": "Laguna Escondida / Circuito Sendero Lagos Andinos",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/gLT5pDbzUCKvpLNnT",
    "imagen": "assets/img/turismo/37-laguna-escondida-circuito-sendero-lagos-.jpg"
  },
  {
    "nombre": "Laguna Huinfiuca / Circuito Sendero Lagos Andinos",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/6iRG4Gvbhh39Vn73u",
    "imagen": "assets/img/turismo/38-laguna-huinfiuca-circuito-sendero-lagos-.jpg"
  },
  {
    "nombre": "Laguna Verde / Circuito Sendero Lagos Andinos",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/dOTxxZlDt6eM4cMtt",
    "imagen": "assets/img/turismo/39-laguna-verde-circuito-sendero-lagos-andi.jpg"
  },
  {
    "nombre": "Laguna Avutardas",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/QKVf3PCPJDshXQPx7",
    "imagen": "assets/img/turismo/40-laguna-avutardas.jpg"
  },
  {
    "nombre": "Laguna Blanca",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/UsYusaGjUDiA3RpC8",
    "imagen": "assets/img/turismo/41-laguna-blanca.jpg"
  },
  {
    "nombre": "Laguna Alicia",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://www.andeshandbook.org/senderismo/ruta/770/laguna_alicia",
    "imagen": "assets/img/turismo/42-laguna-alicia.jpg"
  },
  {
    "nombre": "Laguna Hualalafquen",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://share.google/3RFheCHQhEHFEyhY6",
    "imagen": "assets/img/turismo/43-laguna-hualalafquen.jpg"
  },
  {
    "nombre": "Laguna Huesquefilo",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/r8tDtnJ4XqEstXUs7",
    "imagen": "assets/img/turismo/44-laguna-huesquefilo.jpg"
  },
  {
    "nombre": "Laguna Isolde",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/3ZeUoLd3vhCi3LAt7",
    "imagen": "assets/img/turismo/45-laguna-isolde.jpg"
  },
  {
    "nombre": "Laguna Cochor",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/MmTJUKsP9jEsq9tk9",
    "imagen": "assets/img/turismo/46-laguna-cochor.jpg"
  },
  {
    "nombre": "Laguna Yalmahuida",
    "etiqueta": "Atractivo turístico",
    "etiqueta_en": "Tourist attraction",
    "etiqueta_pt": "Atrativo turístico",
    "icono": "fas fa-mountain",
    "web": "https://maps.app.goo.gl/JR7XXW1Gho8RaM2M9",
    "imagen": "assets/img/turismo/47-laguna-yalmahuida.jpg"
  }
];

const TURISMO_ALOJAMIENTOS = [
  {
    "nombre": "Cabañas Corazon de Panki",
    "etiqueta": "Cabañas",
    "etiqueta_en": "Cabins",
    "etiqueta_pt": "Cabanas",
    "icono": "fas fa-house-chimney",
    "web": "https://corazondepanki.cl/",
    "imagen": "assets/img/turismo/48-cabanas-corazon-de-panki.jpg"
  },
  {
    "nombre": "Hostal Rock Water",
    "etiqueta": "Hostal",
    "etiqueta_en": "Hostel",
    "etiqueta_pt": "Hostel",
    "icono": "fas fa-bed",
    "web": "https://www.instagram.com/hostal.rock.water/",
    "imagen": "assets/img/turismo/49-hostal-rock-water.jpg"
  },
  {
    "nombre": "Cabañas Borde Río",
    "etiqueta": "Cabañas",
    "etiqueta_en": "Cabins",
    "etiqueta_pt": "Cabanas",
    "icono": "fas fa-house-chimney",
    "web": "https://www.turismocurarrehue.cl/servicio/cabanas-y-restaurant-borderio",
    "imagen": "assets/img/turismo/50-cabanas-borde-rio.jpg"
  },
  {
    "nombre": "Corral del Agua",
    "etiqueta": "Alojamiento",
    "etiqueta_en": "Accommodation",
    "etiqueta_pt": "Hospedagem",
    "icono": "fas fa-house",
    "web": "https://corraldelagua.cl/",
    "imagen": "assets/img/turismo/51-corral-del-agua.jpg"
  },
  {
    "nombre": "Eco Lodge Valle Aloncura",
    "etiqueta": "Lodge",
    "etiqueta_en": "Lodge",
    "etiqueta_pt": "Lodge",
    "icono": "fas fa-house",
    "web": "https://vallealoncura.cl/",
    "imagen": "assets/img/turismo/52-eco-lodge-valle-aloncura.jpg"
  },
  {
    "nombre": "Lodge Entre Arrayanes",
    "etiqueta": "Lodge",
    "etiqueta_en": "Lodge",
    "etiqueta_pt": "Lodge",
    "icono": "fas fa-house",
    "web": "https://entrearrayanes.cl/",
    "imagen": "assets/img/turismo/53-lodge-entre-arrayanes.jpg"
  },
  {
    "nombre": "Hospedaje y Cabañas Puala Bajo",
    "etiqueta": "Hospedaje",
    "etiqueta_en": "Guesthouse",
    "etiqueta_pt": "Pousada",
    "icono": "fas fa-bed",
    "web": "https://maps.app.goo.gl/rUDDP7mkzxfV5Sov8",
    "imagen": "assets/img/turismo/54-hospedaje-y-cabanas-puala-bajo.jpg"
  },
  {
    "nombre": "Hospedaje La Mami",
    "etiqueta": "Hospedaje",
    "etiqueta_en": "Guesthouse",
    "etiqueta_pt": "Pousada",
    "icono": "fas fa-bed",
    "web": "https://share.google/zVc00qmgGKJL2Ect3",
    "imagen": "assets/img/turismo/55-hospedaje-la-mami.jpg"
  },
  {
    "nombre": "Hospedaje la Palmera",
    "etiqueta": "Hospedaje",
    "etiqueta_en": "Guesthouse",
    "etiqueta_pt": "Pousada",
    "icono": "fas fa-bed",
    "web": "https://mapcarta.com/es/N4091322303",
    "imagen": "assets/img/turismo/56-hospedaje-la-palmera.jpg"
  },
  {
    "nombre": "Cabañas Ocampo",
    "etiqueta": "Cabañas",
    "etiqueta_en": "Cabins",
    "etiqueta_pt": "Cabanas",
    "icono": "fas fa-house-chimney",
    "web": "https://www.instagram.com/cabanasocampocurarrehue/",
    "imagen": "assets/img/turismo/57-cabanas-ocampo.jpg"
  },
  {
    "nombre": "Hostal Quechupehuen",
    "etiqueta": "Hostal",
    "etiqueta_en": "Hostel",
    "etiqueta_pt": "Hostel",
    "icono": "fas fa-bed",
    "web": "https://share.google/q7jQmE0c5yRwPwDjA",
    "imagen": "assets/img/turismo/58-hostal-quechupehuen.jpg"
  },
  {
    "nombre": "Lodge Kila Tai Tai",
    "etiqueta": "Lodge",
    "etiqueta_en": "Lodge",
    "etiqueta_pt": "Lodge",
    "icono": "fas fa-house",
    "web": "https://www.kilataitai.com/",
    "imagen": "assets/img/turismo/59-lodge-kila-tai-tai.jpg"
  },
  {
    "nombre": "Camping Altitud 390",
    "etiqueta": "Camping",
    "etiqueta_en": "Camping",
    "etiqueta_pt": "Camping",
    "icono": "fas fa-campground",
    "web": "https://maps.app.goo.gl/xefU7xkocAV3aHGX9",
    "imagen": "assets/img/turismo/60-camping-altitud-390.jpg"
  },
  {
    "nombre": "Camping Karuko",
    "etiqueta": "Camping",
    "etiqueta_en": "Camping",
    "etiqueta_pt": "Camping",
    "icono": "fas fa-campground",
    "web": "https://share.google/7k5IBz5xnSNhIqv1H",
    "imagen": "assets/img/turismo/61-camping-karuko.jpg"
  }
];
