"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flame,
  Quote,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";

const weekDays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

function subscribeToBrowser() {
  return () => undefined;
}

function calendarCells(year: number, month: number) {
  const numberOfDays = new Date(year, month + 1, 0).getDate();
  const mondayFirstOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const cells: Array<number | null> = [
    ...Array.from({ length: mondayFirstOffset }, () => null),
    ...Array.from({ length: numberOfDays }, (_, index) => index + 1),
  ];

  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function PortalCalendarioPage() {
  const isBrowser = useSyncExternalStore(
    subscribeToBrowser,
    () => true,
    () => false,
  );
  const [today] = useState(() => new Date());
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const cells = useMemo(() => calendarCells(year, month), [year, month]);
  const monthLabel = capitalize(
    new Intl.DateTimeFormat("es-MX", {
      month: "long",
      year: "numeric",
    }).format(visibleMonth),
  );
  const currentMonth = new Intl.DateTimeFormat("es-MX", {
    month: "long",
  }).format(today);
  const currentWeekday = capitalize(
    new Intl.DateTimeFormat("es-MX", { weekday: "long" }).format(today),
  );

  function changeMonth(offset: number) {
    setVisibleMonth((current) =>
      new Date(current.getFullYear(), current.getMonth() + offset, 1),
    );
  }

  function isToday(day: number | null) {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  }

  if (!isBrowser) {
    return (
      <PortalShell activeSection="calendario">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div className="h-9 w-40 animate-pulse rounded-full bg-corc-blue/45" />
          <div className="mt-5 h-14 max-w-xl animate-pulse rounded-[15px] bg-corc-cream/65" />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.55fr)]">
            <div className="h-[34rem] animate-pulse rounded-[15px] bg-white" />
            <div className="h-[25rem] animate-pulse rounded-[15px] bg-corc-yellow/60 lg:h-auto" />
            <div className="h-96 animate-pulse rounded-[15px] bg-corc-red/80 lg:col-span-2" />
          </div>
        </div>
      </PortalShell>
    );
  }

  return (
    <PortalShell activeSection="calendario">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <header className="max-w-3xl">
          <span className="inline-flex rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            Liturgia y comunidad
          </span>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            Calendario eclesiástico
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            Consulta el mes, acompaña el ritmo de la Iglesia y mantén presentes
            las celebraciones que reúnen a nuestra comunidad.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.55fr)]">
          <section
            aria-labelledby="monthly-calendar-heading"
            className="rounded-[15px] bg-white p-5 shadow-[0_24px_60px_-38px_rgba(0,32,22,0.5)] sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-corc-red">
                  Calendario mensual
                </p>
                <h2
                  id="monthly-calendar-heading"
                  className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl"
                >
                  {monthLabel}
                </h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-corc-cream/70 text-corc-navy transition-colors hover:bg-corc-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corc-navy"
                  aria-label="Ver mes anterior"
                >
                  <ChevronLeft size={19} />
                </button>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-corc-cream/70 text-corc-navy transition-colors hover:bg-corc-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-corc-navy"
                  aria-label="Ver mes siguiente"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-7 gap-1.5 sm:gap-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="pb-2 text-center text-[10px] font-black uppercase tracking-wide text-foreground/45 sm:text-xs"
                >
                  {day}
                </div>
              ))}
              {cells.map((day, index) => (
                <div
                  key={`${day ?? "empty"}-${index}`}
                  aria-current={isToday(day) ? "date" : undefined}
                  className={`flex min-h-11 items-center justify-center rounded-[12px] text-sm font-bold sm:min-h-14 sm:text-base ${
                    day === null
                      ? "text-transparent"
                      : isToday(day)
                        ? "bg-corc-yellow font-black text-corc-navy shadow-[0_12px_28px_-18px_rgba(242,228,27,0.9)]"
                        : "bg-corc-cream/35 text-corc-navy"
                  }`}
                >
                  {day ?? "·"}
                </div>
              ))}
            </div>
          </section>

          <aside className="flex min-h-[25rem] flex-col rounded-[15px] bg-corc-yellow p-7 text-corc-navy shadow-[0_24px_60px_-38px_rgba(0,32,22,0.5)] sm:p-8 lg:min-h-0">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black uppercase tracking-[0.18em]">
                Día actual
              </p>
              <CalendarDays size={21} aria-hidden="true" />
            </div>
            <div className="my-auto py-8 text-center">
              <p className="font-headline text-8xl font-black leading-none sm:text-9xl">
                {today.getDate()}
              </p>
              <p className="mt-3 font-headline text-2xl font-black uppercase tracking-wide">
                {currentMonth}
              </p>
              <p className="mt-2 text-sm font-bold text-corc-navy/65">
                {currentWeekday}
              </p>
            </div>
            <div className="rounded-[15px] bg-white/45 p-5">
              <Quote size={18} aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold italic leading-relaxed">
                “Que cada jornada encuentre su centro en Cristo y se convierta
                en servicio a los hermanos.”
              </p>
            </div>
          </aside>

          <article className="relative overflow-hidden rounded-[15px] bg-corc-red text-white shadow-[0_28px_70px_-38px_rgba(217,4,22,0.7)] lg:col-span-2">
            <div className="grid min-h-[24rem] grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(28rem,1.15fr)]">
              <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="flex w-fit items-center gap-2 rounded-full bg-corc-yellow px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
                  <Flame size={13} aria-hidden="true" /> Solemnidad
                </span>
                <p className="mt-7 text-xs font-black uppercase tracking-[0.18em] text-white/65">
                  Color litúrgico · Rojo
                </p>
                <h2 className="mt-3 font-headline text-4xl font-black leading-none sm:text-5xl">
                  Pentecostés
                </h2>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  Celebramos la venida del Espíritu Santo sobre María y los
                  apóstoles. Su fuego fortalece a la Iglesia y la envía a
                  anunciar el Reino de Cristo a todos los pueblos.
                </p>
              </div>

              <div className="relative min-h-72 overflow-hidden lg:min-h-full">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-corc-red/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-corc-red lg:via-corc-red/20 lg:to-transparent" />
                <Image
                  src="/CORCsite/imgs/liturgia/pentecostes.png"
                  alt="Representación de María y los apóstoles reunidos durante Pentecostés"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </PortalShell>
  );
}
