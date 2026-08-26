"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f2e41b] py-20 px-6 sm:px-12 border-t border-black/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
        <div>
          <span className="font-headline text-3xl font-black text-[#ac000e] tracking-tightest uppercase mb-4 block">CORC</span>
          <p className="text-[#1f1c04]/60 font-medium max-w-sm">Padre Nuestro venga a nosotros tu Reino, por Cristo con Él y en Él.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-10 font-headline font-bold text-sm uppercase tracking-widest text-[#1f1c04]">

        </div>
        <p className="text-[#1f1c04]/40 text-xs font-bold uppercase tracking-widest">
          &copy; {currentYear} Confraternidad Operarios del Reino de Cristo
        </p>
      </div>
    </footer>
  );
}
