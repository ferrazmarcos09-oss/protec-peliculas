import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Star, Shield, Sun, Eye, ThermometerSun, Sparkles, Zap, Award, Users, CheckCircle2, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";
import { useEffect, useState } from "react";
import { CtaInline } from "./CtaInline";

import logo3m from "@/assets/partners/3m.png";
import fumeImg from "@/assets/peliculas/fume.jpg";
import espelhadaImg from "@/assets/peliculas/espelhada.jpg";
import semiRefletivaImg from "@/assets/peliculas/semi-refletiva.jpg";
import logoNexfil from "@/assets/partners/nexfil.png";
import logoR5wf from "@/assets/partners/r5wf.png";

import p1img1 from "@/assets/projects/p1-img1.jpg";
import p1img2 from "@/assets/projects/p1-img2.jpg";
import p2img1 from "@/assets/projects/p2-img1.jpg";
import p2img2 from "@/assets/projects/p2-img2.jpg";
import p2img3 from "@/assets/projects/p2-img3.jpg";
import p3img1 from "@/assets/projects/p3-img1.jpg";
import p3img2 from "@/assets/projects/p3-img2.jpg";
import p4img1 from "@/assets/projects/p4-img1.jpg";
import p4img2 from "@/assets/projects/p4-img2.jpg";




const films = [
  {
    slug: "/pelicula-fume",
    name: "Película Fumê",
    tagline: "Linha de Alta Performance",
    desc: "Nanocerâmica e nanocarbono: reduz até 95% da radiação infravermelha mantendo nitidez interna.",
    img: fumeImg,
  },
  {
    slug: "/pelicula-espelhada",
    name: "Película Espelhada",
    tagline: "Efeito espelho sofisticado",
    desc: "Efeito espelho externo com visão clara interna: controle solar premium, privacidade e estética.",
    img: espelhadaImg,
  },
  {
    slug: "/pelicula-semi-refletiva",
    name: "Película Semi-Refletiva",
    tagline: "Conforto e privacidade",
    desc: "Equilíbrio entre controle solar, privacidade durante o dia e estética moderna.",
    img: semiRefletivaImg,
  },
  {
    slug: "/pelicula-seguranca",
    name: "Película de Segurança",
    tagline: "Proteção anti-estilhaço",
    desc: "Reforça o vidro, evita estilhaços e protege contra impactos e arrombamentos.",
    img: "https://images.unsplash.com/photo-1668910224571-8ee63c306d89?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "/pelicula-privacidade",
    name: "Película de Privacidade",
    tagline: "Privacidade total",
    desc: "Vidro com efeito fosco/jateado: privacidade total sem abrir mão da estética em qualquer ambiente.",
    img: "https://images.unsplash.com/photo-1550909092-ba2d63e317b0?auto=format&fit=crop&w=1200&q=80",
  },
];

export function Authority() {
  const items = [
    { icon: Star, label: "+24 avaliações 5 estrelas", value: "5.0" },
    { icon: Users, label: "Atendimento residencial e comercial" },
    { icon: Award, label: "Películas premium importadas" },
    { icon: Shield, label: "Instalação profissional" },
  ];
  return (
    <section className="py-20 bg-secondary border-y border-border">
      <div className="container-px max-w-[1400px] mx-auto grid md:grid-cols-4 gap-8">
        {items.map((it) => (
          <div key={it.label} className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-xl gradient-navy flex items-center justify-center text-white">
              <it.icon className="w-5 h-5" />
            </div>
            <div>
              {it.value && <div className="text-2xl font-bold text-[var(--navy-deep)]">{it.value}</div>}
              <p className="text-sm text-muted-foreground">{it.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <section className="py-28">
      <div className="container-px max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Nossas soluções</span>
            <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[var(--navy-deep)] text-balance">
              Películas premium para cada necessidade
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Linhas profissionais selecionadas para entregar conforto, privacidade, proteção e estética em ambientes residenciais e corporativos.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {films.map((f) => (
            <Link
              key={f.slug}
              to={f.slug}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-card hover-lift flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={f.img} alt={f.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-white/90 text-[var(--navy-deep)] px-2.5 py-1 rounded-full">
                  {f.tagline}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-[var(--navy-deep)]">{f.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{f.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--electric)]">
                  Ver detalhes <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14"><CtaInline /></div>
      </div>
    </section>
  );
}

export function Advantages() {
  const items = [
    { icon: ThermometerSun, t: "Redução de calor", d: "Até 80% de bloqueio térmico." },
    { icon: Sun, t: "Proteção UV", d: "Bloqueio de 99% dos raios UV." },
    { icon: Eye, t: "Mais privacidade", d: "Visibilidade controlada para seus ambientes." },
    { icon: Shield, t: "Segurança", d: "Reforço contra estilhaços e impactos." },
    { icon: Sparkles, t: "Estética premium", d: "Acabamento elegante e moderno." },
    { icon: Zap, t: "Economia de energia", d: "Menos uso de ar-condicionado." },
    { icon: Award, t: "Acabamento premium", d: "Cortes precisos e instalação limpa." },
    { icon: Users, t: "Atendimento especializado", d: "Equipe consultiva e experiente." },
  ];
  return (
    <section className="py-28 bg-[var(--navy-deep)] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, var(--electric) 0, transparent 40%), radial-gradient(circle at 80% 80%, var(--navy) 0, transparent 40%)" }} />
      <div className="relative container-px max-w-[1400px] mx-auto">
        <div className="max-w-2xl mb-14">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Vantagens</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-balance">Por que escolher nossas películas</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it) => (
            <div key={it.t} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[var(--electric)]/50 hover:bg-white/10 transition-all">
              <div className="w-11 h-11 rounded-xl gradient-electric flex items-center justify-center mb-4">
                <it.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-lg">{it.t}</h3>
              <p className="text-sm text-white/65 mt-1.5">{it.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-14"><CtaInline variant="dark" /></div>
      </div>
    </section>
  );
}

const testimonials = [
  { n: "Carlos R.", t: "Excelente atendimento! Aplicaram película fumê em casa e o conforto térmico melhorou muito. Acabamento impecável." },
  { n: "Juliana M.", t: "Profissionais super atenciosos. Instalação rápida, limpa e o resultado superou minhas expectativas." },
  { n: "Roberto L.", t: "Coloquei película de segurança no escritório. Equipe pontual e produto de altíssima qualidade. Recomendo." },
  { n: "Patrícia S.", t: "Película espelhada na fachada ficou linda! Privacidade total e o ambiente está bem mais fresco." },
  { n: "Fernando A.", t: "Atendimento 10, preço justo e acabamento premium. Vou fechar mais serviços com a equipe." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 1500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="py-28">
      <div className="container-px max-w-[1400px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Depoimentos</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[var(--navy-deep)]">5.0 estrelas no Google</h2>
          <div className="flex justify-center gap-1 mt-4">
            {[...Array(5)].map((_, n) => <Star key={n} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
          </div>
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-card shadow-premium rounded-3xl p-10 md:p-14 text-center border border-border min-h-[280px] flex flex-col justify-center">
            <div key={i} className="animate-fade-in">
              <div className="flex justify-center gap-1 mb-5">
                {[...Array(5)].map((_, n) => <Star key={n} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-lg md:text-xl text-foreground leading-relaxed text-balance">"{testimonials[i].t}"</p>
              <p className="mt-6 font-semibold text-[var(--navy-deep)]">{testimonials[i].n}</p>
              <p className="text-xs text-muted-foreground">Cliente Protec Películas</p>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Depoimento ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-[var(--electric)]" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-14"><CtaInline /></div>
      </div>
    </section>
  );
}

const faqs = [
  { q: "A película reduz calor?", a: "Sim. Nossas películas reduzem até 80% do calor solar, deixando o ambiente mais confortável e fresco." },
  { q: "A película deixa o ambiente escuro?", a: "Não. Trabalhamos com diferentes níveis de transparência. Você escolhe entre opções claras, médias e mais privativas." },
  { q: "Qual a durabilidade?", a: "As películas profissionais que aplicamos têm durabilidade média de 10 a 15 anos, dependendo da exposição solar." },
  { q: "Tem garantia?", a: "Sim. Oferecemos garantia de fábrica e garantia de instalação para todos os serviços." },
  { q: "Pode aplicar em apartamento?", a: "Sim, aplicamos em apartamentos, casas, escritórios, comércios e edifícios corporativos." },
  { q: "A película ajuda na privacidade?", a: "Sim. Películas fumê, espelhadas e jateadas oferecem diferentes níveis de privacidade conforme sua necessidade." },
  { q: "Qual película é melhor para residência?", a: "Depende do objetivo: fumê para calor, privacidade para banhos e ambientes íntimos, semi-refletiva para controle térmico com estética. Nossa equipe orienta a melhor opção." },
  { q: "A película protege contra raios UV?", a: "Sim. Bloqueia até 99% dos raios UV, protegendo móveis, pisos e a saúde da sua família." },
  { q: "Quanto tempo demora a instalação?", a: "Varia conforme a metragem, mas em geral uma residência fica pronta no mesmo dia." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 bg-secondary">
      <div className="container-px max-w-[900px] mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">FAQ</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[var(--navy-deep)]">Perguntas frequentes</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <div key={f.q} className={`rounded-2xl bg-card border transition-all ${isOpen ? "border-[var(--electric)] shadow-card" : "border-border"}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-[var(--navy-deep)]">{f.q}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0 transition-all ${isOpen ? "gradient-electric text-white rotate-45" : "bg-secondary text-[var(--navy-deep)]"}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-14"><CtaInline /></div>
      </div>
    </section>
  );
}

export function Partners() {
  const partners = [
    { src: logoR5wf, name: "R5WF" },
    { src: logo3m, name: "3M" },
    { src: logoNexfil, name: "Nexfil" },
  ];
  const track = [...partners, ...partners, ...partners];
  return (
    <section className="py-20 border-y border-border bg-secondary/40 overflow-hidden">
      <div className="container-px max-w-[1400px] mx-auto">
        <p className="text-center text-xs tracking-widest uppercase text-muted-foreground mb-10">Nossos parceiros</p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex items-center gap-16 md:gap-24 animate-marquee w-max">
            {track.map((p, idx) => (
              <div key={`${p.name}-${idx}`} className="shrink-0 h-16 md:h-20 flex items-center justify-center">
                <img src={p.src} alt={p.name} className="max-h-14 md:max-h-16 w-auto object-contain opacity-80 hover:opacity-100 transition" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="py-24 gradient-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, var(--electric) 0, transparent 50%)" }} />
      <div className="relative container-px max-w-[1100px] mx-auto text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-balance">Pronto para transformar seus ambientes?</h2>
        <p className="mt-5 text-white/75 max-w-xl mx-auto">
          Fale agora com nossa equipe e receba um orçamento personalizado sem compromisso.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-[var(--navy-deep)] px-7 py-4 rounded-full font-semibold hover:bg-[var(--electric)] hover:text-white transition shadow-premium">
            Solicitar Orçamento
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[var(--whatsapp)] px-7 py-4 rounded-full font-semibold hover:brightness-110 transition">
            <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function GalleryGrid({ images }: { images: string[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {images.map((src, i) => (
        <div key={src} className={`group relative overflow-hidden rounded-2xl ${i % 5 === 0 ? "lg:row-span-2 lg:h-[520px]" : "h-64"}`}>
          <img src={src} alt="Trabalho realizado" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
        </div>
      ))}
    </div>
  );
}




const previewProjects = [
  { title: "Projeto 1", images: [p1img1, p1img2] },
  { title: "Projeto 2", images: [p2img1, p2img2, p2img3] },
  { title: "Projeto 3", images: [p3img1, p3img2] },
  { title: "Projeto 4", images: [p4img1, p4img2] },
];

function PreviewProjectCard({ project, index }: { project: typeof previewProjects[0]; index: number }) {
  const [current, setCurrent] = useState(0);
  const total = project.images.length;
  const prev = () => setCurrent((v) => (v - 1 + total) % total);
  const next = () => setCurrent((v) => (v + 1) % total);

  return (
    <div className="bg-card rounded-3xl overflow-hidden shadow-card border border-border">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--navy-deep)]">
        {project.images.map((src, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-500 ${idx === current ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={src}
              alt={`${project.title} — foto ${idx + 1}`}
              className="w-full h-full object-cover object-center"
              loading={index === 0 && idx === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--navy-deep)]/75 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[var(--navy-deep)] transition-all hover:scale-110 z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--navy-deep)]/75 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[var(--navy-deep)] transition-all hover:scale-110 z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-4 bg-[var(--navy-deep)]/70 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full z-10">
          {current + 1}/{total}
        </div>
      </div>

      <div className="px-5 py-4">
        <h3 className="font-semibold text-[var(--navy-deep)]">{project.title}</h3>
        {total > 1 && (
          <div className="flex gap-1.5 mt-3">
            {project.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                aria-label={`Foto ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${idx === current ? "w-6 bg-[var(--electric)]" : "w-1.5 bg-border hover:bg-[var(--electric)]/50"}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function WorksPreview() {
  return (
    <section className="py-24 bg-secondary border-y border-border">
      <div className="container-px max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Portfólio</span>
            <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-[var(--navy-deep)] text-balance">Trabalhos de Sucesso</h2>
            <p className="mt-4 text-muted-foreground max-w-xl">Residências, fachadas e ambientes corporativos transformados com acabamento Protec.</p>
          </div>
          <Link to="/trabalhos-realizados" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--electric)]">
            Ver todos os trabalhos <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {previewProjects.map((project, index) => (
            <PreviewProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <div className="mt-14"><CtaInline /></div>
      </div>
    </section>
  );
}


export function SpecTable({ rows }: { rows: { k: string; v: string }[] }) {
  return (
    <div className="rounded-2xl border border-border overflow-hidden bg-card">
      <table className="w-full text-sm">
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.k} className={i % 2 ? "bg-secondary/50" : ""}>
              <td className="px-6 py-4 font-medium text-[var(--navy-deep)] w-1/2">{r.k}</td>
              <td className="px-6 py-4 text-muted-foreground">{r.v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3"><CheckCircle2 className="w-5 h-5 text-[var(--electric)] shrink-0 mt-0.5" /><span className="text-muted-foreground">{i}</span></li>
      ))}
    </ul>
  );
}
