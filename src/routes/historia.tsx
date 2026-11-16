import { createFileRoute } from "@tanstack/react-router";

import beans from "@/assets/beans.jpg.asset.json";
import cupping from "@/assets/cupping.jpg.asset.json";
import v60 from "@/assets/v60.jpg.asset.json";
import {
  BackToCatalog,
  FloatingWhatsApp,
  SiteFooter,
  SiteHeader,
  WhatsAppButton,
} from "@/components/neiro/layout";
import { Reveal } from "@/components/neiro/reveal";
import { orderMessage } from "@/components/neiro/site-data";

export const Route = createFileRoute("/historia")({
  head: () => ({
    meta: [
      { title: "La historia de Santiago — Neiro Coffee Roasters" },
      {
        name: "description",
        content:
          "Santiago, 15 años, familia cafetera de Tarija. Barismo, tueste y catación en Alquimia, Amor Perfecto y Lohas Beans. Así nació NEIRO: tradición e innovación para llevar el café boliviano al mundo.",
      },
      {
        property: "og:title",
        content: "La historia de Santiago — Neiro Coffee Roasters",
      },
      {
        property: "og:description",
        content:
          "Una nueva generación, una tradición cafetera: cómo nació NEIRO en Tarija, Bolivia.",
      },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "es_BO" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Historia,
});

const chapters = [
  {
    n: "I",
    title: "El origen en casa",
    text: "Soy Santiago, tengo 15 años y vengo de una familia cafetera. Mi pasión por el café nace de una tradición familiar transmitida por mi papá: el café se vivía en casa antes de convertirse en un proyecto.",
  },
  {
    n: "II",
    title: "La formación",
    text: "A los 14 años comencé a profundizar en el mundo del café de especialidad. Me he formado en barismo, tueste y catación, con experiencias de aprendizaje en Alquimia, Amor Perfecto y Lohas Beans, donde tuve la oportunidad de capacitarme en tueste junto a Juan José Aristizábal.",
  },
  {
    n: "III",
    title: "La visión",
    text: "Hoy, a través de NEIRO, busco unir tradición e innovación, con una visión clara: llevar el café boliviano al mundo.",
  },
];

function Historia() {
  return (
    <div className="bg-background font-sans text-foreground">
      <SiteHeader />

      <header className="relative overflow-hidden bg-espresso text-espresso-foreground">
        <img
          src={cupping.url}
          alt="Mesa de catación de café"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/70 to-espresso" />
        <div className="relative mx-auto max-w-3xl px-5 pb-16 pt-36 text-center md:px-8 md:pb-24 md:pt-44">
          <p className="eyebrow text-copper-light">La historia</p>
          <h1 className="display mt-6 text-[2.4rem] sm:text-5xl md:text-6xl">
            Una nueva generación.
            <br />
            Una tradición cafetera.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-espresso-foreground/70 md:text-base">
            Quién está detrás de NEIRO, cómo aprendió el oficio y hacia dónde quiere llevar el café
            boliviano.
          </p>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
          <div className="space-y-14">
            {chapters.map((chapter, i) => (
              <Reveal key={chapter.n} delay={i * 60}>
                <article>
                  <div className="flex items-baseline gap-5">
                    <span className="display text-3xl text-copper-deep">{chapter.n}</span>
                    <h2 className="display text-3xl text-foreground md:text-4xl">
                      {chapter.title}
                    </h2>
                  </div>
                  <p className="mt-5 leading-relaxed text-muted-foreground">{chapter.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <blockquote className="mt-16 border-t border-b border-border py-10 text-center">
            <p className="display text-3xl font-light italic text-foreground md:text-4xl">
              NEIRO — Tradition meets innovation.
            </p>
          </blockquote>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
            <img
              src={v60.url}
              alt="Preparación de café en filtro V60"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src={beans.url}
              alt="Granos de café tostado"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover sm:mt-12"
            />
          </div>
        </section>

        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-20">
            <h2 className="display text-3xl text-foreground md:text-4xl">
              Probá el café de esta historia
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Son cuatro variedades —Catuai lavado, Catuai honey, Pacamara lavado y Java lavado—
              en bolsas de 1 kg, más el clásico en 250 g, 500 g y 1 kg, tostadas en pequeños lotes
              y empacadas al pedido, en grano o molido.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppButton
                message={orderMessage()}
                label="Pedir por WhatsApp"
                presentation="historia_page"
              />
              <BackToCatalog />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
