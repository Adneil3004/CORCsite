import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";
import PortalShell from "@/components/portal/PortalShell";
import {
  formatAnnouncementDate,
  getAnnouncement,
  portalAnnouncements,
} from "@/data/portalAnnouncements";

export function generateStaticParams() {
  return portalAnnouncements.map(({ slug }) => ({ slug }));
}

export default async function PortalAnnouncementDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const announcement = getAnnouncement(slug);

  if (!announcement) notFound();

  return (
    <PortalShell activeSection="anuncios">
      <article className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <Link
          href="/portal/anuncios"
          className="inline-flex items-center gap-2 rounded-full bg-corc-cream/70 px-4 py-2.5 text-xs font-black text-corc-navy transition-colors hover:bg-corc-yellow"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Volver a anuncios
        </Link>

        <header className="mt-10 max-w-3xl">
          <span className="inline-flex rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            {announcement.category}
          </span>
          <div className="mt-5 flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-corc-red">
            <CalendarDays size={15} aria-hidden="true" />
            {formatAnnouncementDate(announcement.date)}
          </div>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.98] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            {announcement.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/65">
            {announcement.excerpt}
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[15px] bg-corc-navy shadow-[0_28px_70px_-40px_rgba(0,32,22,0.6)]">
          <Image
            src={announcement.image}
            alt={announcement.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-[15px] bg-white p-7 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.4)] sm:p-10">
          <div className="space-y-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
            {announcement.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </PortalShell>
  );
}
