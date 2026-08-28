"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bell, ChevronRight } from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import {
  announcementCategories,
  formatAnnouncementDate,
  portalAnnouncements,
  type AnnouncementCategory,
} from "@/data/portalAnnouncements";

type AnnouncementFilter = "Todos" | AnnouncementCategory;

export default function PortalAnunciosPage() {
  const [activeFilter, setActiveFilter] = useState<AnnouncementFilter>("Todos");
  const featured = portalAnnouncements.find((announcement) => announcement.featured);
  const archive = portalAnnouncements.filter((announcement) => !announcement.featured);
  const filteredArchive =
    activeFilter === "Todos"
      ? archive
      : archive.filter((announcement) => announcement.category === activeFilter);

  if (!featured) return null;

  return (
    <PortalShell activeSection="anuncios">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            <Bell size={13} aria-hidden="true" /> Comunidad CORC
          </span>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            Anuncios
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            Mantente al día con las noticias, encuentros y recursos que acompañan
            la vida de nuestra Confraternidad.
          </p>
          <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-corc-navy/55">
            {portalAnnouncements.length} publicaciones disponibles
          </p>
        </header>

        <section className="mt-10" aria-labelledby="featured-announcement-heading">
          <Link
            href={`/portal/anuncios/${featured.slug}`}
            className="group grid overflow-hidden rounded-[15px] bg-corc-red text-white shadow-[0_28px_70px_-38px_rgba(217,4,22,0.7)] transition-transform hover:-translate-y-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(24rem,1.15fr)]"
          >
            <div className="flex min-h-[22rem] flex-col justify-center p-7 sm:p-10 lg:p-12">
              <span className="w-fit rounded-full bg-corc-yellow px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
                Más reciente · {featured.category}
              </span>
              <p className="mt-7 text-xs font-black uppercase tracking-[0.16em] text-white/65">
                {formatAnnouncementDate(featured.date)}
              </p>
              <h2 id="featured-announcement-heading" className="mt-3 font-headline text-3xl font-black leading-[1.02] sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-corc-red">
                Leer anuncio completo <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
            <div className="relative min-h-80 overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-corc-red/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-corc-red/35 lg:to-transparent" />
            </div>
          </Link>
        </section>

        <section className="mt-12" aria-labelledby="archive-heading">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-red">
                Archivo
              </p>
              <h2 id="archive-heading" className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl">
                Anuncios anteriores
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Filtrar anuncios por categoría">
              {(["Todos", ...announcementCategories] as AnnouncementFilter[]).map(
                (filter) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-4 py-2.5 text-xs font-black transition-colors ${
                      activeFilter === filter
                        ? "bg-corc-navy text-white"
                        : "bg-corc-cream/70 text-corc-navy hover:bg-corc-yellow"
                    }`}
                  >
                    {filter}
                  </button>
                ),
              )}
            </div>
          </div>

          {filteredArchive.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredArchive.map((announcement) => (
                <Link
                  key={announcement.slug}
                  href={`/portal/anuncios/${announcement.slug}`}
                  className="group flex overflow-hidden rounded-[15px] bg-white shadow-[0_18px_45px_-32px_rgba(0,32,22,0.45)] transition-transform hover:-translate-y-1"
                >
                  <article className="flex min-h-full w-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={announcement.image}
                        alt={announcement.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.14em] text-corc-red">
                          {announcement.category}
                        </span>
                        <span className="text-xs font-bold text-foreground/45">
                          {formatAnnouncementDate(announcement.date, {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>
                      <h3 className="mt-4 font-headline text-xl font-black leading-tight text-corc-navy">
                        {announcement.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                        {announcement.excerpt}
                      </p>
                      <span className="mt-6 inline-flex items-center gap-1 text-xs font-black text-corc-red">
                        Ver detalle <ChevronRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-[15px] bg-corc-cream/60 p-8 text-sm font-semibold text-corc-navy">
              No hay anuncios anteriores en esta categoría por ahora.
            </div>
          )}
        </section>
      </div>
    </PortalShell>
  );
}
