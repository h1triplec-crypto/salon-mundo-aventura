// Configuración general del sitio Mundo Aventura.

export const site = {
  name: "Mundo Aventura",
  // Dirección pública (para las vistas previas en WhatsApp y redes).
  // Orden: NEXT_PUBLIC_SITE_URL si se define; si no, el dominio de producción
  // que Vercel asigna al proyecto (el dominio propio, una vez conectado).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  category: "Salón de fiestas infantiles",
  tagline: "Celebra su cumpleaños en un mundo de aventura",
  description:
    "Salón de fiestas infantiles temático en Cochabamba: templo maya, trono del cumpleañero, parque de obstáculos, resbalines, piscina de pelotas y trampolines. 5 horas de fiesta con todo incluido desde Bs 1.500.",
  /** Nombre de la mascota (el tiki del logo). */
  mascot: "Zaruk",
  // WhatsApp y teléfono de contacto (formato internacional sin "+").
  whatsappNumber: "59168527732",
  whatsappDisplay: "685 27732",
  phone: "+59168527732",
  // Ubicación: ficha de Google Maps "Salón de Eventos Infantiles- Mundo Aventura".
  // `city` es la ciudad que se usa en títulos y textos (lo que busca la gente);
  // `locality` es el municipio real del salón (área metropolitana).
  city: "Cochabamba",
  locality: "Colcapirhua",
  country: "Bolivia",
  address: "Av. Comercio s/n, Colcapirhua. Pasando la Av. Arquímedes (los rieles), una cuadra al sur, acera oeste",
  mapQuery: "Salón de Eventos Infantiles Mundo Aventura, Colcapirhua, Bolivia",
  mapsUrl: "https://maps.app.goo.gl/wCCWMxNbVZSf2WqQ7" as string | undefined,
  lat: -17.4004183 as number | undefined,
  lng: -66.2215681 as number | undefined,
  // Redes sociales: poner el enlace del perfil para mostrar su ícono
  // (null = oculto; si todas son null, no se muestra el bloque).
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    tiktok: null as string | null,
  },
};

/** Aforo según el mobiliario del catálogo. */
export const capacity = {
  kidsSeated: 36, // 36 sillas temáticas para niños
  adultsSeated: 45, // 45 sillas + 5 mesas de tronco para adultos
  /** Aforo cómodo recomendado (niños + adultos). */
  totalGuests: 80,
};

/** Duración incluida en todos los paquetes. */
export const EVENT_HOURS = 5;

/** Turnos de 5 horas, con 1 h entre turnos para limpieza y montaje. */
export const shifts = [
  { id: "manana", label: "Turno mañana", time: "08:00 – 13:00", icon: "Sun" },
  { id: "tarde", label: "Turno tarde", time: "14:00 – 19:00", icon: "Sunset" },
] as const;

export type ShiftId = (typeof shifts)[number]["id"];

/** Promoción de inauguración: Bs 500 menos en cada paquete (del catálogo). */
export const promo = {
  active: true,
  label: "Promo inauguración",
  amount: 500,
  // Fecha de fin (ISO, ej. "2026-12-31") o null si no tiene.
  until: null as string | null,
};

/** Condiciones de reserva. */
export const policies = {
  depositPercent: 50, // anticipo para asegurar la fecha
  balanceDue: "el día del evento, antes de iniciar",
  // Cambio de fecha: con al menos 2 semanas de aviso. Si se avisa con menos,
  // el anticipo queda como compensación por daños y perjuicios.
  rescheduleNotice: "2 semanas",
  recommendedBookingWeeks: 3, // fines de semana se llenan antes
};

export const attentionHours: { days: string; hours: string; note?: string }[] = [
  { days: "Lunes a viernes", hours: "10:00 – 18:00", note: "Visitas con cita previa" },
  { days: "Sábados y domingos", hours: "Previa coordinación" },
];

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Paquetes", href: "#paquetes" },
  { label: "Galería", href: "#galeria" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Ubicación", href: "#contacto" },
];

/** Formatea montos en bolivianos: 1500 → "1.500". */
export function formatBs(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
