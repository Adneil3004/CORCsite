export type PrayerSection = {
  title: string;
  introduction?: string;
  paragraphs: string[];
};

export type LiturgyHour = {
  slug: "laudes" | "visperas" | "completas";
  title: string;
  schedule: string;
  intention: string;
  description: string;
  sections: PrayerSection[];
};

export const liturgicalDay = {
  weekday: "Jueves",
  date: "12 de noviembre",
  memorial: "Memoria de san Josafat, obispo y mártir",
  season: "Tiempo Ordinario",
  color: "Verde",
} as const;

export const liturgyHours: LiturgyHour[] = [
  {
    slug: "laudes",
    title: "Laudes",
    schedule: "Al comenzar el día",
    intention: "Para consagrar la jornada a Cristo",
    description:
      "Una oración de amanecer para recibir el día con gratitud, claridad y disponibilidad para servir.",
    sections: [
      { title: "Himno", paragraphs: ["Señor Jesús, luz que despierta el corazón, recibe nuestra alabanza al comenzar este día.", "Haz que nuestras obras hablen de tu Reino y que nuestra alegría anuncie tu presencia."] },
      { title: "Salmodia", introduction: "Antífona: El Señor renueva nuestra esperanza y sostiene nuestro camino.", paragraphs: ["Bendito seas, Dios fiel, porque tu misericordia nos precede y tu palabra ilumina nuestros pasos.", "Enséñanos a reconocer tu rostro en los hermanos y a trabajar con paciencia por la unidad de tu Iglesia."] },
      { title: "Lectura breve", paragraphs: ["Que la paz de Cristo habite en ustedes con toda su riqueza; den gracias a Dios en cada circunstancia y sirvan con un corazón sencillo."] },
      { title: "Responsorio", paragraphs: ["V. Señor, guía nuestros pasos en tu verdad. R. Y danos un corazón dispuesto para servir."] },
      { title: "Súplicas", paragraphs: ["Por quienes comienzan el día con cansancio o preocupación, para que encuentren consuelo y fortaleza.", "Por las vocaciones sacerdotales y religiosas, para que respondan con generosidad a tu llamada."] },
      { title: "Oración final", paragraphs: ["Dios de toda luz, acompáñanos durante esta jornada y haznos testigos serenos de tu amor. Amén."] },
    ],
  },
  {
    slug: "visperas",
    title: "Vísperas",
    schedule: "Al caer la tarde",
    intention: "Para agradecer y entregar el día",
    description:
      "Una pausa de gratitud para reconocer la obra de Dios y confiarle lo vivido durante la jornada.",
    sections: [
      { title: "Himno", paragraphs: ["Cuando la tarde recoge nuestras labores, Señor, permanece con nosotros y recibe nuestra gratitud.", "Que la luz de tu Evangelio guarde nuestras casas, nuestras comunidades y a quienes encontramos hoy."] },
      { title: "Salmodia", introduction: "Antífona: El Señor es nuestra herencia y nuestra paz.", paragraphs: ["Te damos gracias por el pan compartido, por la palabra escuchada y por el bien silencioso que has sembrado entre nosotros.", "Tú conoces lo que quedó incompleto; recibe nuestras limitaciones y transforma todo en ocasión de caridad."] },
      { title: "Lectura breve", paragraphs: ["Permanezcan firmes en el amor, alegres en la esperanza y constantes en la oración; el Señor no abandona a quienes confían en Él."] },
      { title: "Responsorio", paragraphs: ["V. En tus manos, Señor, confiamos nuestra jornada. R. Recibe nuestro trabajo y danos tu paz."] },
      { title: "Súplicas", paragraphs: ["Por quienes sirven a los enfermos, a los pobres y a quienes sufren soledad, para que no pierdan la esperanza.", "Por nuestras diócesis y comunidades, para que vivan en comunión con el Papa y los obispos."] },
      { title: "Oración final", paragraphs: ["Padre bueno, recibe lo que hoy hemos vivido y enséñanos a descansar en tu providencia. Amén."] },
    ],
  },
  {
    slug: "completas",
    title: "Completas",
    schedule: "Antes del descanso",
    intention: "Para descansar en la misericordia de Dios",
    description:
      "Una oración confiada para concluir el día, pedir perdón y descansar bajo el cuidado del Señor.",
    sections: [
      { title: "Himno", paragraphs: ["Señor de la noche serena, guarda nuestra vida mientras el mundo descansa.", "Que tu paz habite en nosotros y que mañana nos encuentre de nuevo disponibles para tu servicio."] },
      { title: "Salmodia", introduction: "Antífona: En paz me acuesto y enseguida me duermo, porque tú, Señor, velas por mí.", paragraphs: ["Ante ti dejamos los aciertos y las faltas de este día; sana lo que hemos herido y confirma el bien que has comenzado.", "Tú eres refugio de quienes confían; bajo tu mirada descansan nuestros pensamientos y nuestros afectos."] },
      { title: "Lectura breve", paragraphs: ["No se turbe su corazón. El Señor está cerca de quienes le invocan y concede descanso a quienes se abandonan en su amor."] },
      { title: "Responsorio", paragraphs: ["V. Guárdanos, Señor, mientras velamos. R. Protégennos mientras dormimos."] },
      { title: "Súplicas", paragraphs: ["Por los difuntos de nuestras familias y comunidades, para que descansen en la luz de Cristo.", "Por quienes pasan la noche en enfermedad, viaje o incertidumbre, para que encuentren compañía y paz."] },
      { title: "Oración final", paragraphs: ["Visita, Señor, nuestra casa y aleja de ella toda inquietud; que tus santos ángeles nos acompañen y tu bendición permanezca siempre. Amén."] },
    ],
  },
];

export function getLiturgyHour(slug: string) {
  return liturgyHours.find((hour) => hour.slug === slug);
}
