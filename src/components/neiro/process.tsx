import beans from "@/assets/beans.jpg.asset.json";
import cupping from "@/assets/cupping.jpg.asset.json";
import roaster from "@/assets/roaster.jpg.asset.json";
import bagsAll from "@/assets/bags-all.jpg.asset.json";
import { SectionHeading } from "./layout";
import { Reveal } from "./reveal";

const stages = [
  {
    n: "01",
    title: "El grano",
    text: "Grano seleccionado que se trabaja en pequeños lotes, no en producción masiva.",
    img: beans.url,
    alt: "Granos de café tostado",
  },
  {
    n: "02",
    title: "Tueste",
    text: "Seguimos el punto de cada lote en la tostadora de muestras, lote por lote.",
    img: roaster.url,
    alt: "Tostadora de muestras de café",
  },
  {
    n: "03",
    title: "Catación",
    text: "El café se cata: así se conoce su perfil antes de que llegue a tu taza.",
    img: cupping.url,
    alt: "Cata de café en mesa de catación",
  },
  {
    n: "04",
    title: "Empaque al pedido",
    text: "Se empaca al pedido: las variedades en bolsas de 1 kg y el clásico en 250 g, 500 g y 1 kg, en grano entero o molido a elección.",
    img: bagsAll.url,
    alt: "Bolsas de café Neiro de 1 kg, 500 g y 250 g",
  },
];

export function Process() {
  return (
    <section id="proceso" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="04 — Del grano a la taza"
        title="El camino de cada lote"
        intro="Un recorrido corto por lo que pasa antes de que el café llegue a tu casa."
      />

      <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, i) => (
          <Reveal key={stage.n} delay={i * 80}>
            <div className="flex h-full flex-col">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                <img
                  src={stage.img}
                  alt={stage.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-[1.1] object-cover"
                />
              </div>
              <p className="eyebrow mt-6 text-copper-deep">{stage.n}</p>
              <h3 className="display mt-3 text-2xl text-foreground">{stage.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
