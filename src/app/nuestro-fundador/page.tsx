"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Heart, Church, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const timeline = [
  { year: "1918", title: "Nacimiento", text: "Nace el 11 de diciembre en Colima, México, en el seno de una familia de profunda fe." },
  { year: "1927", title: "Primeros estudios", text: "Ingresa al Colegio Salesiano de Morelia, donde madura su vocación sacerdotal." },
  { year: "1933–1943", title: "Formación", text: "Realiza sus estudios eclesiásticos en Tacámbaro y Montezuma, animado por las Congregaciones Marianas." },
  { year: "1943", title: "Ordenación sacerdotal", text: "El 10 de octubre recibe el Cáliz de la Salvación y comienza su ministerio sacerdotal." },
  { year: "1948–1950", title: "Roma y las vocaciones", text: "Estudia Derecho Canónico en la Pontificia Universidad Gregoriana y funda el Centro Vocacional Pío XII." },
  { year: "1950", title: "Audiencia con Pío XII", text: "Recibe una audiencia privada con el Santo Padre, que confirma su servicio a las vocaciones sacerdotales." },
  { year: "1958", title: "Ministerio en Tulpetlac", text: "Como párroco, impulsa la investigación de la Quinta Aparición Guadalupana y múltiples iniciativas de formación." },
  { year: "1963", title: "Un legado para la Iglesia", text: "Da origen a la Confraternidad de Operarios del Reino de Cristo para formar sacerdotes según el Corazón de Cristo." },
];

const legacy = [
  { icon: BookOpen, title: "Formación sacerdotal", text: "Promovió una preparación humana, intelectual, espiritual y pastoral para los futuros sacerdotes." },
  { icon: Users, title: "Servicio diocesano", text: "Impulsó una comunidad disponible para servir donde la Iglesia necesitara más pastores." },
  { icon: Heart, title: "Corazón de Cristo", text: "Vivió una espiritualidad centrada en Cristo, fuente de la Redención y de las vocaciones." },
  { icon: Church, title: "Devoción guadalupana", text: "Encontró en Santa María de Guadalupe un modelo de fe y una presencia central para su obra." },
];

export default function NuestroFundadorPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="relative overflow-hidden bg-corc-cream/45 px-6 pb-24 pt-36 sm:px-12 lg:pb-32 lg:pt-44">
        <div className="pointer-events-none absolute -right-32 top-12 select-none font-headline text-[18rem] font-black leading-none text-corc-navy/[0.04] lg:text-[28rem]">
          P. E.
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="mb-5 font-headline text-xs font-black uppercase tracking-[0.28em] text-corc-red">
              Nuestro Fundador
            </p>
            <h1 className="mb-8 font-headline text-5xl font-black leading-[0.92] tracking-tight text-corc-navy sm:text-6xl lg:text-8xl">
              Padre Enrique <span className="text-corc-red">Amezcua</span>
            </h1>
            <p className="mb-8 max-w-xl text-xl leading-relaxed text-foreground/75">
              Sacerdote fundador de la Confraternidad de Operarios del Reino de Cristo, entregado a formar pastores para la Iglesia.
            </p>
            <blockquote className="max-w-xl rounded-[2rem] bg-white/80 px-8 py-7 font-headline text-2xl font-bold leading-snug text-corc-navy shadow-[0_20px_50px_-30px_rgba(0,32,22,0.4)]">
              &ldquo;Sean Sacerdotes según el Corazón de Cristo.&rdquo;
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[3rem] bg-corc-navy shadow-[0_35px_90px_-35px_rgba(0,32,22,0.5)]">
              <Image
                src="/CORCsite/imgs/fundador.webp"
                alt="Padre Enrique Amezcua Medina"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-corc-navy/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-corc-red px-6 py-4 font-headline text-sm font-black uppercase tracking-widest text-white shadow-xl sm:left-10">
              Fundador de CORC
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-6 py-28 sm:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="mb-5 font-headline text-xs font-black uppercase tracking-[0.28em] text-corc-red">Una vida entregada</p>
            <h2 className="mb-7 font-headline text-4xl font-black leading-tight text-corc-navy sm:text-5xl">Vocación, formación y servicio</h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-3xl text-lg leading-relaxed text-foreground/75">
              El Padre Enrique Amezcua Medina dedicó su ministerio a buscar, fomentar y acompañar vocaciones sacerdotales. Su visión unió la santidad del clero, el servicio a las diócesis y una profunda confianza en el Sagrado Corazón de Jesús y la Virgen de Guadalupe.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-corc-navy px-6 py-28 text-white sm:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="mb-5 font-headline text-xs font-black uppercase tracking-[0.28em] text-corc-yellow">Cronología</p>
            <h2 className="font-headline text-4xl font-black leading-tight sm:text-5xl">Hitos de una misión sacerdotal</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((event, index) => (
              <motion.article
                key={event.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="rounded-[2rem] bg-white/10 p-7 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.8)]"
              >
                <p className="mb-5 font-headline text-3xl font-black text-corc-yellow">{event.year}</p>
                <h3 className="mb-3 font-headline text-xl font-black">{event.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{event.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-corc-cream/55 px-6 py-28 sm:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <motion.figure
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-corc-gold/30 shadow-[0_30px_70px_-35px_rgba(0,32,22,0.45)]">
              <Image
                src="/CORCsite/imgs/fundador2.jpg"
                alt="Fotografía histórica del Padre Enrique Amezcua"
                fill
                className="object-cover sepia-[0.25]"
              />
            </div>
            <figcaption className="px-5 pt-5 text-sm leading-relaxed text-foreground/65">
              Fotografía histórica del Padre Enrique Amezcua durante su ministerio sacerdotal.
            </figcaption>
          </motion.figure>

          <div className="lg:col-span-7">
            <p className="mb-5 font-headline text-xs font-black uppercase tracking-[0.28em] text-corc-red">Su legado</p>
            <h2 className="mb-10 font-headline text-4xl font-black leading-tight text-corc-navy sm:text-5xl">Una obra para que Cristo reine</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {legacy.map((item) => (
                <article key={item.title} className="rounded-[2rem] bg-white/85 p-6 shadow-[0_18px_45px_-32px_rgba(0,32,22,0.45)]">
                  <item.icon className="mb-5 text-corc-red" size={28} aria-hidden="true" />
                  <h3 className="mb-3 font-headline text-xl font-black text-corc-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/70">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-28 text-center sm:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="font-headline text-3xl font-black leading-tight text-corc-navy sm:text-5xl">
            &ldquo;Dar obreros a la mies del Señor.&rdquo;
          </p>
          <p className="mt-7 text-lg text-foreground/65">P. Enrique Amezcua Medina</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
