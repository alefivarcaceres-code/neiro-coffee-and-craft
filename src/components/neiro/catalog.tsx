import { PENDING, classicProducts, orderMessage, products, waLink, type Product } from "./site-data";
import { SectionHeading, WhatsAppButton } from "./layout";
import { Reveal } from "./reveal";

function ProductCard({
  product,
  index,
  title,
  orderLabel,
}: {
  product: Product;
  index: number;
  title: string;
  orderLabel: string;
}) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="group flex h-full flex-col border border-border bg-card">
        <a
          href={waLink(orderMessage(orderLabel))}
          target="_blank"
          rel="noreferrer"
          aria-label={`Pedir NEIRO Coffee ${orderLabel} por WhatsApp`}
          onClick={() =>
            window.__lovableEvents?.track?.("project.product_card_clicked", {
              presentation: product.id,
            })
          }
          className="relative block aspect-[4/5] overflow-hidden bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-copper"
        >
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-[1.12] object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.2]"
          />
        </a>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="display text-3xl text-foreground">{title}</h3>
            <p className="text-lg font-light text-copper-deep">{product.price}</p>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5">
            {product.ficha.map((field) => (
              <div key={field.label}>
                <dt className="eyebrow text-[0.55rem] text-muted-foreground">{field.label}</dt>
                <dd
                  className={
                    field.value === PENDING
                      ? "mt-1 text-xs italic text-muted-foreground/70"
                      : "mt-1 text-xs text-foreground"
                  }
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto pt-7">
            <WhatsAppButton
              message={orderMessage(orderLabel)}
              label="Pedir por WhatsApp"
              presentation={product.id}
              className="w-full"
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Catalog() {
  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          index="01 — El café"
          title="Cuatro variedades y el clásico de siempre"
          intro="Las variedades van en bolsa de 1 kg, tostado medio, de 1800 msnm. El clásico sigue en 250 g, 500 g y 1 kg. Todo se pide por WhatsApp, en grano o molido."
        />
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          Los datos de la ficha que todavía no están confirmados aparecen como «{PENDING}». Se
          completan cuando el tostador los valide.
        </p>
      </div>

      <h3 className="eyebrow mt-16 text-xs text-copper-deep">Las variedades — 1 kg</h3>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            title={product.name}
            orderLabel={product.name}
          />
        ))}
      </div>

      <h3 className="eyebrow mt-20 text-xs text-copper-deep">El clásico — tres formatos</h3>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {classicProducts.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            title={product.presentation}
            orderLabel={`el clásico de ${product.presentation}`}
          />
        ))}
      </div>
    </section>
  );
}
