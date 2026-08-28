import Link from "next/link";
import { ArrowRight, BookOpenCheck, MoonStar, Sunrise, Sunset } from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import { liturgicalDay, liturgyHours } from "@/data/liturgyOfHours";

const hourIcons = {
  laudes: Sunrise,
  visperas: Sunset,
  completas: MoonStar,
};

export default function LiturgyOfHoursPage() {
  return (
    <PortalShell activeSection="liturgia">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <header className="max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            <BookOpenCheck size={13} aria-hidden="true" /> Oración de la Iglesia
          </span>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            Liturgia de las Horas
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            Santifica el ritmo de tu jornada en compañía de toda la Iglesia,
            desde la primera luz hasta el descanso.
          </p>
        </header>

        <section className="mt-10 rounded-[15px] bg-corc-navy p-7 text-white shadow-[0_24px_60px_-38px_rgba(0,32,22,0.65)] sm:p-10">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-yellow">
            Día litúrgico demostrativo
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="font-headline text-3xl font-black leading-tight sm:text-4xl">
                {liturgicalDay.weekday}, {liturgicalDay.date}
              </p>
              <p className="mt-3 text-lg font-bold text-white/85">
                {liturgicalDay.memorial}
              </p>
            </div>
            <div className="rounded-[15px] bg-white/10 px-5 py-4 lg:text-right">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white/60">
                Tiempo litúrgico
              </p>
              <p className="mt-2 font-headline text-xl font-black text-corc-yellow">
                {liturgicalDay.season}
              </p>
              <p className="mt-1 text-sm text-white/70">Color litúrgico: {liturgicalDay.color}</p>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="hours-heading">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-red">
              Las horas principales
            </p>
            <h2 id="hours-heading" className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl">
              Una oración para cada momento
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {liturgyHours.map((hour, index) => {
              const Icon = hourIcons[hour.slug];
              const isLaudes = index === 0;

              return (
                <Link
                  key={hour.slug}
                  href={`/portal/liturgia-de-las-horas/${hour.slug}`}
                  className={`group flex min-h-[23rem] flex-col rounded-[15px] p-7 shadow-[0_20px_48px_-34px_rgba(0,32,22,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                    isLaudes ? "bg-corc-navy text-white" : "bg-white text-corc-navy"
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-[15px] ${isLaudes ? "bg-corc-yellow text-corc-navy" : "bg-corc-cream/70 text-corc-red"}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <p className={`mt-7 text-[10px] font-black uppercase tracking-[0.16em] ${isLaudes ? "text-corc-yellow" : "text-corc-red"}`}>
                    {hour.schedule}
                  </p>
                  <h3 className="mt-3 font-headline text-3xl font-black">{hour.title}</h3>
                  <p className={`mt-3 text-sm font-bold ${isLaudes ? "text-white/70" : "text-foreground/60"}`}>
                    {hour.intention}
                  </p>
                  <p className={`mt-5 text-sm leading-relaxed ${isLaudes ? "text-white/80" : "text-foreground/65"}`}>
                    {hour.description}
                  </p>
                  <span className={`mt-auto inline-flex items-center gap-2 pt-8 text-sm font-black ${isLaudes ? "text-corc-yellow" : "text-corc-red"}`}>
                    Abrir oración <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <p className="mt-10 max-w-3xl rounded-[15px] bg-corc-cream/60 px-6 py-5 text-sm leading-relaxed text-corc-navy/75">
          Los textos de esta sección son contenido demostrativo original y no
          sustituyen la Liturgia de las Horas oficial.
        </p>
      </div>
    </PortalShell>
  );
}
