import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { FilmPage } from "@/components/FilmPage";

export const Route = createFileRoute("/pelicula-privacidade")({
  head: () => ({
    meta: [
      { title: "Película de Privacidade — Protec Películas" },
      { name: "description", content: "Película de Privacidade: efeito fosco e jateado, privacidade total em banheiros, divisórias e ambientes íntimos. Estética premium sem abrir mão da luz natural." },
      { property: "og:title", content: "Película de Privacidade — Protec Películas" },
      { property: "og:description", content: "Privacidade total com acabamento fosco e jateado para qualquer ambiente." },
    ],
    links: [{ rel: "canonical", href: "/pelicula-privacidade" }],
  }),
  component: () => (
    <Layout>
      <FilmPage
        name="Película de Privacidade"
        heroImages={[
          "https://images.unsplash.com/photo-1765766600457-abfd14dd502c?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1754825653975-66b691e6938e?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1550909092-ba2d63e317b0?auto=format&fit=crop&w=1920&q=85",
          "https://images.unsplash.com/photo-1668910224571-8ee63c306d89?auto=format&fit=crop&w=1920&q=85",
        ]}
        intro="Privacidade total com estética sofisticada: efeito fosco e jateado para banheiros, divisórias, quartos e qualquer ambiente que exija discrição sem abrir mão do visual elegante."
        whatTitle="Privacidade total com elegância"
        what="A película de privacidade transforma vidros comuns em superfícies com efeito fosco, jateado ou texturizado — eliminando a visibilidade sem bloquear a passagem de luz. Ideal para banheiros, box de vidro, divisórias de escritório, quartos e ambientes íntimos, substituindo o vidro jateado com muito mais facilidade e custo reduzido."
        benefits={[
          "Privacidade total em qualquer horário (dia e noite)",
          "Efeito fosco, jateado e texturizado",
          "Passagem de luz natural preservada",
          "Substitui vidro jateado com custo menor",
          "Ideal para box de banheiro e divisórias",
          "Bloqueio de raios UV até 99%",
          "Acabamento elegante e moderno",
          "Fácil aplicação sem troca do vidro",
        ]}
        applications={[
          "Box de banheiro e áreas molhadas",
          "Divisórias de vidro em escritórios",
          "Quartos, suítes e ambientes íntimos",
          "Salas de reunião com privacidade",
          "Lojas e vitrines com exposição controlada",
          "Consultórios, clínicas e hospitais",
          "Áreas de recepção e corredores",
        ]}
        specs={[
          { k: "Acabamentos disponíveis", v: "Fosco, jateado, texturizado" },
          { k: "Privacidade", v: "Total (dia e noite)" },
          { k: "Passagem de luz", v: "Sim — luz difusa preservada" },
          { k: "Bloqueio UV", v: "99%" },
          { k: "Estética", v: "Elegante e sofisticada" },
          { k: "Aplicação", v: "Residencial e corporativa" },
          { k: "Durabilidade", v: "10 a 15 anos" },
          { k: "Garantia", v: "Sim" },
        ]}
      />
    </Layout>
  ),
});
