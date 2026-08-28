"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  FileText,
  FileUp,
  Search,
  ExternalLink,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import {
  formatLibraryDate,
  libraryResources,
  libraryResourceTypes,
  type LibraryResourceType,
} from "@/data/libraryResources";

type LibraryFilter = "Todos" | LibraryResourceType;

export default function BibliotecaPage() {
  const [activeFilter, setActiveFilter] = useState<LibraryFilter>("Todos");
  const [query, setQuery] = useState("");

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es-MX");

    return libraryResources.filter((resource) => {
      const matchesType =
        activeFilter === "Todos" || resource.type === activeFilter;
      const searchableContent = [
        resource.title,
        resource.type,
        resource.summary,
        resource.responsible,
      ]
        .join(" ")
        .toLocaleLowerCase("es-MX");

      return matchesType && searchableContent.includes(normalizedQuery);
    });
  }, [activeFilter, query]);

  return (
    <PortalShell activeSection="biblioteca">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            <BookOpen size={13} aria-hidden="true" /> Conocimiento compartido
          </span>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            Biblioteca
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-foreground/65 sm:text-base">
            Recursos para la formación, la oración y la vida institucional de
            la Confraternidad.
          </p>
        </header>

        <section className="mt-10 rounded-[15px] bg-corc-navy p-7 text-white shadow-[0_24px_60px_-38px_rgba(0,32,22,0.65)] sm:p-10">
          <div className="grid gap-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-[15px] bg-corc-yellow text-corc-navy">
              <BookOpen size={29} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-yellow">
                Repositorio de conocimiento
              </p>
              <h2 className="mt-3 font-headline text-3xl font-black sm:text-4xl">
                Una biblioteca para servir mejor.
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
                Aquí reunimos los documentos que acompañan la misión, la
                espiritualidad y la formación de los Operarios del Reino de
                Cristo. Cada recurso estará disponible para consulta cuando su
                archivo sea incorporado al portal.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="resources-heading">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-corc-red">
                Catálogo
              </p>
              <h2 id="resources-heading" className="mt-2 font-headline text-2xl font-black text-corc-navy sm:text-3xl">
                Ver los archivos
              </h2>
            </div>
            <p className="text-sm font-bold text-foreground/55">
              {filteredResources.length} de {libraryResources.length} recursos
            </p>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <label className="flex min-h-13 items-center gap-3 rounded-[15px] bg-white px-5 shadow-[0_16px_38px_-30px_rgba(0,32,22,0.45)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-corc-navy">
              <Search size={19} className="shrink-0 text-corc-red" aria-hidden="true" />
              <span className="sr-only">Buscar recursos</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por título, tipo o responsable"
                className="min-w-0 flex-1 bg-transparent text-sm font-medium text-corc-navy outline-none placeholder:text-foreground/40"
              />
            </label>
            <div className="flex flex-wrap gap-2" aria-label="Filtrar recursos por tipo">
              {(["Todos", ...libraryResourceTypes] as LibraryFilter[]).map((filter) => (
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
              ))}
            </div>
          </div>

          {filteredResources.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredResources.map((resource) => (
                <article
                  key={resource.id}
                  className="flex min-h-[22rem] flex-col rounded-[15px] bg-white p-6 shadow-[0_18px_45px_-32px_rgba(0,32,22,0.45)] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-corc-cream/70 text-corc-red">
                      <FileText size={22} aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-corc-blue/45 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-corc-navy">
                      {resource.format}
                    </span>
                  </div>
                  <p className="mt-7 text-[10px] font-black uppercase tracking-[0.16em] text-corc-red">
                    {resource.type}
                  </p>
                  <h3 className="mt-3 font-headline text-xl font-black leading-tight text-corc-navy">
                    {resource.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                    {resource.summary}
                  </p>
                  <div className="mt-auto pt-7">
                    <p className="text-xs font-bold text-foreground/55">
                      {resource.responsible} · {formatLibraryDate(resource.date)}
                    </p>
                    {resource.pdfUrl ? (
                      <a
                        href={resource.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-black text-corc-red transition-colors hover:text-corc-navy"
                      >
                        Abrir PDF <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-foreground/45">
                        <FileUp size={16} aria-hidden="true" /> Archivo disponible próximamente
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-7 rounded-[15px] bg-corc-cream/60 p-8 text-sm font-semibold text-corc-navy">
              No encontramos recursos que coincidan con tu búsqueda. Prueba con
              otro término o tipo de archivo.
            </div>
          )}
        </section>
      </div>
    </PortalShell>
  );
}
