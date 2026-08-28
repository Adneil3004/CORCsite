"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Camera,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";

type MinistryStatus = "seminarista" | "sacerdote" | "director";

type ProfileForm = {
  fullName: string;
  email: string;
  phone: string;
  birthDate: string;
  country: string;
  currentAddress: string;
  currentParish: string;
  placeOfOrigin: string;
  parishOfOrigin: string;
  ministryStatus: MinistryStatus;
  ordinationDate: string;
  diocese: string;
  currentMinistry: string;
};

const initialProfile: ProfileForm = {
  fullName: "P. Enrique Amezcua",
  email: "enrique.amezcua@ejemplo.org",
  phone: "+52 442 000 0000",
  birthDate: "1917-05-17",
  country: "México",
  currentAddress: "Jardines de Querétaro, Santiago de Querétaro, Qro.",
  currentParish: "Seminario Mayor del Sagrado Corazón de Jesús",
  placeOfOrigin: "Chavinda, Michoacán",
  parishOfOrigin: "Parroquia de San Juan Bautista, Chavinda",
  ministryStatus: "sacerdote",
  ordinationDate: "1944-11-01",
  diocese: "Arquidiócesis de Morelia",
  currentMinistry: "Formación sacerdotal y acompañamiento vocacional",
};

const ministryLabels: Record<MinistryStatus, string> = {
  seminarista: "Seminarista",
  sacerdote: "Sacerdote",
  director: "Director",
};

function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
}: {
  icon: typeof UserRound;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-corc-cream/70 text-corc-red">
        <Icon size={20} aria-hidden="true" />
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-corc-red">
          {eyebrow}
        </p>
        <h2 className="mt-1 font-headline text-2xl font-black text-corc-navy">
          {title}
        </h2>
      </div>
    </div>
  );
}

function FieldLabel({
  children,
  required = false,
}: {
  children: string;
  required?: boolean;
}) {
  return (
    <span className="mb-2 block text-xs font-black uppercase tracking-wide text-foreground/70">
      {children} {required && <span className="text-corc-red">*</span>}
    </span>
  );
}

export default function ConfiguracionPage() {
  const [profile, setProfile] = useState<ProfileForm>(initialProfile);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [saved, setSaved] = useState(false);
  const initials = useMemo(
    () =>
      profile.fullName
        .replace(/^P\.\s*/i, "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase() || "EA",
    [profile.fullName],
  );
  const requiresOrdinationDate = profile.ministryStatus !== "seminarista";

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  function updateField<Key extends keyof ProfileForm>(
    key: Key,
    value: ProfileForm[Key],
  ) {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setPhotoError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Selecciona un archivo de imagen válido.");
      event.target.value = "";
      return;
    }

    setPhotoPreview(URL.createObjectURL(file));
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <PortalShell activeSection="configuracion">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-corc-blue px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-corc-navy">
            <ShieldCheck size={13} aria-hidden="true" /> Perfil del miembro
          </span>
          <h1 className="mt-5 font-headline text-4xl font-black leading-[0.95] tracking-tight text-corc-red sm:text-5xl lg:text-6xl">
            Configuración del perfil
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            Mantén actualizados tus datos para acompañar mejor la vida de la
            Confraternidad.
          </p>
        </header>

        <form className="mt-10 space-y-7" onSubmit={handleSubmit}>
          <section className="rounded-[15px] bg-white p-6 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.4)] sm:p-8">
            <SectionHeading icon={Camera} eyebrow="Imagen" title="Fotografía de perfil" />
            <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-corc-yellow font-headline text-3xl font-black text-corc-navy">
                {photoPreview ? (
                  <Image
                    src={photoPreview}
                    alt="Vista previa de la fotografía de perfil"
                    width={112}
                    height={112}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
              <div className="min-w-0">
                <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-corc-navy px-5 py-3 text-sm font-black text-white transition-colors hover:bg-corc-red">
                  <Camera size={17} aria-hidden="true" /> Elegir fotografía
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/60">
                  La imagen se muestra sólo como vista previa durante esta demostración; no se sube ni se conserva al salir.
                </p>
                {photoError && <p role="alert" className="mt-2 text-sm font-bold text-corc-red">{photoError}</p>}
              </div>
            </div>
          </section>

          <section className="rounded-[15px] bg-white p-6 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.4)] sm:p-8">
            <SectionHeading icon={UserRound} eyebrow="Datos personales" title="Información personal" />
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              <label>
                <FieldLabel required>Nombre completo</FieldLabel>
                <input required value={profile.fullName} onChange={(event) => updateField("fullName", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>Correo electrónico</FieldLabel>
                <input type="email" required value={profile.email} onChange={(event) => updateField("email", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>Teléfono</FieldLabel>
                <input type="tel" required inputMode="tel" pattern="[0-9+()\-\s]{7,}" value={profile.phone} onChange={(event) => updateField("phone", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>Fecha de nacimiento</FieldLabel>
                <input type="date" required value={profile.birthDate} onChange={(event) => updateField("birthDate", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>País</FieldLabel>
                <input required value={profile.country} onChange={(event) => updateField("country", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label className="md:col-span-2">
                <FieldLabel required>Domicilio actual</FieldLabel>
                <textarea required rows={3} value={profile.currentAddress} onChange={(event) => updateField("currentAddress", event.target.value)} className="w-full resize-y rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
            </div>
          </section>

          <section className="rounded-[15px] bg-corc-cream/50 p-6 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.35)] sm:p-8">
            <SectionHeading icon={MapPin} eyebrow="Pertenencia" title="Origen y sede" />
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              <label>
                <FieldLabel required>Parroquia o sede actual</FieldLabel>
                <input required value={profile.currentParish} onChange={(event) => updateField("currentParish", event.target.value)} className="w-full rounded-[15px] bg-white px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>Lugar de origen</FieldLabel>
                <input required value={profile.placeOfOrigin} onChange={(event) => updateField("placeOfOrigin", event.target.value)} className="w-full rounded-[15px] bg-white px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label className="md:col-span-2">
                <FieldLabel required>Parroquia de origen</FieldLabel>
                <input required value={profile.parishOfOrigin} onChange={(event) => updateField("parishOfOrigin", event.target.value)} className="w-full rounded-[15px] bg-white px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
            </div>
          </section>

          <section className="rounded-[15px] bg-white p-6 shadow-[0_18px_45px_-34px_rgba(0,32,22,0.4)] sm:p-8">
            <SectionHeading icon={HeartHandshake} eyebrow="Servicio" title="Ministerio" />
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              <label>
                <FieldLabel required>Estado ministerial</FieldLabel>
                <select required value={profile.ministryStatus} onChange={(event) => updateField("ministryStatus", event.target.value as MinistryStatus)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25">
                  {Object.entries(ministryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label>
                <FieldLabel required={requiresOrdinationDate}>Fecha de ordenación</FieldLabel>
                <input type="date" required={requiresOrdinationDate} value={profile.ordinationDate} onChange={(event) => updateField("ordinationDate", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
                {!requiresOrdinationDate && <span className="mt-2 block text-xs text-foreground/55">Opcional para seminaristas.</span>}
              </label>
              <label>
                <FieldLabel required>Diócesis</FieldLabel>
                <input required value={profile.diocese} onChange={(event) => updateField("diocese", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
              <label>
                <FieldLabel required>Ministerio o apostolado actual</FieldLabel>
                <input required value={profile.currentMinistry} onChange={(event) => updateField("currentMinistry", event.target.value)} className="w-full rounded-[15px] bg-corc-cream/45 px-4 py-3.5 text-sm font-medium outline-none focus:ring-2 focus:ring-corc-navy/25" />
              </label>
            </div>
          </section>

          {saved && (
            <div role="status" className="flex items-start gap-3 rounded-[15px] bg-corc-blue/45 px-6 py-5 text-sm font-semibold leading-relaxed text-corc-navy">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
              Perfil actualizado en esta demostración. Los datos y la fotografía se restablecerán al salir o recargar la página.
            </div>
          )}

          <div className="flex justify-end">
            <button type="submit" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-corc-red px-6 py-3 text-sm font-black text-white transition-transform hover:scale-[1.02] active:scale-[0.98]">
              <Save size={17} aria-hidden="true" /> Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </PortalShell>
  );
}
