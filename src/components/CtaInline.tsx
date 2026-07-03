import { MessageCircle, Check } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

const trust = [
  "Atendimento especializado",
  "Instalação profissional",
  "Produtos de alta qualidade",
  "Atendimento em toda região metropolitana de Campinas",
  "Garantia conforme modelo da película",
];

interface CtaInlineProps {
  variant?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}

export function CtaInline({ variant = "light", align = "center", className = "" }: CtaInlineProps) {
  const isDark = variant === "dark";
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col ${alignCls} gap-5 ${className}`}>
      <div className={`flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold shadow-premium transition ${
            isDark
              ? "bg-white text-[var(--navy-deep)] hover:bg-[var(--electric)] hover:text-white"
              : "bg-[var(--navy-deep)] text-white hover:bg-[var(--electric)]"
          }`}
        >
          Solicitar Orçamento
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-[var(--whatsapp)] text-white px-7 py-4 rounded-full font-semibold hover:brightness-110 transition"
        >
          <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
        </a>
      </div>
      <ul
        className={`flex flex-wrap gap-x-5 gap-y-2 text-xs ${
          isDark ? "text-white/75" : "text-muted-foreground"
        } ${align === "center" ? "justify-center" : ""}`}
      >
        {trust.map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <Check className={`w-3.5 h-3.5 ${isDark ? "text-[var(--electric)]" : "text-[var(--electric)]"}`} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
