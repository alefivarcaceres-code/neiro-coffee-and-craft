import { Link } from "@tanstack/react-router";

import v60 from "@/assets/v60.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import { ArrowRight } from "./icons";
import { SectionHeading } from "./layout";
import { Reveal } from "./reveal";

export function Story() {
  return (
    <section id="nuestra-historia" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8 md:py-32">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <img
              src={v60.url}
              alt="Preparación de café en filtro V60"
              loading="lazy"
              decoding="async"
              className="aspect-[3/4] w-full object-cover"
            />
            <img
              src={pour.url}
              alt="Vertido de agua sobre café molido"
              loading="lazy"
              decoding="async"
              className="mt-10 aspect-[3/4] w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading index="03 — Nuestra historia" title="Una nueva generación. Una tradición cafetera." />

          <p className="mt-8 leading-relaxed text-muted-foreground">
            Soy Santiago, tengo 15 años y vengo de una familia cafetera. Mi pasión por el café nace
            de una tradición familiar transmitida por mi papá.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            A los 14 años comencé a profundizar en el mundo del café de especialidad. Me he formado
            en barismo, tueste y catación, con experiencias de aprendizaje en Alquimia, Amor
            Perfecto y Lohas Beans, donde tuve la oportunidad de capacitarme en tueste junto a Juan
            José Aristizábal.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Hoy, a través de NEIRO, busco unir tradición e innovación, con una visión clara: llevar
            el café boliviano al mundo.
          </p>

          <blockquote className="mt-10 border-l border-copper pl-5 text-xl font-light italic text-foreground">
            NEIRO — Tradition meets innovation.
          </blockquote>

          <Link
            to="/historia"
            onClick={() =>
              window.__lovableEvents?.track?.("project.primary_cta_clicked", {
                cta: "story_full_history",
              })
            }
            className="eyebrow mt-10 inline-flex items-center gap-3 text-copper-deep transition-colors hover:text-copper"
          >
            Leer la historia completa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
