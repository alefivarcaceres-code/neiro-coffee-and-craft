import { partners, reviews } from "./site-data";
import { SectionHeading } from "./layout";
import { Reveal } from "./reveal";

/** Datos que sí están confirmados sobre el producto. */
const facts = [
  { label: "Cuatro variedades y el clásico", text: "Catuai lavado, Catuai honey, Pacamara lavado y Java lavado en 1 kg, más el clásico en 250 g, 500 g y 1 kg." },
  { label: "Pequeños lotes", text: "Tostado en cantidades pequeñas, no en producción masiva." },
  { label: "Al pedido", text: "Se empaca cuando pedís, no desde stock antiguo." },
];

export function Trust() {
  return (
    <section id="confianza" className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SectionHeading
          index="05 — Experiencia y confianza"
          title="Lo que sabemos, y con quién caminamos"
          intro="Sin reseñas inventadas: cuando tengamos opiniones verificadas de clientes, este espacio las muestra."
        />

        {/* Módulo de reseñas: preparado y oculto hasta tener contenido real. */}
        {reviews.length > 0 && (
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <figure key={review.name} className="border border-border bg-background p-6">
                <blockquote className="text-sm leading-relaxed text-foreground">
                  “{review.text}”
                </blockquote>
                <figcaption className="eyebrow mt-5 text-muted-foreground">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <dl className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-card p-6 md:p-8">
              <dt className="eyebrow text-copper-deep">{fact.label}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{fact.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-20">
          <h3 className="display text-3xl text-foreground">Los que nos acompañan</h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Marcas amigas que comparten la pasión por el trabajo bien hecho.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {partners.map((partner) => (
              <Reveal key={partner.name}>
                <div
                  className={`flex aspect-[4/3] items-center justify-center overflow-hidden ${partner.tile}`}
                >
                  <img
                    src={partner.img}
                    alt={`Logo de ${partner.name}`}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${partner.fit}`}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
