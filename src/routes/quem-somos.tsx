import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FinalCta, Authority } from "@/components/Sections";
import { Award, Users, Sparkles, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/quem-somos")({
  head: () => ({
    meta: [
      { title: "Quem Somos — Protec Películas" },
      { name: "description", content: "Conheça a Protec Películas: equipe especializada, instalação profissional e acabamento premium em Campinas." },
      { property: "og:title", content: "Quem Somos — Protec Películas" },
      { property: "og:description", content: "Equipe especializada e acabamento premium." },
    ],
    links: [{ rel: "canonical", href: "/quem-somos" }],
  }),
  component: () => (
    <Layout>
      <section className="py-24 bg-secondary border-b border-border">
        <div className="container-px max-w-[1100px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Quem Somos</span>
            <h1 className="mt-3 text-4xl lg:text-5xl font-bold text-[var(--navy-deep)] text-balance">Especialistas em películas premium</h1>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              A Protec Películas nasceu com a missão de oferecer conforto, privacidade e proteção em ambientes residenciais e corporativos, sempre com acabamento premium e atendimento especializado.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Trabalhamos exclusivamente com películas profissionais de marcas reconhecidas internacionalmente e instalação realizada por equipe técnica experiente.
            </p>
          </div>
          <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-premium">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" alt="Ambiente Protec" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-px max-w-[1400px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { i: Award, t: "Acabamento premium", d: "Cortes precisos e instalação impecável." },
            { i: Users, t: "Equipe experiente", d: "Profissionais treinados e consultivos." },
            { i: Sparkles, t: "Produtos de alta qualidade", d: "Marcas reconhecidas mundialmente." },
            { i: ShieldCheck, t: "Garantia real", d: "Garantia de fábrica e de instalação." },
          ].map((c) => (
            <div key={c.t} className="p-7 rounded-2xl bg-card border border-border hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-navy text-white flex items-center justify-center mb-4">
                <c.i className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-[var(--navy-deep)] text-lg">{c.t}</h3>
              <p className="text-sm text-muted-foreground mt-1.5">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
      <Authority />
      <FinalCta />
    </Layout>
  ),
});
