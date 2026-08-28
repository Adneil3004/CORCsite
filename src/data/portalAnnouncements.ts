export const announcementCategories = [
  "Comunidad",
  "Formación",
  "Liturgia",
  "Biblioteca",
] as const;

export type AnnouncementCategory = (typeof announcementCategories)[number];

export type PortalAnnouncement = {
  slug: string;
  title: string;
  date: string;
  category: AnnouncementCategory;
  excerpt: string;
  content: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
};

export const portalAnnouncements: PortalAnnouncement[] = [
  {
    slug: "inscripciones-retiro-espiritual",
    title: "Inscripciones para retiro espiritual",
    date: "2026-11-12",
    category: "Liturgia",
    excerpt:
      "Las inscripciones para el próximo retiro espiritual comunitario estarán abiertas hasta el 15 de noviembre.",
    content: [
      "Invitamos a los miembros de la Confraternidad a reservar un espacio de silencio, oración y encuentro fraterno durante nuestro próximo retiro espiritual.",
      "La jornada incluirá celebraciones eucarísticas, momentos de meditación guiada y espacios para la oración personal. Las inscripciones permanecerán abiertas hasta el 15 de noviembre o hasta completar el cupo disponible.",
      "Para confirmar tu participación, acércate a la coordinación de tu sede. Procuremos vivir este tiempo con disponibilidad interior y con el deseo de dejarnos renovar por el Corazón de Cristo.",
    ],
    image: "/CORCsite/imgs/santuario5taparicion.webp",
    imageAlt: "Santuario de la Quinta Aparición",
    featured: true,
  },
  {
    slug: "jornada-convivencia-comunitaria",
    title: "Jornada de convivencia comunitaria",
    date: "2026-11-08",
    category: "Comunidad",
    excerpt:
      "Consulta los horarios y detalles de participación para nuestra próxima convivencia comunitaria.",
    content: [
      "La convivencia comunitaria será una oportunidad para fortalecer los vínculos de fraternidad y agradecer el camino que compartimos como familia sacerdotal misionera.",
      "Habrá oración inicial, actividades de integración y un espacio de diálogo para escuchar las necesidades de cada sede. Se pide a todos los participantes llegar con puntualidad.",
    ],
    image: "/CORCsite/imgs/IMG_3673.webp",
    imageAlt: "Celebración de la comunidad CORC",
    featured: false,
  },
  {
    slug: "nuevos-archivos-biblioteca",
    title: "Nuevos archivos en la biblioteca",
    date: "2026-10-28",
    category: "Biblioteca",
    excerpt:
      "Ya están disponibles los materiales recientes de formación y espiritualidad para consulta comunitaria.",
    content: [
      "La biblioteca del portal incorpora nuevos materiales para la lectura personal y el trabajo de formación en comunidad.",
      "Entre los recursos encontrarás meditaciones, orientaciones pastorales y documentos de apoyo para profundizar en nuestra espiritualidad cristocéntrica.",
    ],
    image: "/CORCsite/imgs/temploexpiatorio.webp",
    imageAlt: "Interior de templo para acompañar los recursos de espiritualidad",
    featured: false,
  },
  {
    slug: "celebracion-sagrado-corazon",
    title: "Celebración del Sagrado Corazón",
    date: "2026-10-22",
    category: "Liturgia",
    excerpt:
      "Unámonos en la celebración y adoración eucarística dedicada al Sagrado Corazón de Jesús.",
    content: [
      "La comunidad se reunirá para celebrar al Sagrado Corazón de Jesús, fuente de nuestra espiritualidad y escuela de caridad pastoral.",
      "La celebración concluirá con un momento de adoración eucarística. Se invita a cada miembro a preparar el corazón con una intención especial por las vocaciones.",
    ],
    image: "/CORCsite/imgs/img2.webp",
    imageAlt: "Espacio litúrgico de la Confraternidad",
    featured: false,
  },
  {
    slug: "encuentro-formacion-sacerdotal",
    title: "Encuentro de formación sacerdotal",
    date: "2026-10-17",
    category: "Formación",
    excerpt:
      "La próxima sesión de formación abordará el acompañamiento pastoral y la vida comunitaria.",
    content: [
      "El encuentro de formación sacerdotal ofrecerá herramientas para acompañar a las comunidades con cercanía, claridad y celo apostólico.",
      "La sesión será presencial y contará con espacios de diálogo para relacionar los contenidos con los retos pastorales de cada diócesis.",
    ],
    image: "/CORCsite/imgs/semiQueretaro.webp",
    imageAlt: "Seminario Mayor del Sagrado Corazón de Jesús",
    featured: false,
  },
  {
    slug: "oracion-por-las-vocaciones",
    title: "Semana de oración por las vocaciones",
    date: "2026-10-10",
    category: "Comunidad",
    excerpt:
      "Encomendemos a Cristo Rey las vocaciones sacerdotales y la perseverancia de los seminaristas.",
    content: [
      "Durante esta semana, cada sede ofrecerá una intención especial por las vocaciones sacerdotales y por quienes se encuentran discerniendo su llamado.",
      "Pidamos al Señor pastores según su Corazón y acompañemos con cercanía a los jóvenes que descubren la alegría de servir a la Iglesia.",
    ],
    image: "/CORCsite/imgs/semisalvatierra.webp",
    imageAlt: "Seminario Menor de Cristo Rey",
    featured: false,
  },
  {
    slug: "actualizacion-actividades-sedes",
    title: "Actualización de actividades en las sedes",
    date: "2026-10-03",
    category: "Formación",
    excerpt:
      "Revisa las actividades pastorales y formativas programadas para las próximas semanas.",
    content: [
      "Las sedes han actualizado sus actividades de formación, apostolado y oración para las próximas semanas.",
      "Consulta con tu responsable local los horarios definitivos y mantente atento a los avisos del portal para cualquier ajuste de programación.",
    ],
    image: "/CORCsite/imgs/oliasDelRey.jpg",
    imageAlt: "Comunidad de la sede de Olías del Rey",
    featured: false,
  },
];

export function getAnnouncement(slug: string) {
  return portalAnnouncements.find((announcement) => announcement.slug === slug);
}

export function formatAnnouncementDate(date: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  }).format(new Date(`${date}T12:00:00`));
}
