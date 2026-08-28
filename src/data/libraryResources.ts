export const libraryResourceTypes = [
  "Formación",
  "Oración",
  "Institucional",
] as const;

export type LibraryResourceType = (typeof libraryResourceTypes)[number];

export type LibraryResource = {
  id: string;
  title: string;
  type: LibraryResourceType;
  summary: string;
  date: string;
  responsible: string;
  format: "PDF";
  pdfUrl?: string;
};

export const libraryResources: LibraryResource[] = [
  {
    id: "guia-formacion-comunitaria",
    title: "Guía de formación comunitaria",
    type: "Formación",
    summary:
      "Orientaciones para acompañar los espacios de formación y diálogo en cada sede.",
    date: "2026-10-24",
    responsible: "Área de Formación",
    format: "PDF",
  },
  {
    id: "meditaciones-sagrado-corazon",
    title: "Meditaciones del Sagrado Corazón",
    type: "Oración",
    summary:
      "Propuestas de oración para profundizar en la espiritualidad cristocéntrica de la CORC.",
    date: "2026-10-18",
    responsible: "Equipo de Espiritualidad",
    format: "PDF",
  },
  {
    id: "orientaciones-adviento",
    title: "Orientaciones para el Adviento",
    type: "Oración",
    summary:
      "Material de preparación espiritual y comunitaria para el tiempo de Adviento.",
    date: "2026-10-12",
    responsible: "Comisión de Liturgia",
    format: "PDF",
  },
  {
    id: "estatutos-confraternidad",
    title: "Estatutos de la Confraternidad",
    type: "Institucional",
    summary:
      "Documento de consulta sobre la identidad, organización y misión compartida.",
    date: "2026-09-30",
    responsible: "Secretaría General",
    format: "PDF",
  },
  {
    id: "guia-acompanamiento-vocacional",
    title: "Guía para el acompañamiento vocacional",
    type: "Formación",
    summary:
      "Criterios pastorales y preguntas de trabajo para acompañar el discernimiento vocacional.",
    date: "2026-09-22",
    responsible: "Pastoral Vocacional",
    format: "PDF",
  },
  {
    id: "directorio-sedes-corc",
    title: "Directorio de sedes CORC",
    type: "Institucional",
    summary:
      "Información de contacto y servicios pastorales de las sedes de la Confraternidad.",
    date: "2026-09-14",
    responsible: "Coordinación de Sedes",
    format: "PDF",
  },
];

export function formatLibraryDate(date: string) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}
