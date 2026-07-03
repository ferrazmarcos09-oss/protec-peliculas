import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { MessageCircle, Phone, MapPin, Clock, Mail } from "lucide-react";
import { COMPANY, WHATSAPP_URL } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Protec Películas" },
      { name: "description", content: "Fale com a Protec Películas. Atendimento rápido pelo WhatsApp e orçamento sem compromisso em Campinas e região." },
      { property: "og:title", content: "Contato — Protec Películas" },
      { property: "og:description", content: "Atendimento rápido pelo WhatsApp." },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: () => (
    <Layout>
      <section className="py-24 bg-secondary border-b border-border">
        <div className="container-px max-w-[1100px] mx-auto text-center">
          <span className="text-xs tracking-widest uppercase text-[var(--electric)] font-semibold">Contato</span>
          <h1 className="mt-3 text-4xl lg:text-6xl font-bold text-[var(--navy-deep)]">Fale com a nossa equipe</h1>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">Atendimento rápido e personalizado. Solicite seu orçamento agora mesmo pelo WhatsApp.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white px-7 py-4 rounded-full font-semibold hover:brightness-110 transition shadow-premium">
              <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
            </a>
            <a href={`tel:${COMPANY.phone.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 bg-[var(--navy-deep)] text-white px-7 py-4 rounded-full font-semibold hover:brightness-125 transition">
              <Phone className="w-4 h-4" /> Ligar agora
            </a>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container-px max-w-[1100px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { i: Phone, t: "Telefone / WhatsApp", v: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\D/g, "")}` },
            { i: Mail, t: "E-mail", v: COMPANY.email, href: `mailto:${COMPANY.email}` },
            { i: MapPin, t: "Atendimento", v: "Região metropolitana de Campinas" },
            { i: Clock, t: "Horário", v: COMPANY.hours },
          ].map((c) => {
            const Inner = (
              <>
                <div className="w-12 h-12 mx-auto rounded-xl gradient-electric text-white flex items-center justify-center mb-4">
                  <c.i className="w-5 h-5" />
                </div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.t}</p>
                <p className="mt-1 font-semibold text-[var(--navy-deep)] break-all">{c.v}</p>
              </>
            );
            return c.href ? (
              <a key={c.t} href={c.href} className="p-6 rounded-2xl bg-card border border-border text-center hover-lift block">{Inner}</a>
            ) : (
              <div key={c.t} className="p-6 rounded-2xl bg-card border border-border text-center hover-lift">{Inner}</div>
            );
          })}
        </div>
      </section>
    </Layout>
  ),
});
