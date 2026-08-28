"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  CalendarDays,
  Clock3,
  Home,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";

export type PortalSection =
  | "inicio"
  | "calendario"
  | "anuncios"
  | "liturgia"
  | "biblioteca"
  | "configuracion";

const navigation: Array<{
  id: PortalSection;
  label: string;
  href: string;
  icon: typeof Home;
}> = [
  { id: "inicio", label: "Inicio", href: "/portal/inicio", icon: Home },
  {
    id: "calendario",
    label: "Calendario",
    href: "/portal/calendario",
    icon: CalendarDays,
  },
  {
    id: "anuncios",
    label: "Anuncios",
    href: "/portal/anuncios",
    icon: Bell,
  },
  {
    id: "liturgia",
    label: "Liturgia de las Horas",
    href: "/portal/liturgia-de-las-horas",
    icon: Clock3,
  },
  {
    id: "biblioteca",
    label: "Biblioteca",
    href: "/portal/biblioteca",
    icon: BookOpen,
  },
];

function SidebarContent({
  activeSection,
  onNavigate,
  onLogout,
}: {
  activeSection: PortalSection;
  onNavigate: () => void;
  onLogout: () => void;
}) {
  const isSettingsActive = activeSection === "configuracion";

  return (
    <div className="flex h-full flex-col border-r-[5px] border-corc-yellow bg-corc-navy px-5 py-7 text-white">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-corc-yellow font-headline text-base font-black text-corc-navy">
          EA
        </div>
        <div className="min-w-0">
          <p className="truncate font-headline text-sm font-black">
            P. Enrique Amezcua
          </p>
          <p className="mt-0.5 text-xs text-white/65">Miembro de la CORC</p>
        </div>
      </div>

      <nav className="mt-12 space-y-2" aria-label="Navegación del portal">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeSection;

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`group flex min-h-12 items-center gap-3 rounded-[15px] px-4 py-3 text-sm font-bold transition-colors ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className={`h-6 w-1 rounded-full ${
                  isActive
                    ? "bg-corc-yellow"
                    : "bg-transparent group-hover:bg-corc-yellow/60"
                }`}
              />
              <Icon size={18} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-2 pt-8">
        <Link
          href="/portal/configuracion"
          onClick={onNavigate}
          aria-current={isSettingsActive ? "page" : undefined}
          className={`flex min-h-12 w-full items-center gap-3 rounded-[15px] px-4 py-3 text-left text-sm font-bold transition-colors ${
            isSettingsActive
              ? "bg-white/10 text-white"
              : "text-white/75 hover:bg-white/10 hover:text-white"
          }`}
        >
          <Settings size={18} className={isSettingsActive ? "text-corc-yellow" : undefined} aria-hidden="true" /> Configuración del perfil
        </Link>
        <button
          onClick={onLogout}
          className="flex min-h-12 w-full items-center gap-3 rounded-[15px] px-4 py-3 text-left text-sm font-bold text-white/75 transition-colors hover:bg-corc-red hover:text-white"
        >
          <LogOut size={18} aria-hidden="true" /> Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default function PortalShell({
  children,
  activeSection,
}: {
  children: ReactNode;
  activeSection: PortalSection;
}) {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function logout() {
    router.push("/portal");
  }

  return (
    <main className="min-h-screen bg-[#fcfbf8] text-foreground lg:pl-72">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <SidebarContent
          activeSection={activeSection}
          onNavigate={closeMenu}
          onLogout={logout}
        />
      </aside>

      <header className="sticky top-0 z-20 flex items-center justify-between bg-[#fcfbf8]/90 px-5 py-4 backdrop-blur-md lg:hidden">
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-corc-navy text-white"
          aria-label="Abrir menú del portal"
          aria-expanded={isMenuOpen}
        >
          <Menu size={22} />
        </button>
        <p className="font-headline text-sm font-black text-corc-navy">
          Portal CORC
        </p>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-corc-yellow font-headline text-sm font-black text-corc-navy">
          EA
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            onClick={closeMenu}
            className="absolute inset-0 bg-corc-navy/45"
            aria-label="Cerrar menú del portal"
          />
          <aside className="relative h-full w-[min(20rem,85vw)] shadow-2xl">
            <button
              onClick={closeMenu}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
              aria-label="Cerrar menú"
            >
              <X size={20} />
            </button>
            <SidebarContent
              activeSection={activeSection}
              onNavigate={closeMenu}
              onLogout={logout}
            />
          </aside>
        </div>
      )}

      {children}
    </main>
  );
}
