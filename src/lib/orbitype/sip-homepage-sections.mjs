/** Local/mock CMS fixture for Figma frame 3:49; publish to Orbitype after approval. */
const t = (en) => ({ en })
const link = (label, href) => ({ label: t(label), href })
const image = (src, alt) => ({ src, alt: t(alt) })

export const sipHomepageSections = [
  {
    content: {
      brand: t("SIP Coffee Studio"),
      navLinks: [
        link("Menú", "/menu"),
        link("Sucursales", "/sucursales"),
        link("Sobre nosotros", "/nuestro-cafe"),
      ],
      login: link("Iniciar sesión", "/cuenta"),
      kicker: t("SIP COFFEE STUDIO® · SAN LUIS POTOSÍ"),
      titleTop: t("Cafetería"),
      titleBottom: t("de especialidad"),
      description: t(
        "Dos ubicaciones diseñadas para desconectar. Café tostado con cuidado.",
      ),
      actions: [
        link("Pide en línea", "/pedidos"),
        link("Ver sucursales", "/sucursales"),
        link("Ver menú", "/menu"),
      ],
      trust: t("Tostado en San Luis Potosí"),
      image: image("/images/sip/hero.jpg", "Granos de café en tostador"),
    },
    _orbi: { component: "SectionSipHero" },
  },
  {
    content: {
      eyebrow: t("SIP & GO"),
      title: t("Tu SIP, donde estés"),
      description: t(
        "Disfruta de nuestra barra de especialidad directamente en casa u oficina. Empacado con cuidado para conservar temperatura y sabor óptimos.",
      ),
      actions: [
        link("Pedir por DiDi Food", "/pedidos/didi"),
        link("Pedir por Uber Eats", "/pedidos/uber-eats"),
      ],
      note: t("*Sujeto a disponibilidad de cobertura por sucursal."),
    },
    _orbi: { component: "SectionSipOrder" },
  },
  {
    content: {
      eyebrow: t("THE SIP DIFFERENCE"),
      title: t("Hay una historia detrás de cada sorbo"),
      description: t(
        "Trabajamos mano a mano con productores locales e internacionales, asegurando que cada taza tenga un origen ético, un tostado preciso y una extracción intencional.",
      ),
      panels: [
        {
          number: t("01"),
          title: t("Café con trazabilidad"),
          description: t(
            "Sabemos exactamente quién cosechó tus granos, en qué región y bajo qué condiciones de comercio justo.",
          ),
          image: image(
            "/images/sip/difference-01.jpg",
            "Café de origen sobre costales de yute",
          ),
        },
        {
          number: t("02"),
          title: t("Preparación con intención"),
          description: t(
            "Nuestros baristas calibran cada método diariamente para resaltar las notas naturales más sutiles.",
          ),
          image: image(
            "/images/sip/difference-02.jpg",
            "Preparación manual de café",
          ),
        },
        {
          number: t("03"),
          title: t("Dos espacios en San Luis"),
          description: t(
            "Atmósferas pensadas para inspirarte, cobijarte o acompañarte en tus rutinas de enfoque diario.",
          ),
          image: image(
            "/images/sip/difference-03.jpg",
            "Interior luminoso de SIP Coffee Studio",
          ),
        },
      ],
      cta: link("Conoce nuestro café", "/nuestro-cafe"),
    },
    _orbi: { component: "SectionSipValues" },
  },
  {
    content: {
      title: t("Encuentra tu SIP"),
      description: t(
        "Dos espacios pensados para el ritmo de tu día: uno para el movimiento y otro para la conversación.",
      ),
      branches: [
        {
          name: t("SIP WTC"),
          addressLabel: t("Dirección"),
          address: t("Av. Venustiano Carranza #2026, WTC, SLP"),
          hoursLabel: t("Horarios"),
          hours: t(
            "Lunes a Viernes 7:00 AM - 8:00 PM · Sábados 8:00 AM - 4:00 PM",
          ),
          cta: link("Cómo llegar", "/sucursales/wtc"),
          image: image("/images/sip/branch-wtc.jpg", "Sucursal SIP WTC"),
        },
        {
          name: t("SIP Pedregal"),
          addressLabel: t("Dirección"),
          address: t("Camino al Pedregal #415, Lomas, SLP"),
          hoursLabel: t("Horarios"),
          hours: t("Lunes a Domingo 8:00 AM - 9:00 PM"),
          cta: link("Cómo llegar", "/sucursales/pedregal"),
          image: image(
            "/images/sip/branch-pedregal.jpg",
            "Sucursal SIP Pedregal",
          ),
        },
      ],
    },
    _orbi: { component: "SectionSipBranches" },
  },
  {
    content: {
      eyebrow: t("ORIGIN MATTERS"),
      title: t("Sabemos de dónde viene el café"),
      description: t(
        "Cada mes rotamos nuestra oferta de granos de especialidad. Buscamos lotes únicos con perfiles limpios y expresivos, tostados artesanalmente para respetar la identidad de su terruño.",
      ),
      cardTitle: t("Lote Activo de la Semana"),
      badge: t("ESPECIALIDAD"),
      facts: [
        {
          label: t("CAFÉ"),
          status: t("VALIDAR"),
          value: t("Geisha Lavado de Altura"),
        },
        {
          label: t("ORIGEN"),
          status: t("VALIDAR"),
          value: t("Finca El Suspiro, Chiapas"),
        },
        {
          label: t("PROCESO"),
          status: t("VALIDAR"),
          value: t("Doble fermentación anaeróbica"),
        },
        {
          label: t("NOTAS"),
          status: t("VALIDAR"),
          value: t("Jazmín, durazno blanco, té negro y miel silvestre"),
        },
        {
          label: t("TUESTE"),
          status: t("VALIDAR"),
          value: t("Tostado artesanal en San Luis Potosí"),
        },
      ],
      ctaTitle: t("Conoce lo que hay en tu taza"),
      ctaText: t(
        "Descubre la historia detrás de cada lote y el proceso de tostado.",
      ),
      image: image(
        "/images/sip/coffee-origin.jpg",
        "Finca cafetalera entre montañas",
      ),
    },
    _orbi: { component: "SectionSipCoffee" },
  },
  {
    content: {
      eyebrow: t("THE MENU"),
      title: t("Menú: algo para cada momento del día."),
      items: [
        {
          title: t("Coffee"),
          description: t(
            "De la consistencia de un Flat White clásico al balance perfecto de un Latte frío.",
          ),
          image: image(
            "/images/sip/menu-coffee.jpg",
            "Taza de café con latte art",
          ),
        },
        {
          title: t("Brew Bar"),
          description: t(
            "Métodos de extracción artesanal (V60, Chemex, Aeropress) calibrados para revelar el origen.",
          ),
          image: image(
            "/images/sip/menu-brew-bar.jpg",
            "Preparación en brew bar",
          ),
        },
        {
          title: t("SIP Signatures"),
          description: t(
            "Bebidas insignia de temporada diseñadas de forma exclusiva por nuestro equipo de baristas.",
          ),
          image: image(
            "/images/sip/menu-signatures.jpg",
            "Bebida fría de la casa",
          ),
        },
        {
          title: t("Food"),
          description: t(
            "Tostados en masa madre, repostería horneada diariamente y complementos salados.",
          ),
          image: image("/images/sip/menu-food.jpg", "Tostada con vegetales"),
        },
      ],
      actions: [
        link("Ver menú (PDF)", "/menu.pdf"),
        link("Pide en línea", "/pedidos"),
      ],
    },
    _orbi: { component: "SectionSipMenu" },
  },
  {
    content: {
      title: t("Un espacio para estar, no solo para pasar."),
      description: t(
        "Diseñamos nuestras sucursales para ser refugios del bullicio cotidiano. Equipados con internet de alta velocidad, acústica cuidada, sillería ergonómica y plantas vivas que respiran contigo.",
      ),
      quote: t('"Ven por el café. Quédate por el momento."'),
      cta: link("Ver sucursales", "/sucursales"),
      image: image(
        "/images/sip/safe-space.jpg",
        "Interior cálido de SIP Coffee Studio",
      ),
    },
    _orbi: { component: "SectionSipSafeSpace" },
  },
  {
    content: {
      eyebrow: t("BEYOND COFFEE"),
      title: t("El café también es un punto de encuentro."),
      items: [
        {
          eyebrow: t("MÚSICA & RITUAL"),
          title: t("Música & Ritual"),
          description: t(
            "Un espacio de co-creación musical dominical donde compartimos vinilos, sets tranquilos y vertidos experimentales.",
          ),
        },
        {
          eyebrow: t("APRENDIZAJE"),
          title: t("Aprendizaje"),
          description: t(
            "Clases magistrales de calibración en casa, copas de cata ciega y talleres prácticos de arte latte.",
          ),
        },
        {
          eyebrow: t("DISEÑO LOCAL"),
          title: t("Diseño Local"),
          description: t(
            "Buscamos constantemente ilustradores, ceramistas, poetas y marcas aliadas de SLP para vestir nuestros muros y mesas.",
          ),
        },
      ],
      actions: [
        link("Ver la comunidad SIP", "/comunidad"),
        link("Proponer una colaboración", "/comunidad/colaborar"),
      ],
    },
    _orbi: { component: "SectionSipCommunity" },
  },
  {
    content: {
      title: t("Visítanos: nuestras dos cafeterías en San Luis Potosí"),
      locations: [
        {
          name: t("SIP WTC"),
          address: t("Av. Venustiano Carranza #2026, WTC, San Luis Potosí"),
          hours: t(
            "Lunes a Viernes 7:00 AM - 8:00 PM · Sábados 8:00 AM - 4:00 PM",
          ),
          cta: link("Cómo llegar", "/sucursales/wtc"),
          image: image(
            "/images/sip/map-wtc.jpg",
            "Mapa de la ubicación SIP WTC",
          ),
        },
        {
          name: t("SIP Pedregal"),
          address: t("Camino al Pedregal #415, Lomas, San Luis Potosí"),
          hours: t("Lunes a Domingo 8:00 AM - 9:00 PM"),
          cta: link("Cómo llegar", "/sucursales/pedregal"),
          image: image(
            "/images/sip/map-pedregal.jpg",
            "Mapa de la ubicación SIP Pedregal",
          ),
        },
      ],
    },
    _orbi: { component: "SectionSipLocations" },
  },
  {
    content: {
      title: t("Preguntas frecuentes sobre SIP"),
      questions: [
        t("¿Dónde se encuentran ubicados?"),
        t("¿Qué define a un café de especialidad?"),
        t("¿Tienen servicio de entrega a domicilio?"),
        t("¿Puedo pedir en barra si no tengo conocimientos de café?"),
        t("¿Dónde puedo consultar el menú completo en PDF?"),
      ],
    },
    _orbi: { component: "SectionSipFaq" },
  },
  {
    content: {
      eyebrow: t("WANNA GRAB A SIP?"),
      title: t("Tu próxima taza está más cerca de lo que crees."),
      actions: [
        link("Pide en línea", "/pedidos"),
        link("Ver sucursales", "/sucursales"),
        link("Ver menú PDF", "/menu.pdf"),
      ],
    },
    _orbi: { component: "SectionSipClosing" },
  },
  {
    content: {
      brand: t("Sip."),
      eyebrow: t("CAFETERÍA DE ESPECIALIDAD"),
      description: t(
        "San Luis Potosí, México. Espacios honestos y café de especialidad preparado con intención.",
      ),
      columns: [
        {
          title: t("SIP WTC"),
          lines: [
            t("DIR: V. Carranza #2026, WTC [VALIDAR]"),
            t("HRS: Lun-Vie 7-8 · Sáb 8-4 [VALIDAR]"),
          ],
          links: [],
        },
        {
          title: t("SIP Pedregal"),
          lines: [
            t("DIR: C. al Pedregal #415 [VALIDAR]"),
            t("HRS: Lun-Dom 8-9 [VALIDAR]"),
          ],
          links: [],
        },
        {
          title: t("Contacto"),
          lines: [
            t("WhatsApp: +52 444 123 4567 [VALIDAR]"),
            t("hola@sipcoffeestudio.com [VALIDAR]"),
          ],
          links: [link("@sipcoffeestudio", "/instagram")],
        },
      ],
      legal: t(
        "SIP COFFEE STUDIO® · Todos los derechos reservados · San Luis Potosí, México · Copyright 2026.",
      ),
      legalLinks: [
        link("Términos de servicio", "/terminos"),
        link("Aviso de privacidad", "/privacidad"),
        link("Cookies", "/cookies"),
      ],
    },
    _orbi: { component: "SectionSipFooter" },
  },
]
