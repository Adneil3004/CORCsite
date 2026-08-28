"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { Headphones, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function PortalPage() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/portal/inicio");
  }

  return (
    <main className="min-h-screen bg-[#fcfbf8] text-foreground">
      <Navbar />

      <section className="px-6 pb-12 pt-28 sm:px-10 lg:pb-16 lg:pt-32">
        <div className="mx-auto grid min-h-[650px] max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-[0_28px_80px_-45px_rgba(0,32,22,0.45)] lg:grid-cols-2">
          <div className="relative min-h-[430px] overflow-hidden lg:min-h-full">
            <Image
              src="/CORCsite/imgs/santuario5taparicion.webp"
              alt="Santuario de la Quinta Aparición"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-corc-red/85 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-corc-red via-corc-red/40 to-corc-navy/30" />
            <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
              <div className="mb-7 h-1 w-12 bg-corc-yellow" />
              <h1 className="max-w-md font-headline text-4xl font-black leading-tight text-white sm:text-5xl">
                Vocación y fraternidad.
              </h1>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-white/80">
                Accede al espacio privado de la Confraternidad para acompañar la vida de la comunidad.
              </p>
            </div>
          </div>

          <div className="flex items-center px-7 py-12 sm:px-14 lg:px-20">
            <div className="w-full max-w-md">
              <span className="inline-flex rounded-full bg-corc-blue px-4 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
                Acceso seguro
              </span>
              <h2 className="mt-5 font-headline text-4xl font-black tracking-tight text-corc-navy">Portal de miembros</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                Ingresa tus credenciales para continuar a tu panel personal.
              </p>

              <form className="mt-9 space-y-6" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-2 block text-xs font-black uppercase tracking-wide text-foreground/75">Correo institucional</span>
                  <span className="flex items-center gap-3 rounded-xl bg-corc-cream/75 px-4 py-4 focus-within:ring-2 focus-within:ring-corc-navy/30">
                    <Mail size={18} className="shrink-0 text-corc-navy/70" aria-hidden="true" />
                    <input type="email" name="email" autoComplete="email" required placeholder="nombre@operariosdelreino.org" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-foreground/35" />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-black uppercase tracking-wide text-foreground/75">Código de seguridad</span>
                  <span className="flex items-center gap-3 rounded-xl bg-corc-cream/75 px-4 py-4 focus-within:ring-2 focus-within:ring-corc-navy/30">
                    <LockKeyhole size={18} className="shrink-0 text-corc-navy/70" aria-hidden="true" />
                    <input type="password" name="password" autoComplete="current-password" required placeholder="••••••••" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-foreground/35" />
                  </span>
                </label>

                <div className="flex items-center justify-between gap-4 text-xs">
                  <label className="flex cursor-pointer items-center gap-2 text-foreground/70">
                    <input type="checkbox" name="remember" className="h-4 w-4 accent-corc-navy" />
                    Mantener sesión activa
                  </label>
                  <button type="button" className="font-bold text-corc-navy transition-colors hover:text-corc-red">¿Olvidaste tu código?</button>
                </div>

                <button type="submit" className="w-full rounded-full bg-corc-blue px-6 py-4 font-headline text-sm font-black text-corc-navy transition-all hover:bg-corc-blue/80 active:scale-[0.98]">
                  Entrar al portal
                </button>
              </form>

              <div className="mt-10">
                <p className="mb-4 text-center text-[10px] font-black uppercase tracking-[0.16em] text-foreground/55">Al servicio de la comunidad</p>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" className="flex items-center justify-center gap-2 rounded-xl bg-corc-cream/70 px-3 py-4 text-xs font-bold text-corc-navy transition-colors hover:bg-corc-cream">
                    <Headphones size={16} aria-hidden="true" /> Ayuda
                  </button>
                  <button type="button" className="flex items-center justify-center gap-2 rounded-xl bg-corc-cream/70 px-3 py-4 text-xs font-bold text-corc-navy transition-colors hover:bg-corc-cream">
                    <ShieldCheck size={16} aria-hidden="true" /> Privacidad
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
