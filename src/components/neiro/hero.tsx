import { Link } from "@tanstack/react-router";

import heroBarista from "@/assets/hero-barista.jpg.asset.json";
import { ArrowRight } from "./icons";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-espresso lg:grid lg:grid-cols-[1.02fr_0.98fr]">
      <div className="relative order-2 flex flex-col justify-end px-5 pb-28 pt-14 md:px-8 md:pb-24 lg:order-none lg:justify-center lg:pb-0 lg:pt-32">
        <p className="eyebrow text-copper-light">Tarija, Bolivia · Café de especialidad</p>

        <h1 className="display mt-7 max-w-2xl text-[2.7rem] text-espresso-foreground sm:text-6xl lg:text-7xl">
          Café boliviano,
          <br className="hidden sm:block" /> tostado con propósito.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso-foreground/75 md:text-lg">
          De nuestra tradición cafetera a tu taza. Café de especialidad, tostado en pequeños lotes
          en Tarija.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href="/#catalogo"
            onClick={() =>
              window.__lovableEvents?.track?.("project.primary_cta_clicked", {
                cta: "hero_catalog",
              })
            }
            className="eyebrow inline-flex items-center justify-center gap-3 bg-copper px-7 py-4 text-espresso transition-colors hover:bg-espresso-foreground active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
          >
            Descubrir nuestro café
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/historia"
            onClick={() =>
              window.__lovableEvents?.track?.("project.primary_cta_clicked", {
                cta: "hero_history",
              })
            }
            className="eyebrow inline-flex items-center justify-center border border-espresso-foreground/35 px-7 py-4 text-espresso-foreground transition-colors hover:border-copper hover:text-copper active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
          >
            Conocer nuestra historia
          </Link>
        </div>
      </div>

      <div className="relative order-1 min-h-[44svh] lg:order-none lg:min-h-[100svh]">
        <img
          src={heroBarista.url}
          alt="Santiago sirviendo agua caliente desde una pava de cuello de ganso sobre un filtro de café"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_32%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/20 via-transparent to-espresso lg:bg-gradient-to-r lg:from-espresso lg:via-espresso/25 lg:to-transparent" />
      </div>
    </section>
  );
}
