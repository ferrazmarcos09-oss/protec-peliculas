import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FilmPage } from "@/components/FilmPage";
import espelhadaHero from "@/assets/peliculas/espelhada.jpg";

export const Route = createFileRoute("/pelicula-espelhada")({
  head: () => ({
    meta: [
      { title: "Película Espelhada — Protec Películas" },
      { name: "description", content: "Película Espelhada: efeito espelho externo sofisticado, privacidade durante o dia, bloqueio térmico de alto desempenho e estética premium para residências e empresas." },
      { property: "og:title", content: "Película Espelhada — Protec Películas" },
      { property: "og:description", content: "Efeito espelho sofisticado, privacidade e bloqueio térmico em uma só película." },
    ],
    links: [{ rel: "canonical", href: "/pelicula-espelhada" }],
  }),
  component: () => (
    <Layout>
      <FilmPage
        name="Película Espelhada"
        heroImages={[
          espelhadaHero,
          "https://images.unsplash.com/photo-1758951995614-1a223f1512e4?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1470298455676-c71fac677476?auto=format&fit=crop&w=1920&q=85",
        ]}
        intro="Efeito espelho externo com visão clara do interior: a película espelhada une sofisticação visual, controle solar de alto desempenho e privacidade durante o dia."
        whatTitle="Efeito espelho com desempenho técnico"
        what="A película espelhada cria um efeito de espelho perfeito na face externa do vidro, refletindo o ambiente e gerando máxima privacidade durante o dia. Pelo lado interno, a visão permanece clara e nítida. Ideal para fachadas comerciais, residências modernas e escritórios que buscam estética premium aliada a alto desempenho térmico."
        benefits={[
          "Efeito espelho externo elegante e sofisticado",
          "Privacidade total durante o dia",
          "Visão clara do interior para o exterior",
          "Maior bloqueio térmico do mercado",
          "Redução de até 85% do calor solar",
          "Bloqueio de raios UV até 99%",
          "Reflexo externo que valoriza a fachada",
          "Durabilidade de 10 a 20 anos",
        ]}
        applications={[
          "Fachadas comerciais e corporativas",
          "Residências modernas e de alto padrão",
          "Escritórios, salas de reunião e recepções",
          "Lojas, clínicas e consultórios",
          "Apartamentos com vista direta para vizinhos",
          "Áreas externas, gourmet e coberturas envidraçadas",
        ]}
        specs={[
          { k: "Efeito externo", v: "Espelho de alta reflexão" },
          { k: "Visibilidade interna", v: "Clara (durante o dia)" },
          { k: "Privacidade diurna", v: "Total" },
          { k: "Redução de calor", v: "Até 85%" },
          { k: "Bloqueio UV", v: "99%" },
          { k: "Estética", v: "Premium / sofisticada" },
          { k: "Durabilidade", v: "10 a 20 anos" },
          { k: "Garantia", v: "Sim" },
        ]}
      />
    </Layout>
  ),
});
