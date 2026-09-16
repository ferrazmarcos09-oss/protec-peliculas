import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FilmPage } from "@/components/FilmPage";
import img1Dentro from "@/assets/fume/img1-dentro.jpeg";
import img1Fora from "@/assets/fume/img1-fora.jpeg";
import img2Dentro from "@/assets/fume/img2-dentro.jpeg";
import img2Fora from "@/assets/fume/img2-fora.jpeg";
import fumeHero from "@/assets/peliculas/fume.jpg";

export const Route = createFileRoute("/pelicula-fume")({
  head: () => ({
    meta: [
      { title: "Película Fumê Nano Cerâmica — Linha de Alta Performance | Protec Películas" },
      { name: "description", content: "Película fumê premium com nano partículas de ceramic e nano carbono: reduz até 95% da radiação infravermelha e tem garantia de 10 anos." },
      { property: "og:title", content: "Película Fumê — Linha de Alta Performance" },
      { property: "og:description", content: "Nanocerâmica, nanocarbono e poliéster premium. Garantia de 10 anos." },
    ],
    links: [{ rel: "canonical", href: "/pelicula-fume" }],
  }),
  component: () => (
    <Layout>
      <FilmPage
        name="Película Fumê"
        heroImages={[fumeHero, img2Fora, img1Fora, img2Dentro]}
        intro="Linha de Alta Performance com tecnologia nano cerâmica. A escolha definitiva em conforto térmico, proteção UV e nitidez interna para residências e empresas."
        whatTitle="Linha de Alta Performance"
        what="Camadas com nano partículas de ceramic e/ou nano carbono, além de poliéster premium que proporciona excelente visibilidade de dentro para fora."
        warrantyBadge="Garantia exclusiva de 10 anos"
        benefits={[
          "Redução de até 95% da radiação infravermelha",
          "Bloqueio de até 99% dos raios UV",
          "Alta nitidez interna (visão clara de dentro para fora)",
          "Privacidade externa durante o dia",
          "Redução de ofuscamento e cansaço visual",
          "Proteção contra desbotamento de móveis e pisos",
          "Garantia exclusiva de 10 anos",
        ]}
        applications={[
          "Residências, apartamentos e coberturas",
          "Escritórios e salas comerciais",
          "Lojas, clínicas e consultórios",
          "Áreas gourmet e fachadas envidraçadas",
          "Veículos com aplicação dentro da Lei",
        ]}
        specs={[
          { k: "Tecnologia", v: "Nano ceramic / Nano carbono" },
          { k: "Estrutura", v: "Poliéster premium" },
          { k: "Redução de infravermelho", v: "Até 95%" },
          { k: "Bloqueio UV", v: "Até 99%" },
          { k: "Nitidez interna", v: "Alta" },
          { k: "Privacidade externa", v: "Sim" },
          { k: "Garantia", v: "10 anos" },
        ]}
      />
    </Layout>
  ),
});
