import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { FinalCta } from "@/components/Sections";

import p1img1 from "@/assets/projects/p1-img1.jpg";
import p1img2 from "@/assets/projects/p1-img2.jpg";
import p2img1 from "@/assets/projects/p2-img1.jpg";
import p2img2 from "@/assets/projects/p2-img2.jpg";
import p2img3 from "@/assets/projects/p2-img3.jpg";
import p3img1 from "@/assets/projects/p3-img1.jpg";
import p3img2 from "@/assets/projects/p3-img2.jpg";
import p4img1 from "@/assets/projects/p4-img1.jpg";
import p4img2 from "@/assets/projects/p4-img2.jpg";

const projects = [
  {
    title: "Projeto 1",
    images: [p1img1, p1img2],
  },
  {
    title: "Projeto 2",
    images: [p2img1, p2img2, p2img3],
  },
  {
    title: "Projeto 3",
    images: [p3img1, p3img2],
  },
  {
    title: "Projeto 4",
    images: [p4img1, p4img2],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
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
              className="w-full h-full object-cover"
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

export const Route = createFileRoute("/trabalhos-realizados")({
  head: () => ({
    meta: [
      { title: "Trabalhos Realizados — Protec Películas" },
      { name: "description", content: "Galeria premium de projetos realizados em residências, empresas e fachadas com instalação Protec Películas." },
      { property: "og:title", content: "Trabalhos Realizados — Protec Películas" },
      { property: "og:description", content: "Veja nossos projetos premium em residências e empresas." },
    ],
    links: [{ rel: "canonical", href: "/trabalhos-realizados" }],
  }),
  component: () => (
    <Layout>
      <section className="py-20 bg-secondary border-b border-border">
        <div className="container-px max-w-[1400px] mx-auto">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Portfólio</span>
          <h1 className="mt-3 text-4xl lg:text-6xl font-bold text-[var(--navy-deep)] text-balance">Trabalhos Realizados</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">Residências, fachadas, escritórios e ambientes corporativos transformados com acabamento Protec Películas.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-px max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </Layout>
  ),
});
