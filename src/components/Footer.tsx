import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { COMPANY, WHATSAPP_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] text-white/80 pt-20 pb-10">
      <div className="container-px max-w-[1400px] mx-auto grid gap-12 lg:grid-cols-4">
        <div>
          <Logo white />
          <p className="mt-5 text-sm text-white/60 max-w-xs">
            Películas eficientes com instalação especializada e acabamento premium para residências, empresas e comércios.
          </p>
          <div className="flex gap-3 mt-6">
            <a href={COMPANY.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 transition">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">Nossas Películas</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/pelicula-fume" className="hover:text-white">Película Fumê</Link></li>
            <li><Link to="/pelicula-espelhada" className="hover:text-white">Película Espelhada</Link></li>
            <li><Link to="/pelicula-semi-refletiva" className="hover:text-white">Película Semi-Refletiva</Link></li>
            <li><Link to="/pelicula-seguranca" className="hover:text-white">Película de Segurança</Link></li>
            <li><Link to="/pelicula-privacidade" className="hover:text-white">Película de Privacidade</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">Empresa</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/trabalhos-realizados" className="hover:text-white">Trabalhos Realizados</Link></li>
            <li><Link to="/quem-somos" className="hover:text-white">Quem Somos</Link></li>
            <li><Link to="/contato" className="hover:text-white">Contato</Link></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">Contato</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 text-[var(--electric)] shrink-0" /> {COMPANY.address}</li>
            <li className="flex gap-3"><Phone className="w-4 h-4 mt-0.5 text-[var(--electric)] shrink-0" /> <a href={`tel:${COMPANY.phone.replace(/\D/g, "")}`} className="hover:text-white">{COMPANY.phone}</a></li>
            <li className="flex gap-3"><Mail className="w-4 h-4 mt-0.5 text-[var(--electric)] shrink-0" /> <a href={`mailto:${COMPANY.email}`} className="hover:text-white break-all">{COMPANY.email}</a></li>
            <li className="flex gap-3"><Clock className="w-4 h-4 mt-0.5 text-[var(--electric)] shrink-0" /> {COMPANY.hours}</li>
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white text-sm px-5 py-3 rounded-full hover:brightness-110 transition"
          >
            <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
          </a>
        </div>
      </div>
      <div className="container-px max-w-[1400px] mx-auto mt-16 pt-8 border-t border-white/10 text-xs text-white/40 flex flex-col md:flex-row justify-between gap-2">
        <p>© {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.</p>
        <p>Atendemos toda a região metropolitana de Campinas.</p>
      </div>
    </footer>
  );
}
