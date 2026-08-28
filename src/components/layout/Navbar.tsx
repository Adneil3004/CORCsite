"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Nosotros", href: "/historia" },
  { name: "Nuestro Fundador", href: "/nuestro-fundador" },
  { name: "Sedes", href: "/sedes" },
  { name: "Vocaciones", href: "/vocaciones" },
  { name: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="w-full bg-corc-navy border-b-[5px] border-corc-yellow shadow-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/CORCsite/imgs/Logo CORC.webp"
                alt="Logo CORC"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-corc-yellow font-headline font-black text-xl leading-none uppercase tracking-tighter">
                CORC
              </span>
              <span className="text-white font-headline font-bold text-[10px] uppercase tracking-widest hidden sm:block">
                Confraternidad Operarios del Reino de Cristo
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white hover:text-[#f2e41b] font-headline text-sm font-extrabold uppercase tracking-tight transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ac000e] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}

            <Link href="/portal" className="bg-[#ac000e] text-white px-6 py-2 rounded-full font-headline font-black uppercase tracking-wider text-xs hover:bg-[#8e000b] transition-all active:scale-95">
              Iniciar sesión
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 text-corc-yellow hover:text-white transition-colors"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="xl:hidden absolute top-24 left-4 right-4 bg-corc-navy rounded-3xl shadow-2xl p-8 overflow-hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-corc-yellow font-headline font-black text-2xl uppercase tracking-tight hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-white/20" />
              <Link href="/portal" onClick={() => setIsOpen(false)} className="bg-corc-yellow text-corc-navy px-8 py-4 rounded-2xl font-headline font-black uppercase text-center transition-colors hover:bg-white">
                Iniciar sesión
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
