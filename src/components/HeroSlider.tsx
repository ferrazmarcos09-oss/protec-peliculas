import { useEffect, useState } from "react";
import { MessageCircle, ArrowRight, Shield, Sun, Sparkles, Clock, Award } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const slides = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1920&q=80",
];

const badges = [
  { icon: Clock, label: "Atendimento rápido" },
  { icon: Award, label: "Garantia" },
  { icon: Sparkles, label: "Alta durabilidade" },
  { icon: Sun, label: "Proteção UV" },
  { icon: Shield, label: "Instalação profissional" },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-[72vh] min-h-[520px] -mt-20 overflow-hidden bg-[var(--navy-deep)]">
      {slides.map((src, idx) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={src} alt="" className="w-full h-full object-cover scale-105" loading={idx === 0 ? "eager" : "lazy"} />
          <div className="absolute inset-0 gradient-hero" />
          <div className="absolute inset-0 bg-[var(--navy-deep)]/35" />
        </div>
      ))}
      <div className="relative z-10 h-full container-px max-w-[1400px] mx-auto flex flex-col justify-center pt-20 lg:justify-start lg:pt-36">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--electric)]" /> Especialistas em películas premium
          </span>
          <h1 className="mt-6 text-white text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] text-balance">
            Mais conforto, privacidade e proteção para seus ambientes.
          </h1>
          <p className="mt-6 text-white/75 text-base sm:text-lg max-w-2xl text-balance">
            Películas profissionais para residências, empresas e comércios com instalação especializada e acabamento premium.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 bg-white text-[var(--navy-deep)] px-7 py-4 rounded-full font-semibold hover:bg-[var(--electric)] hover:text-white transition-all shadow-premium"
            >
              Solicitar Orçamento <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white px-7 py-4 rounded-full font-semibold hover:brightness-110 transition"
            >
              <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-white/80 text-sm">
            {badges.map((b) => (
              <div key={b.label} className="flex items-center gap-2">
                <b.icon className="w-4 h-4 text-[var(--electric)]" /> {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1 rounded-full transition-all ${i === idx ? "w-10 bg-white" : "w-5 bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
