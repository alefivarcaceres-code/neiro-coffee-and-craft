import { IconCupping, IconRoast, IconTradition } from "./icons";
import { Reveal } from "./reveal";

const pillars = [
  {
    icon: IconTradition,
    title: "Tradición cafetera",
    text: "Un oficio que se transmite en familia: NEIRO nace del café que se vive en casa, de generación en generación.",
  },
  {
    icon: IconRoast,
    title: "Tostado cuidadoso",
    text: "Tostamos en pequeños lotes, siguiendo el punto de cada grano en la tostadora de muestras.",
  },
  {
    icon: IconCupping,
    title: "Experiencia de especialidad",
    text: "Formación en barismo, tueste y catación, con una visión clara: llevar el café boliviano al mundo.",
  },
];

export function ValueProps() {
  return (
    <section aria-label="Qué hace diferente a Neiro" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-3">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 90} className="bg-card">
            <div className="flex h-full flex-col px-6 py-12 md:px-8 md:py-16">
              <pillar.icon className="h-9 w-9 text-copper-deep" />
              <h2 className="display mt-7 text-2xl text-foreground">{pillar.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
