import Link from "next/link";
import { ArrowLeft, BookOpenCheck, MoonStar, Sunrise, Sunset } from "lucide-react";
import { notFound } from "next/navigation";
import PortalShell from "@/components/portal/PortalShell";
import {
  getLiturgyHour,
  liturgicalDay,
  liturgyHours,
} from "@/data/liturgyOfHours";

const hourIcons = {
  laudes: Sunrise,
  visperas: Sunset,
  completas: MoonStar,
};

export function generateStaticParams() {
  return liturgyHours.map(({ slug }) => ({ hora: slug }));
}

export default async function LiturgyHourDetailPage({
  params,
}: {
  params: Promise<{ hora: string }>;
}) {
  const { hora } = await params;
  const hour = getLiturgyHour(hora);

  if (!hour) notFound();

  const Icon = hourIcons[hour.slug];

  return (
    <PortalShell activeSection="liturgia">
      <article className="mx-auto max-w-4xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <Link
          href="/portal/liturgia-de-las-horas"
          className="inline-flex items-center gap-2 rounded-full bg-corc-cream/70 px-4 py-2.5 text-xs font-black text-corc-navy transition-colors hover:bg-corc-yellow"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Volver a las horas
        </Link>

        <header className="mt-10 rounded-[15px] bg-corc-navy p-7 text-white shadow-[0_24px_60px_-38px_rgba(0,32,22,0.65)] sm:p-10">
          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-corc-yellow px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
                <BookOpenCheck size={13} aria-hidden="true" /> {hour.schedule}
              </span>
              <h1 className="mt-6 font-headline text-4xl font-black leading-none sm:text-5xl">
                {hour.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                {hour.intention}
              </p>
            </div>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[15px] bg-white/10 text-corc-yellow">
              <Icon size={27} aria-hidden="true" />
            </div>
          </div>
          <p className="mt-8 text-xs font-black uppercase tracking-[0.14em] text-white/55">
            {liturgicalDay.weekday}, {liturgicalDay.date} · {liturgicalDay.memorial}
          </p>
        </header>

        <div className="mt-10 space-y-5">
          {hour.sections.map((section, index) => (
            <section
              key={section.title}
              className={`rounded-[15px] p-7 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.35)] sm:p-9 ${
                index % 2 === 0 ? "bg-white" : "bg-corc-cream/55"
              }`}
            >
              <h2 className="font-headline text-2xl font-black text-corc-navy">
                {section.title}
              </h2>
              {section.introduction && (
                <p className="mt-4 font-semibold italic leading-relaxed text-corc-red">
                  {section.introduction}
                </p>
              )}
              <div className="mt-5 space-y-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 rounded-[15px] bg-corc-blue/35 px-6 py-5 text-sm leading-relaxed text-corc-navy">
          Contenido demostrativo original; no sustituye la Liturgia de las Horas oficial.
        </p>
      </article>
    </PortalShell>
  );
}
