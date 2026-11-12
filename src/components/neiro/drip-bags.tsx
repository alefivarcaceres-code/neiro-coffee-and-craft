import dripBag from "@/assets/drip-bag-tight.jpg.asset.json";
import { PENDING, orderMessage } from "./site-data";
import { SectionHeading, WhatsAppButton } from "./layout";
import { Reveal } from "./reveal";

const steps = [
  { n: "1", text: "Cortá el sobre por la línea punteada." },
  { n: "2", text: "Colgalo en la taza con las orejitas del filtro." },
  { n: "3", text: "Verté agua caliente en círculos y esperá a que gotee." },
];

export function DripBags() {
  return (
    <section id="drip-bags" className="bg-oliva-deep text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-32">
        <Reveal>
          <div className="relative aspect-[3/4] overflow-hidden bg-arena md:aspect-[2/3]">
            <img
              src={dripBag.url}
              alt="Sobre de drip bag de café molido Neiro"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center brightness-[1.18] mix-blend-multiply"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            index="02 — Drip bags"
            title="Café de filtro, sin equipamiento"
            intro="Cada sobre trae café molido dentro de un filtro de goteo listo para colgar en la taza. No necesitás balanza, molinillo ni filtros: solo agua caliente y una taza."
            tone="light"
          />

          <ol className="mt-10 space-y-5 border-t border-secondary-foreground/20 pt-8">
            {steps.map((step) => (
              <li key={step.n} className="flex items-start gap-5">
                <span className="display w-6 shrink-0 text-2xl text-copper-light">{step.n}</span>
                <span className="text-sm leading-relaxed text-secondary-foreground/85">
                  {step.text}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-t border-secondary-foreground/20 pt-6 text-xs">
            <p className="text-secondary-foreground/60">
              Presentaciones disponibles:{" "}
              <span className="italic text-secondary-foreground/85">{PENDING}</span>
            </p>
            <p className="text-secondary-foreground/60">
              Precio: <span className="italic text-secondary-foreground/85">{PENDING}</span>
            </p>
          </div>

          <div className="mt-9">
            <WhatsAppButton
              message={orderMessage("drip bags")}
              label="Consultar por WhatsApp"
              presentation="drip_bag"
              variant="copper"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
