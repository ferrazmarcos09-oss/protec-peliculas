import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";

const films = [
  { to: "/pelicula-fume", label: "Película Fumê" },
  { to: "/pelicula-espelhada", label: "Película Espelhada" },
  { to: "/pelicula-semi-refletiva", label: "Película Semi-Refletiva" },
  { to: "/pelicula-seguranca", label: "Película de Segurança" },
  { to: "/pelicula-privacidade", label: "Película de Privacidade" },
] as const;

const nav = [
  { to: "/", label: "Home" },
  { to: "/trabalhos-realizados", label: "Trabalhos de Sucesso" },
  { to: "/quem-somos", label: "Quem Somos" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [filmsOpen, setFilmsOpen] = useState(false);
  const [mFilmsOpen, setMFilmsOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openFilms = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setFilmsOpen(true);
  };
  const scheduleCloseFilms = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setFilmsOpen(false), 120);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass border-b border-white/5 py-3" : "py-5"
      }`}
    >
      <div className="container-px max-w-[1400px] mx-auto flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="Protec Películas — Home">
          <Logo white />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            className="text-sm text-white/80 hover:text-white px-3 py-2 rounded-md transition-colors"
            activeProps={{ className: "text-white bg-white/10" }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>

          <div className="relative" onMouseEnter={openFilms} onMouseLeave={scheduleCloseFilms}>
            <button
              type="button"
              onClick={() => setFilmsOpen((v) => !v)}
              className={`text-sm px-3 py-2 rounded-md transition-colors inline-flex items-center gap-1 ${
                filmsOpen ? "text-white bg-white/10" : "text-white/80 hover:text-white"
              }`}
              aria-expanded={filmsOpen}
              aria-haspopup="true"
            >
              Nossas Películas
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${filmsOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 transition-all ${
                filmsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="rounded-2xl bg-[var(--navy-deep)]/95 backdrop-blur-xl border border-white/10 shadow-premium overflow-hidden p-2">
                {films.map((f) => (
                  <Link
                    key={f.label}
                    to={f.to}
                    onClick={() => setFilmsOpen(false)}
                    className="block text-sm text-white/85 hover:text-white hover:bg-white/10 px-4 py-2.5 rounded-lg transition-colors"
                  >
                    {f.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {nav.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-white/80 hover:text-white px-3 py-2 rounded-md transition-colors"
              activeProps={{ className: "text-white bg-white/10" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label="Menu"
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden container-px max-w-[1400px] mx-auto mt-4 pb-4 flex flex-col gap-1 animate-fade-in">
          <Link to="/" onClick={() => setOpen(false)} className="text-white/85 py-2.5 px-3 rounded-md hover:bg-white/10">
            Home
          </Link>
          <button
            type="button"
            onClick={() => setMFilmsOpen((v) => !v)}
            className="text-white/85 py-2.5 px-3 rounded-md hover:bg-white/10 inline-flex items-center justify-between"
          >
            Nossas Películas
            <ChevronDown className={`w-4 h-4 transition-transform ${mFilmsOpen ? "rotate-180" : ""}`} />
          </button>
          {mFilmsOpen && (
            <div className="pl-4 flex flex-col gap-1">
              {films.map((f) => (
                <Link
                  key={f.label}
                  to={f.to}
                  onClick={() => setOpen(false)}
                  className="text-white/75 hover:text-white py-2 px-3 rounded-md hover:bg-white/10 text-sm"
                >
                  {f.label}
                </Link>
              ))}
            </div>
          )}
          {nav.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="text-white/85 py-2.5 px-3 rounded-md hover:bg-white/10"
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
