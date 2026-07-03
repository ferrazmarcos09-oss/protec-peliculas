import logoSrc from "@/assets/logo-protec.png";

export function Logo({ white = false, className = "" }: { white?: boolean; className?: string }) {
  return (
    <img
      src={logoSrc}
      alt="Protec Películas"
      className={`h-11 md:h-12 w-auto select-none ${white ? "brightness-0 invert" : ""} ${className}`}
      draggable={false}
    />
  );
}
