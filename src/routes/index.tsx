import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { HeroSlider } from "@/components/HeroSlider";
import { Authority, Solutions, Advantages, Testimonials, Partners, Faq, FinalCta, WorksPreview } from "@/components/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Protec Películas — Películas Premium em Campinas" },
      { name: "description", content: "Películas profissionais para residências, empresas e comércios em Campinas. Fumê, semi-refletiva, segurança e privacidade com instalação especializada." },
      { property: "og:title", content: "Protec Películas — Películas Premium em Campinas" },
      { property: "og:description", content: "Conforto, privacidade e proteção UV com acabamento premium." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <Layout>
      <HeroSlider />
      <Authority />
      <Solutions />
      <WorksPreview />
      <Advantages />
      <Testimonials />
      <Partners />
      <Faq />
      <FinalCta />
    </Layout>
  );
}
