// ═════════════════════════════════════════════════════════════
//  COPIA DE SEGURIDAD DEL CONTENIDO
//  El contenido de verdad está en la hoja de Google
//  «Contenido de crisvillarreal.com». Lo que cambies allí sale en la web.
//  Este archivo solo se usa si la hoja no responde, y se copia solo
//  de la hoja cada día: no hace falta tocarlo.
// ═════════════════════════════════════════════════════════════

const AHORA = [
  {
    "mostrar": true,
    "es": "Aceptando encargos: diseños de Figma a web y landings para negocios.",
    "en": "Taking on work: Figma designs to websites, and landing pages for small businesses."
  },
  {
    "mostrar": true,
    "es": "Todo por escrito, por correo o por Fiverr. Respondo en menos de 24 horas.",
    "en": "Everything in writing, by email or on Fiverr. I reply within 24 hours."
  }
];

const SERVICIOS = [
  {
    "mostrar": true,
    "estado": "Disponible",
    "nombre": {
      "es": "Pasar tu diseño de Figma, XD o PSD a web",
      "en": "Figma, XD or PSD to responsive HTML and CSS"
    },
    "resumen": {
      "es": "Tienes el diseño hecho en Figma, XD o Photoshop y necesitas que funcione en el navegador. Lo maqueto igual que el diseño y adaptado al móvil.",
      "en": "You have the design in Figma, XD or Photoshop and need it working in the browser. I build it to match the design, mobile included."
    },
    "incluye": [
      {
        "es": "HTML, CSS y JavaScript escritos a mano",
        "en": "Hand-written HTML, CSS and JavaScript"
      },
      {
        "es": "Revisada en móvil, tablet y ordenador",
        "en": "Checked on phone, tablet and desktop"
      },
      {
        "es": "Entrega en 3 días y 2 rondas de cambios",
        "en": "Delivered in 3 days, with 2 rounds of changes"
      },
      {
        "es": "Los archivos ordenados y una guía para publicarla",
        "en": "Tidy files and a guide to publish it"
      }
    ],
    "precio": {
      "es": "Desde 25 €",
      "en": "From $25"
    },
    "fiverr": "https://es.fiverr.com/s/0D9P3Qv"
  },
  {
    "mostrar": true,
    "estado": "Disponible",
    "nombre": {
      "es": "Una landing rápida para tu negocio",
      "en": "A fast landing page for your small business"
    },
    "resumen": {
      "es": "No tienes diseño y quieres una web de una página para tu negocio. Hablamos de lo que necesitas, la diseño y la construyo.",
      "en": "You don't have a design and want a one-page website for your business. We talk about what you need, then I design and build it."
    },
    "incluye": [
      {
        "es": "Diseño hecho para tu negocio, sin plantillas",
        "en": "A design made for your business, no templates"
      },
      {
        "es": "Formulario de contacto que funciona",
        "en": "A contact form that works"
      },
      {
        "es": "Entrega en 5 días y 2 rondas de cambios",
        "en": "Delivered in 5 days, with 2 rounds of changes"
      },
      {
        "es": "Los archivos ordenados y una guía para publicarla",
        "en": "Tidy files and a guide to publish it"
      }
    ],
    "precio": {
      "es": "Desde 80 €",
      "en": "From $80"
    },
    "fiverr": "https://es.fiverr.com/s/9d2Bxdj"
  }
];

const PROYECTOS = [
  {
    "mostrar": true,
    "estado": "Terminado, sin publicar",
    "tipo": "Proyecto propio",
    "nombre": {
      "es": "Panel Hoy",
      "en": ""
    },
    "resumen": {
      "es": "Mi panel de organización en una sola pantalla: bloques de trabajo y entregas del día, un semáforo de gastos con los movimientos del banco, suscripciones y encargos.",
      "en": "My one-screen organisation dashboard: today's work blocks and deadlines, a spending traffic light built from my bank transactions, subscriptions and client jobs. I use it every day on my phone and computer."
    },
    "fecha": "2026",
    "enlace": "https://prueba-panel-ten.vercel.app/",
    "imagen": "assets/proyectos/panel-hoy.png"
  },
  {
    "mostrar": true,
    "estado": "Terminado",
    "tipo": "Concepto de web",
    "nombre": {
      "es": "Ámbar",
      "en": ""
    },
    "resumen": {
      "es": "Pastelería de autor: carta con precios, cómo trabaja el obrador y reservas por WhatsApp.",
      "en": "An artisan pastry shop: priced menu, how the bakery works and bookings over WhatsApp."
    },
    "fecha": "2026",
    "enlace": "https://ambar-pasteleria.vercel.app/",
    "imagen": "assets/proyectos/ambar.jpg"
  },
  {
    "mostrar": true,
    "estado": "Terminado",
    "tipo": "Concepto de web",
    "nombre": {
      "es": "VLC Homes",
      "en": ""
    },
    "resumen": {
      "es": "Inmobiliaria pequeña en Valencia, con buscador de pisos en venta y alquiler y formulario de contacto.",
      "en": "A small estate agency in Valencia, with a search for homes to buy or rent and a contact form."
    },
    "fecha": "2026",
    "enlace": "https://vlc-homes.vercel.app/",
    "imagen": "assets/proyectos/vlc-homes.jpg"
  },
  {
    "mostrar": true,
    "estado": "Terminado",
    "tipo": "Concepto de web",
    "nombre": {
      "es": "Aura Studio",
      "en": ""
    },
    "resumen": {
      "es": "Estudio de fotografía de arquitectura. Casi todo son fotos a pantalla completa.",
      "en": "An architectural photography studio. It's mostly full-screen photos."
    },
    "fecha": "2026",
    "enlace": "https://aura-fotografia.vercel.app/",
    "imagen": "assets/proyectos/aura-studio.jpg"
  },
  {
    "mostrar": true,
    "estado": "Descartado tras validar",
    "tipo": "Proyecto propio",
    "nombre": {
      "es": "Horas de más",
      "en": ""
    },
    "resumen": {
      "es": "Una app para que quien trabaja en hostelería o comercio apunte sus horas extra y sepa cuánto le deben según su convenio.",
      "en": "An app for hospitality and retail workers in Spain to log their extra hours and see what they’re owed under their collective agreement."
    },
    "fecha": "2026",
    "enlace": "https://registro-horas-extra-web.vercel.app/",
    "imagen": "assets/proyectos/horas-de-mas.png"
  },
  {
    "mostrar": true,
    "estado": "Descartado tras validar",
    "tipo": "Proyecto propio",
    "nombre": {
      "es": "A Tiempo",
      "en": ""
    },
    "resumen": {
      "es": "Avisos para que la gente joven que alquila no se quede sin el Bono Alquiler Joven por no enterarse del plazo.",
      "en": "Alerts so young renters in Spain don't miss the youth rent grant because they didn't hear about the deadline."
    },
    "fecha": "2026",
    "enlace": "https://a-tiempo-web.vercel.app/",
    "imagen": "assets/proyectos/a-tiempo.jpg"
  },
  {
    "mostrar": true,
    "estado": "Descartado tras validar",
    "tipo": "Proyecto propio",
    "nombre": {
      "es": "Calendario del alquiler joven",
      "en": "Youth rent calendar"
    },
    "resumen": {
      "es": "En qué punto está la ayuda al alquiler para jóvenes en cada comunidad, con los plazos y los enlaces oficiales.",
      "en": "Where the youth rent grant stands in each Spanish region, with deadlines and official links (in Spanish)."
    },
    "fecha": "2026",
    "enlace": "https://calendario-alquiler-joven.vercel.app/",
    "imagen": "assets/proyectos/calendario.jpg"
  }
];

const BITACORA = [
  {
    "mostrar": true,
    "fecha": "2026-12-14",
    "texto": {
      "es": "Publico Panel Hoy.",
      "en": "\"Panel Hoy\" posted."
    },
    "enlace": "https://prueba-panel-ten.vercel.app/"
  },
  {
    "mostrar": true,
    "fecha": "2026-10-17",
    "texto": {
      "es": "Publico Horas de más con su lista de espera",
      "en": "Launched Horas de más with its waiting list."
    },
    "enlace": "https://registro-horas-extra-web.vercel.app/"
  },
  {
    "mostrar": true,
    "fecha": "2026-10-13",
    "texto": {
      "es": "Estreno esta web.",
      "en": "Launched this website."
    },
    "enlace": ""
  },
  {
    "mostrar": true,
    "fecha": "2026-10-13",
    "texto": {
      "es": "Publico A Tiempo con su lista de espera.",
      "en": "Launched A Tiempo with its waiting list."
    },
    "enlace": "https://a-tiempo-web.vercel.app/"
  },
  {
    "mostrar": true,
    "fecha": "2026-10-12",
    "texto": {
      "es": "Publico el Calendario del alquiler joven.",
      "en": "Published the youth rent calendar."
    },
    "enlace": "https://calendario-alquiler-joven.vercel.app/"
  },
  {
    "mostrar": true,
    "fecha": "2026-09",
    "texto": {
      "es": "Termino tres webs de ejemplo: Ámbar, VLC Homes y Aura Studio.",
      "en": "Finished three sample websites: Ámbar, VLC Homes and Aura Studio."
    },
    "enlace": ""
  }
];

const CONTACTO = {
  "email": "crisvillarrealgarcia@gmail.com",
  "github": "https://github.com/carm-freelance",
  "fiverr": {
    "enlace": "https://es.fiverr.com/s/61bAjrw",
    "activa": true
  }
};
