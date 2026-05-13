import type { BusinessConfig } from "@/types/business";

// Edit this file to create each new restaurant website.
// All business-facing copy, links, visuals, pricing, CTAs and theme values live here.
export const businessConfig: BusinessConfig = {
  businessName: "Numa Bistro",
  businessType: "restaurante contemporaneo",
  city: "Bogota",
  country: "Colombia",
  uiLabels: {
    stepPrefix: "Paso",
    priceLabel: "Precio",
    dishTagLabel: "Destacado",
    menuItemCtaLabel: "Reservar",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    reviewOccasionLabel: "Ocasion"
  },
  navbar: {
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Menu", href: "#menu" },
      { label: "Experiencia", href: "#experience" },
      { label: "Galeria", href: "#gallery" },
      { label: "Resenas", href: "#reviews" },
      { label: "Ubicacion", href: "#location" }
    ],
    bookingCtaLabel: "Reservar mesa por WhatsApp",
    mobileMenuLabel: "Abrir menu"
  },
  hero: {
    badge: "Cocina de autor en Chapinero, Bogota",
    headline: "Cocina contemporanea, ambiente calido y una mesa que se recuerda.",
    subheadline:
      "Sabores honestos, servicio cercano y una atmósfera editorial pensada para cenas especiales, celebraciones y encuentros sin prisa.",
    primaryCtaLabel: "Reservar mesa por WhatsApp",
    secondaryCtaLabel: "Ver menu",
    secondaryCtaHref: "#menu",
    trustBadges: [
      { value: "4.8", label: "rating promedio" },
      { value: "Autor", label: "cocina de temporada" },
      { value: "WhatsApp", label: "reservas directas" },
      { value: "Bogota", label: "Chapinero" }
    ],
    media: {
      primary: {
        imageUrl:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
        alt: "Plato de autor con presentacion contemporanea"
      },
      secondary: {
        imageUrl:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=80",
        alt: "Interior elegante de restaurante con luz calida"
      },
      accent: {
        imageUrl:
          "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=80",
        alt: "Chef finalizando emplatado en cocina"
      }
    }
  },
  menu: {
    id: "menu",
    title: "Menu de especialidades",
    subtitle: "Una seleccion pensada para compartir, descubrir y volver.",
    categories: [
      { id: "entradas", label: "Entradas" },
      { id: "fuertes", label: "Fuertes" },
      { id: "postres", label: "Postres" },
      { id: "bebidas", label: "Bebidas" }
    ],
    dishes: [
      {
        name: "Tostada de burrata y tomates confitados",
        description: "Pan artesanal, aceite de albahaca, tomates al horno y toque de limon siciliano.",
        categoryId: "entradas",
        price: "$39.000",
        tag: "Recomendado",
        imageUrl:
          "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Entrada gourmet con burrata y vegetales"
      },
      {
        name: "Tartar de salmon citrico",
        description: "Salmon fresco, pepino, aguacate y emulsión suave de maracuya.",
        categoryId: "entradas",
        price: "$43.000",
        tag: "Nuevo"
      },
      {
        name: "Risotto de hongos trufado",
        description: "Arroz carnaroli, mezcla de hongos, mantequilla noisette y parmesano curado.",
        categoryId: "fuertes",
        price: "$65.000",
        tag: "Especialidad",
        imageUrl:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Risotto cremoso de hongos servido en plato hondo"
      },
      {
        name: "Pesca blanca en costra de hierbas",
        description: "Pure de coliflor, vegetales asados y salsa de mantequilla avellanada.",
        categoryId: "fuertes",
        price: "$72.000",
        tag: "Chef choice"
      },
      {
        name: "Cheesecake de frutos rojos",
        description: "Textura cremosa, base crocante y coulis natural de frutos de temporada.",
        categoryId: "postres",
        price: "$28.000",
        tag: "Recomendado",
        imageUrl:
          "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Postre individual con frutos rojos"
      },
      {
        name: "Tarta tibia de chocolate 70%",
        description: "Centro suave, helado artesanal de vainilla y sal marina.",
        categoryId: "postres",
        price: "$31.000",
        tag: "Especialidad"
      },
      {
        name: "Coctel de la casa: Terracota Spritz",
        description: "Aperitivo citrico con bitter suave, espumante y notas herbales.",
        categoryId: "bebidas",
        price: "$34.000",
        tag: "Nuevo",
        imageUrl:
          "https://images.unsplash.com/photo-1551024709-8f23befc6cf7?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Coctel naranja servido en copa elegante"
      },
      {
        name: "Cold brew vainilla tonica",
        description: "Cafe de origen, tonica artesanal y vainilla natural.",
        categoryId: "bebidas",
        price: "$22.000",
        tag: "Fresco"
      }
    ]
  },
  experience: {
    id: "experience",
    title: "Una experiencia pensada para disfrutar sin afan.",
    subtitle: "Cada servicio busca equilibrio entre cocina, ambiente y atencion.",
    description:
      "Desde la luz hasta la musica, todo en Numa Bistro esta diseñado para que cada mesa se sienta intima, cercana y memorable. Cocinamos con producto local seleccionado y un ritmo de servicio que acompana la conversacion.",
    highlights: ["Ambiente calido editorial", "Ingredientes de temporada", "Atencion cercana y precisa", "Ideal para citas y celebraciones"],
    image: {
      imageUrl:
        "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1200&q=80",
      alt: "Mesa servida en restaurante con ambiente calido"
    }
  },
  concept: {
    id: "concept",
    title: "La esencia de Numa Bistro",
    subtitle: "Nuestra cocina interpreta lo cotidiano con tecnica contemporanea.",
    story:
      "Numa Bistro nace de una idea simple: convertir una cena en un recuerdo. Trabajamos platos de autor con una lectura local, cuidando estacionalidad, textura y armonia de sabores para que cada visita tenga identidad propia.",
    chefName: "Chef Mariana Salcedo",
    chefRole: "Direccion culinaria",
    philosophyPoints: ["Ingredientes seleccionados", "Tecnica contemporanea", "Servicio cercano"],
    image: {
      imageUrl:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=80",
      alt: "Chef en cocina abierta preparando plato"
    }
  },
  reservationFlow: {
    id: "reservation",
    title: "Como reservar",
    subtitle: "Rapido, directo y sin formularios eternos.",
    steps: [
      {
        title: "Elige fecha y hora",
        description: "Escribenos con la franja que prefieres y te confirmamos disponibilidad."
      },
      {
        title: "Indica numero de personas",
        description: "Asi preparamos tu mesa segun el tipo de experiencia que buscas."
      },
      {
        title: "Confirma por WhatsApp",
        description: "Te enviamos confirmacion directa con todos los detalles de tu reserva."
      },
      {
        title: "Llega y disfruta",
        description: "Nosotros nos encargamos del resto para que solo te concentres en disfrutar."
      }
    ],
    reassurancePoints: ["Reserva en minutos", "Atencion cercana", "Confirmacion inmediata", "Sin esperas innecesarias"],
    ctaLabel: "Reservar mesa"
  },
  gallery: {
    id: "gallery",
    title: "Galeria de atmosfera y sabor",
    subtitle: "Comida, cocteleria e interiores que cuentan la experiencia antes de llegar.",
    categories: [
      { id: "food", label: "Food" },
      { id: "drinks", label: "Drinks" },
      { id: "interior", label: "Interior" },
      { id: "experience", label: "Experience" }
    ],
    items: [
      {
        categoryId: "food",
        title: "Platos de temporada",
        caption: "Presentaciones limpias con foco en producto y tecnica.",
        imageUrl:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1300&q=80",
        alt: "Plato principal gourmet en mesa"
      },
      {
        categoryId: "drinks",
        title: "Bar de autor",
        caption: "Cocteles equilibrados para abrir la noche.",
        imageUrl:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
        alt: "Cocteles en barra de restaurante"
      },
      {
        categoryId: "interior",
        title: "Luz y textura",
        caption: "Un espacio contemporaneo con calidez real.",
        imageUrl:
          "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
        alt: "Interior premium de restaurante"
      },
      {
        categoryId: "experience",
        title: "Mesas compartidas",
        caption: "Momentos especiales en una atmósfera cuidada.",
        imageUrl:
          "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
        alt: "Grupo disfrutando cena en restaurante"
      },
      {
        categoryId: "food",
        title: "Postres memorables",
        caption: "El cierre perfecto para una gran mesa.",
        imageUrl:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
        alt: "Postre artesanal en plato"
      },
      {
        categoryId: "experience",
        title: "Servicio en detalle",
        caption: "Hospitalidad cercana, elegante y sin rigidez.",
        imageUrl:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
        alt: "Servicio en mesa en restaurante premium"
      }
    ]
  },
  reviews: {
    id: "reviews",
    title: "Resenas que inspiran confianza",
    subtitle: "Opiniones reales de clientes que regresan por la experiencia completa.",
    summary: {
      ratingLabel: "Calificacion promedio",
      ratingValue: "4.8 / 5",
      totalReviews: "+410 resenas verificadas",
      sourceLabel: "Google y reservas directas"
    },
    items: [
      {
        name: "Valeria P.",
        role: "Directora creativa",
        occasion: "Cena aniversario",
        rating: 5,
        quote: "El ambiente, la musica y la cocina estan en el punto perfecto. Fue una noche redonda."
      },
      {
        name: "Andres C.",
        role: "Empresario",
        occasion: "Cena de negocios",
        rating: 5,
        quote: "Servicio impecable y platos con mucha identidad. Excelente opcion para invitar clientes."
      },
      {
        name: "Camila R.",
        role: "Fotografa",
        occasion: "Brunch de domingo",
        rating: 5,
        quote: "Todo se siente cuidado: desde la recepcion hasta el ultimo postre. Volveremos pronto."
      }
    ]
  },
  location: {
    id: "location",
    title: "Ubicacion, horarios y reservas",
    subtitle: "Estamos en Chapinero, Bogota, con reservas directas y atencion cercana.",
    addressLabel: "Direccion",
    addressLine: "Cra. 7 #65-28",
    cityLine: "Chapinero, Bogota, Colombia",
    hoursLabel: "Horario",
    openingHours: [
      { day: "Lunes", hours: "12:00 PM - 10:00 PM" },
      { day: "Martes", hours: "12:00 PM - 10:00 PM" },
      { day: "Miercoles", hours: "12:00 PM - 10:00 PM" },
      { day: "Jueves", hours: "12:00 PM - 11:00 PM" },
      { day: "Viernes", hours: "12:00 PM - 11:30 PM" },
      { day: "Sabado", hours: "9:00 AM - 11:30 PM" },
      { day: "Domingo", hours: "9:00 AM - 7:00 PM" }
    ],
    mapsEmbedUrl: "https://www.google.com/maps?q=Chapinero%20Bogota&output=embed",
    directionsLabel: "Como llegar",
    directionsHref: "https://www.google.com/maps/search/?api=1&query=Cra+7+65-28+Bogota",
    reserveLabel: "Reservar ahora"
  },
  contact: {
    phoneLabel: "+57 315 880 4421",
    whatsappNumber: "573158804421",
    whatsappMessage: "Hola Numa Bistro, quiero reservar una mesa.",
    instagramHandle: "@numabistro",
    instagramUrl: "https://instagram.com/numabistro"
  },
  finalCta: {
    title: "Tu proxima comida especial empieza con una reserva.",
    subtitle: "Escribenos por WhatsApp y asegura tu mesa en minutos.",
    buttonLabel: "Reservar mesa por WhatsApp",
    trustLine: "Reservas rapidas, atencion cercana y una experiencia memorable en cada visita."
  },
  footer: {
    brandDescription:
      "Numa Bistro es un restaurante contemporaneo en Bogota que une cocina de autor, ambiente calido y hospitalidad real.",
    contactTitle: "Contacto",
    quickLinksTitle: "Enlaces rapidos",
    hoursTitle: "Horario",
    legalTitle: "Informacion",
    quickLinks: [
      { label: "Menu", href: "#menu" },
      { label: "Experiencia", href: "#experience" },
      { label: "Galeria", href: "#gallery" },
      { label: "Resenas", href: "#reviews" }
    ],
    legalLinks: [
      { label: "Politica de reservas", href: "#home" },
      { label: "Privacidad", href: "#home" }
    ],
    copyright: "© 2026 Numa Bistro. Todos los derechos reservados."
  },
  floatingWhatsApp: {
    desktopLabel: "Reservar mesa",
    mobileLabel: "Reservar mesa por WhatsApp",
    iconText: "WA"
  },
  theme: {
    background: "#171310",
    backgroundGradientTo: "#2a1f19",
    panel: "#f7f1e8",
    panelStrong: "#fffaf3",
    text: "#2c201a",
    mutedText: "#6f5a4e",
    primary: "#8e4d2e",
    primaryForeground: "#fff8f2",
    secondary: "#efe3d1",
    secondaryForeground: "#5f3b2b",
    border: "rgba(143, 95, 64, 0.25)",
    glow: "rgba(188, 118, 74, 0.28)",
    whatsapp: "#25D366",
    whatsappForeground: "#ffffff"
  },
  seo: {
    title: "Numa Bistro | Restaurante contemporaneo en Bogota",
    description:
      "Restaurante premium en Bogota con cocina de autor, ambiente calido y reservas directas por WhatsApp.",
    keywords: [
      "restaurante bogota",
      "restaurante chapinero",
      "cocina de autor bogota",
      "brunch premium bogota",
      "reserva restaurante whatsapp"
    ],
    siteUrl: "https://numabistro.com",
    ogImage:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    locale: "es_CO",
    language: "es"
  }
};

export const getWhatsAppUrl = (config: BusinessConfig): string => {
  const message = encodeURIComponent(config.contact.whatsappMessage);
  return `https://wa.me/${config.contact.whatsappNumber}?text=${message}`;
};
