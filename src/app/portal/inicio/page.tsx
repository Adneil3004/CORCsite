"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  ChevronRight,
  Clock3,
  FileText,
  Users,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import {
  formatAnnouncementDate,
  portalAnnouncements,
} from "@/data/portalAnnouncements";
import { liturgyHours } from "@/data/liturgyOfHours";
import { libraryResources } from "@/data/libraryResources";

const events = [
  { day: "02", month: "NOV", title: "Procesión de fieles difuntos", time: "18:00 – 20:30", people: "12" },
  { day: "05", month: "NOV", title: "Clase de latín litúrgico", time: "Salón San José", people: "8" },
  { day: "12", month: "NOV", title: "Encuentro de capítulo y elección", time: "Confirmar asistencia", people: "24" },
];

export default function PortalInicioPage() {
  const dateLabel = useMemo(
    () => new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(new Date()),
    [],
  );
  const recentAnnouncements = portalAnnouncements.slice(0, 3);

  return (
    <PortalShell activeSection="inicio">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <section id="inicio" className="scroll-mt-8">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <span className="inline-flex rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">Panel interno</span>
              <h1 className="mt-5 max-w-2xl font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
                Bienvenido de nuevo, P. Enrique.
              </h1>
            </div>
            <div className="rounded-[15px] bg-white px-5 py-4 shadow-[0_18px_45px_-35px_rgba(0,32,22,0.45)] md:text-right">
              <p suppressHydrationWarning className="font-headline text-base font-black capitalize text-corc-navy">{dateLabel}</p>
              <p className="mt-1 text-sm italic text-corc-red">Tiempo Ordinario</p>
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(18rem,0.75fr)]">
            <article className="relative min-h-[360px] overflow-hidden rounded-[15px] bg-corc-red p-8 text-white shadow-[0_28px_70px_-38px_rgba(217,4,22,0.65)] sm:p-10">
              <div className="absolute -right-10 top-10 h-64 w-64 rounded-full bg-corc-cream/20" />
              <div className="absolute -right-5 bottom-[-5rem] text-[19rem] font-headline font-black leading-none text-white/[0.07]">✦</div>
              <div className="relative flex h-full max-w-xl flex-col justify-end">
                <span className="mb-4 w-fit rounded-full bg-corc-yellow px-3 py-1 text-[10px] font-black uppercase tracking-wide text-corc-navy">Tema destacado</span>
                <h2 className="font-headline text-3xl font-black leading-[1.02] tracking-tight sm:text-4xl">La teología del espacio sagrado: arquitectura como oración.</h2>
                <p className="mt-5 text-sm leading-relaxed text-white/85 sm:text-base">Explora el significado teológico de la orientación litúrgica y el diálogo entre piedra, luz y espíritu.</p>
                <button className="mt-7 flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-corc-red transition-transform hover:scale-105">Continuar leyendo <ArrowRight size={16} /></button>
              </div>
            </article>

            <section id="anuncios" className="scroll-mt-8 rounded-[15px] bg-corc-cream/85 p-7 shadow-[0_18px_45px_-35px_rgba(0,32,22,0.4)]">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-xl font-black text-corc-navy">Anuncios</h2>
                <Bell size={18} className="text-corc-red" aria-hidden="true" />
              </div>
              <div className="mt-5 space-y-5">
                {recentAnnouncements.map((announcement) => (
                  <article key={announcement.slug}>
                    <p className="text-[10px] font-black uppercase tracking-widest text-corc-red">{formatAnnouncementDate(announcement.date, { day: "numeric", month: "short" })}</p>
                    <Link href={`/portal/anuncios/${announcement.slug}`} className="mt-1 block text-sm font-black text-corc-navy transition-colors hover:text-corc-red">{announcement.title}</Link>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/65">{announcement.excerpt}</p>
                  </article>
                ))}
              </div>
              <Link href="/portal/anuncios" className="mt-7 inline-flex items-center gap-1 text-xs font-black text-corc-red">Ver todos los anuncios <ChevronRight size={15} /></Link>
            </section>
          </div>
        </section>

        <section id="calendario" className="scroll-mt-8 mt-8 rounded-[15px] bg-corc-cream/65 p-6 shadow-[0_18px_45px_-35px_rgba(0,32,22,0.4)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-red">Calendario</p>
              <h2 className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl">Próximos eventos</h2>
            </div>
            <Link href="/portal/calendario" className="flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-corc-navy shadow-[0_12px_28px_-22px_rgba(0,32,22,0.45)]"><CalendarCheck size={17} /> Ver calendario</Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {events.map((event) => (
              <article key={event.title} className="rounded-[15px] bg-white p-5 shadow-[0_15px_35px_-28px_rgba(0,32,22,0.4)]">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-corc-red">{event.month}</p>
                  <p className="font-headline text-3xl font-black text-corc-yellow">{event.day}</p>
                </div>
                <h3 className="mt-2 font-headline text-lg font-black leading-tight text-corc-navy">{event.title}</h3>
                <p className="mt-3 text-xs text-foreground/65">{event.time}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1 text-xs font-bold text-foreground/60"><Users size={14} /> {event.people}</span>
                  <button className="rounded-full bg-corc-blue px-3 py-2 text-[10px] font-black text-corc-navy">Confirmar</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section id="liturgia" className="scroll-mt-8 rounded-[15px] bg-white p-7 shadow-[0_18px_45px_-35px_rgba(0,32,22,0.4)] sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-red">Liturgia de las Horas</p>
                <h2 className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl">Santifica el día</h2>
              </div>
              <Link href="/portal/liturgia-de-las-horas" className="inline-flex w-fit items-center gap-1 text-xs font-black text-corc-red">Ver las horas <ChevronRight size={15} /></Link>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {liturgyHours.map((hour, index) => (
                <Link key={hour.slug} href={`/portal/liturgia-de-las-horas/${hour.slug}`} className={`rounded-[15px] p-5 text-left transition-transform hover:-translate-y-1 ${index === 0 ? "bg-corc-navy text-white" : "bg-corc-cream/70 text-corc-navy"}`}>
                  <Clock3 size={19} className={index === 0 ? "text-corc-yellow" : "text-corc-red"} />
                  <p className="mt-5 font-headline text-lg font-black">{hour.title}</p>
                  <p className={`mt-1 text-xs ${index === 0 ? "text-white/65" : "text-foreground/60"}`}>{hour.schedule}</p>
                </Link>
              ))}
            </div>
          </section>

          <section id="biblioteca" className="scroll-mt-8 rounded-[15px] bg-corc-navy p-7 text-white shadow-[0_18px_45px_-35px_rgba(0,32,22,0.55)] sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-yellow">Biblioteca</p>
                <h2 className="mt-2 font-headline text-2xl font-black sm:text-3xl">Recursos recientes</h2>
              </div>
              <Link href="/portal/biblioteca" className="inline-flex w-fit items-center gap-1 text-xs font-black text-corc-yellow">Ver biblioteca <ChevronRight size={15} /></Link>
            </div>
            <div className="mt-7 space-y-3">
              {libraryResources.slice(0, 3).map((resource) => (
                <Link key={resource.id} href="/portal/biblioteca" className="flex w-full items-center justify-between rounded-[15px] bg-white/10 px-5 py-4 text-left transition-colors hover:bg-white/15">
                  <span className="flex items-center gap-3"><FileText size={18} className="text-corc-yellow" /> <span className="text-sm font-bold">{resource.title}</span></span>
                  <ChevronRight size={18} className="text-white/60" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PortalShell>
  );
}
