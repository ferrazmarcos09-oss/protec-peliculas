import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FilmPage } from "@/components/FilmPage";

export const Route = createFileRoute("/pelicula-seguranca")({
  head: () => ({
    meta: [
      { title: "Película de Segurança e Antivandalismo — Protec Películas" },
      { name: "description", content: "Película de segurança anti-estilhaço e antivandalismo. Reforça o vidro, protege contra impactos, acidentes e tentativas de arrombamento." },
      { property: "og:title", content: "Película de Segurança e Antivandalismo — Protec Películas" },
      { property: "og:description", content: "Proteção anti-estilhaço e antivandalismo com acabamento premium." },
    ],
    links: [{ rel: "canonical", href: "/pelicula-seguranca" }],
  }),
  component: () => (
    <Layout>
      <FilmPage
        name="Película de Segurança"
        heroImages={[
          "https://images.unsplash.com/photo-1668910224571-8ee63c306d89?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1721815693498-cc28507c0ba2?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1920&q=85",
        ]}
        intro="Camada extra de proteção antivandalismo para seus vidros: evita estilhaços em caso de impacto, dificulta arrombamentos e reduz riscos em acidentes."
        what="Película técnica antivandalismo de alta espessura aplicada sobre o vidro existente. Em caso de impacto, mantém os fragmentos unidos à película, evitando estilhaçamento. Aumenta significativamente o tempo de resistência contra arrombamentos e protege pessoas e patrimônio."
        benefits={[
          "Proteção antivandalismo — resistente a impactos e tentativas de dano",
          "Anti-estilhaço — vidro não se quebra em pedaços",
          "Resistência a impactos e arrombamentos",
          "Proteção em caso de explosões e acidentes",
          "Bloqueio de raios UV",
          "Reforço estrutural sem alterar a estética",
          "Mais segurança para crianças e idosos",
        ]}
        applications={[
          "Residências e apartamentos térreos",
          "Lojas, joalherias e farmácias",
          "Bancos e instituições financeiras",
          "Escolas, clínicas e hospitais",
          "Vitrines e fachadas envidraçadas",
        ]}
        specs={[
          { k: "Espessura", v: "4 a 12 mil (mils)" },
          { k: "Resistência ao impacto", v: "Alta" },
          { k: "Bloqueio UV", v: "99%" },
          { k: "Transparência", v: "Cristalina" },
          { k: "Durabilidade", v: "15 a 20 anos" },
          { k: "Norma aplicável", v: "ANSI Z97.1 / EN 12600" },
          { k: "Garantia", v: "Sim" },
        ]}
      />
    </Layout>
  ),
});
