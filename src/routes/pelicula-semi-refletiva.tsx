import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SpecTable, BenefitList, FinalCta, Faq } from "@/components/Sections";
import { WHATSAPP_URL } from "@/lib/site";
import img1Antes from "@/assets/semi-refletiva/img1-antes.jpeg";
import img1Depois from "@/assets/semi-refletiva/img1-depois.jpeg";
import img2Antes from "@/assets/semi-refletiva/img2-antes.jpeg";
import img2Depois from "@/assets/semi-refletiva/img2-depois.jpeg";
import semiHero from "@/assets/peliculas/semi-refletiva.jpg";

export const Route = createFileRoute("/pelicula-semi-refletiva")({
  head: () => ({
    meta: [
      { title: "Película Semi-Refletiva — Protec Películas" },
      { name: "description", content: "Película Semi-Refletiva: conforto térmico, privacidade durante o dia, controle solar e estética moderna para residências e empresas em Campinas." },
      { property: "og:title", content: "Película Semi-Refletiva — Protec Películas" },
      { property: "og:description", content: "Equilíbrio entre conforto, privacidade e visual sofisticado." },
      { property: "og:image", content: img2Depois },
    ],
    links: [{ rel: "canonical", href: "/pelicula-semi-refletiva" }],
  }),
  component: SemiRefletivaPage,
});

const heroImages = [semiHero, img2Depois, img1Depois, img2Antes, img1Antes];

function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % heroImages.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-[68vh] min-h-[480px] -mt-20 overflow-hidden bg-[var(--navy-deep)]">
      {heroImages.map((src, idx) => (
        <div key={idx} className={`absolute inset-0 transition-opacity duration-[1200ms] ${i === idx ? "opacity-100" : "opacity-0"}`}>
          <img src={src} alt="Película Semi-Refletiva" className="w-full h-full object-cover" loading={idx === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/95 via-[var(--navy-deep)]/70 to-[var(--navy-deep)]/75" />
      <div className="absolute inset-0 bg-[var(--navy-deep)]/30" />
      <div className="relative container-px max-w-[1400px] mx-auto h-full flex items-end pb-16 pt-24 z-10">
        <div className="max-w-3xl">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Nossas películas</span>
          <h1 className="mt-3 text-white text-4xl lg:text-6xl font-bold text-balance drop-shadow-lg">Película Semi-Refletiva</h1>
          <p className="mt-4 text-white/90 max-w-2xl text-lg">
            A Película Semi-Refletiva oferece equilíbrio entre conforto térmico, privacidade e estética moderna, sendo uma excelente solução para residências e empresas.
          </p>
        </div>
      </div>
    </section>
  );
}

function StoryBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-center mb-6">
        <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">{label}</span>
      </div>
      {children}
    </div>
  );
}

function SemiRefletivaPage() {
  return (
    <Layout>
      <HeroCarousel />

      <section className="py-24">
        <div className="container-px max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">O que é</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[var(--navy-deep)]">Conforto, privacidade e visual moderno</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              A Película Semi-Refletiva combina controle solar, redução de luminosidade e privacidade durante o dia com um acabamento sofisticado, perfeito para ambientes residenciais e corporativos que exigem performance e elegância.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white px-6 py-3.5 rounded-full font-semibold hover:brightness-110 transition">
              <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
            </a>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--navy-deep)] text-lg mb-4">Benefícios principais</h3>
            <BenefitList
              items={[
                "Conforto térmico em todos os ambientes",
                "Privacidade durante o dia",
                "Controle solar de alta performance",
                "Redução de ofuscamento e cansaço visual",
                "Aparência sofisticada e elegante",
                "Excelente durabilidade",
                "Proteção UV de até 99%",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container-px max-w-[1100px] mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Storytelling visual</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[var(--navy-deep)]">Aplicações reais Protec</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Acompanhe a transformação do ambiente passo a passo.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-16">
            <StoryBlock label="Antes → Depois">
              <div className="space-y-4">
                <div className="relative rounded-3xl overflow-hidden shadow-premium aspect-[16/10]">
                  <img src={img1Antes} alt="Ambiente antes da aplicação" className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-4 left-4 bg-white/95 text-[var(--navy-deep)] px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Antes</span>
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-premium aspect-[16/10]">
                  <img src={img1Depois} alt="Ambiente depois da aplicação" className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-4 left-4 gradient-electric text-white px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Depois</span>
                </div>
              </div>
            </StoryBlock>

            <StoryBlock label="Visão por dentro">
              <div className="relative rounded-3xl overflow-hidden shadow-premium aspect-[16/10]">
                <img src={img2Antes} alt="Vista interna do ambiente" className="w-full h-full object-cover" loading="lazy" />
                <span className="absolute top-4 left-4 bg-white/95 text-[var(--navy-deep)] px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Foto interna</span>
              </div>
            </StoryBlock>

            <StoryBlock label="Visão por fora">
              <div className="relative rounded-3xl overflow-hidden shadow-premium aspect-[16/10]">
                <img src={img2Depois} alt="Vista externa do ambiente" className="w-full h-full object-cover" loading="lazy" />
                <span className="absolute top-4 left-4 gradient-electric text-white px-3 py-1 text-xs uppercase tracking-widest rounded-full font-semibold">Foto externa</span>
              </div>
            </StoryBlock>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-px max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-3xl font-bold text-[var(--navy-deep)] mb-6">Aplicações recomendadas</h2>
            <BenefitList
              items={[
                "Residências e apartamentos",
                "Escritórios e salas comerciais",
                "Divisórias de vidro",
                "Áreas gourmet e varandas",
                "Lojas, clínicas e consultórios",
              ]}
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[var(--navy-deep)] mb-6">Especificações técnicas</h2>
            <SpecTable
              rows={[
                { k: "Tecnologia", v: "Película semi-refletiva premium" },
                { k: "Privacidade diurna", v: "Alta" },
                { k: "Controle solar", v: "Sim — alta performance" },
                { k: "Redução de luminosidade", v: "Sim" },
                { k: "Redução de ofuscamento", v: "Sim" },
                { k: "Proteção UV", v: "Até 99%" },
                { k: "Durabilidade", v: "Excelente" },
                { k: "Garantia", v: "Sim" },
              ]}
            />
          </div>
        </div>
      </section>

      <Faq />
      <FinalCta />
    </Layout>
  );
}
