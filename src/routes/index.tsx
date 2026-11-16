import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter, SiteHeader, FloatingWhatsApp } from "@/components/neiro/layout";
import { Hero } from "@/components/neiro/hero";
import { ValueProps } from "@/components/neiro/value-props";
import { Catalog } from "@/components/neiro/catalog";
import { DripBags } from "@/components/neiro/drip-bags";
import { Story } from "@/components/neiro/story";
import { Process } from "@/components/neiro/process";
import { Trust } from "@/components/neiro/trust";
import { Contact } from "@/components/neiro/contact";
import { classicProducts, products, socials, WHATSAPP } from "@/components/neiro/site-data";

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Neiro Coffee Roasters",
  description:
    "Café de especialidad tostado en pequeños lotes en Tarija, Bolivia. Cuatro variedades —Catuai lavado, Catuai honey, Pacamara lavado y Java lavado— en bolsas de 1 kg, el clásico en 250 g, 500 g y 1 kg, más drip bags.",
  telephone: `+${WHATSAPP}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Timoteo Raña",
    addressLocality: "Tarija",
    addressCountry: "BO",
  },
  sameAs: socials.map((social) => social.url),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Café NEIRO",
    itemListElement: [...products, ...classicProducts].map((product) => ({
      "@type": "Offer",
      price: product.price.replace(/\D/g, ""),
      priceCurrency: "BOB",
      itemOffered: {
        "@type": "Product",
        name: `NEIRO Coffee ${product.name} ${product.presentation}`,
        description: product.description,
        brand: { "@type": "Brand", name: "NEIRO" },
        weight: {
          "@type": "QuantitativeValue",
          weightValue: product.weight.replace(/\D/g, ""),
          weightUnit: product.weight.includes("kg") ? "KGM" : "GRM",
        },
      },
    })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Neiro Coffee Roasters — Café de especialidad tostado en Tarija, Bolivia",
      },
      {
        name: "description",
        content:
          "Café boliviano tostado con propósito: cuatro variedades de especialidad en bolsas de 1 kg —Catuai lavado (Bs 240), Catuai honey, Pacamara lavado y Java lavado (Bs 270)— el clásico en 250 g (Bs 67), 500 g (Bs 135) y 1 kg (Bs 270), más drip bags. Tostado en pequeños lotes en Tarija y pedido por WhatsApp, en grano o molido.",
      },
      { property: "og:title", content: "Neiro Coffee Roasters — Café boliviano, tostado con propósito" },
      {
        property: "og:description",
        content:
          "Café de especialidad tostado en pequeños lotes en Tarija. Pedí tu variedad en 1 kg o el clásico en 250 g, 500 g o 1 kg por WhatsApp, en grano o molido.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_BO" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(productSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background font-sans text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <ValueProps />
        <Catalog />
        <DripBags />
        <Story />
        <Process />
        <Trust />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
