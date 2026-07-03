import { useEffect, useState } from "react";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";
import { SpecTable, BenefitList, FinalCta, Faq } from "./Sections";
import { CtaInline } from "./CtaInline";

export interface FilmPageProps {
  name: string;
  heroImages: string[];
  intro: string;
  what: string;
  whatTitle?: string;
  benefits: string[];
  applications: string[];
  specs: { k: string; v: string }[];
  beforeAfter?: { before: string; after: string };
  warrantyBadge?: string;
}

function HeroCarousel({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (images.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <>
      {images.map((src, idx) => (
        <div
          key={src + idx}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${i === idx ? "opacity-100" : "opacity-0"}`}
        >
          <img src={src} alt={name} className="w-full h-full object-cover" loading={idx === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/95 via-[var(--navy-deep)]/70 to-[var(--navy-deep)]/75" />
      <div className="absolute inset-0 bg-[var(--navy-deep)]/30" />
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Imagem ${idx + 1}`}
              className={`h-1 rounded-full transition-all ${i === idx ? "w-10 bg-white" : "w-5 bg-white/40"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}

export function FilmPage(p: FilmPageProps) {
  return (
    <>
      <section className="relative h-[68vh] min-h-[480px] -mt-20 overflow-hidden bg-[var(--navy-deep)]">
        <HeroCarousel images={p.heroImages} name={p.name} />
        <div className="relative container-px max-w-[1400px] mx-auto h-full flex items-end pb-16 pt-24 z-10">
          <div className="max-w-3xl">
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Nossas películas</span>
            <h1 className="mt-3 text-white text-4xl lg:text-6xl font-bold text-balance drop-shadow-lg">{p.name}</h1>
            <p className="mt-4 text-white/90 max-w-2xl text-lg">{p.intro}</p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-px max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">O que é</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[var(--navy-deep)]">
              {p.whatTitle ?? "Tecnologia e acabamento premium"}
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">{p.what}</p>
            {p.warrantyBadge && (
              <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-[var(--electric)]/30 bg-gradient-to-r from-[var(--electric)]/10 to-transparent px-5 py-4">
                <div className="w-11 h-11 rounded-xl gradient-electric flex items-center justify-center text-white">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--electric)] font-semibold">Selo Premium</p>
                  <p className="text-[var(--navy-deep)] font-semibold leading-tight">{p.warrantyBadge}</p>
                </div>
              </div>
            )}
            <div className="mt-8">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white px-6 py-3.5 rounded-full font-semibold hover:brightness-110 transition">
                <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--navy-deep)] text-lg mb-4">Benefícios principais</h3>
            <BenefitList items={p.benefits} />
          </div>
        </div>
        <div className="container-px max-w-[1100px] mx-auto mt-16"><CtaInline /></div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-px max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-3xl font-bold text-[var(--navy-deep)] mb-6">Aplicações recomendadas</h2>
            <BenefitList items={p.applications} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[var(--navy-deep)] mb-6">Especificações técnicas</h2>
            <SpecTable rows={p.specs} />
          </div>
        </div>
        <div className="container-px max-w-[1100px] mx-auto mt-16"><CtaInline /></div>
      </section>

      {p.beforeAfter && (
        <section className="py-24">
          <div className="container-px max-w-[1100px] mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Antes e depois</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[var(--navy-deep)]">Veja a transformação</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden h-[420px]">
                <img src={p.beforeAfter.before} alt="Antes" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-white/95 text-[var(--navy-deep)] px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Antes</span>
              </div>
              <div className="relative rounded-2xl overflow-hidden h-[420px]">
                <img src={p.beforeAfter.after} alt="Depois" className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 gradient-electric text-white px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Depois</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <Faq />
      <FinalCta />
    </>
  );
}
