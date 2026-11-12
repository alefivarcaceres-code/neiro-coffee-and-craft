import { createFileRoute } from "@tanstack/react-router";
import pour from "@/assets/pour.jpg.asset.json";
import cupping from "@/assets/cupping.jpg.asset.json";
import v60 from "@/assets/v60.jpg.asset.json";
import beans from "@/assets/beans.jpg.asset.json";
import roaster from "@/assets/roaster.jpg.asset.json";
import bag250 from "@/assets/bag-250.jpg.asset.json";
import bag500 from "@/assets/bag-500.jpg.asset.json";
import dripBag from "@/assets/drip-bag.jpg.asset.json";
import logoKavia from "@/assets/logo-kavia.jpg.asset.json";
import logoCriollito from "@/assets/logo-el-criollito.jpg.asset.json";
import logoCasaParra from "@/assets/logo-casa-parra.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neiro Coffee Roasters — Café de especialidad en Tarija" },
      {
        name: "description",
        content:
          "Café de especialidad tostado con cuidado. Bolsas de 250 g, 500 g y 1 kg, recetas y la historia de Santiago en Tarija, Bolivia.",
      },
      { property: "og:title", content: "Neiro Coffee Roasters" },
      {
        property: "og:description",
        content: "Café de especialidad tostado en Tarija, Bolivia. Tradición e innovación.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WHATSAPP = "59160257346";
const waLink = (message: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const socials = [
  { name: "Instagram", handle: "aura.coffe.bo", url: "https://www.instagram.com/aura.coffe.bo" },
  { name: "TikTok", handle: "auracoffeeroasters", url: "https://www.tiktok.com/@auracoffeeroasters" },
];

const products = [
  { name: "Bolsa de 250 g", price: "Bs 67" },
  { name: "Bolsa de 500 g", price: "Bs 135" },
  { name: "Bolsa de 1 kg", price: "Bs 270" },
];

const partners = [
  { name: "KÁVIA", img: logoKavia.url, tile: "bg-sage", fit: "object-cover" },
  { name: "El Criollito", img: logoCriollito.url, tile: "bg-ink", fit: "object-cover" },
  { name: "Casa Parra", img: logoCasaParra.url, tile: "bg-ink", fit: "object-contain p-6" },
];

const recipes = [
  {
    name: "V60",
    img: v60.url,
    specs: ["15 g café", "250 ml agua a 93 °C", "Molienda media-fina", "2:30 min"],
    steps: "Enjuaga el filtro, pre-infusiona con 40 ml por 30 s y vierte en espiral en tres tandas hasta completar.",
  },
  {
    name: "Prensa francesa",
    img: beans.url,
    specs: ["30 g café", "500 ml agua a 94 °C", "Molienda gruesa", "4:00 min"],
    steps: "Vierte toda el agua, revuelve suave, tapa sin presionar y baja el émbolo lentamente a los 4 minutos.",
  },
  {
    name: "Cata en casa",
    img: cupping.url,
    specs: ["12 g café", "200 ml agua a 93 °C", "Molienda media", "4:00 min"],
    steps: "Rompe la costra a los 4 minutos, retira la espuma y prueba con cuchara mientras se enfría.",
  },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center leading-none ${className}`}>
      <span className="text-3xl font-light tracking-[0.35em] md:text-4xl">NEIRO</span>
      <span className="mt-1 text-[0.55rem] tracking-[0.5em] text-primary">COFFEE ROASTERS</span>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.171.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z" />
    </svg>
  );
}

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.22.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

function socialIcon(name: string, className: string) {
  return name === "Instagram" ? <InstagramIcon className={className} /> : <TikTokIcon className={className} />;
}

function Index() {
  const nav = [
    ["Productos", "#productos"],
    ["Quién soy", "#quien-soy"],
    ["Recetas", "#recetas"],
    ["Ubicación", "#ubicacion"],
  ];
  return (
    <main className="bg-background font-sans text-foreground">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-20 text-espresso-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <Logo />
          <nav className="hidden gap-8 md:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="eyebrow opacity-80 transition-opacity hover:opacity-100">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-espresso text-espresso-foreground">
        <img src={pour.url} alt="Barista preparando café de filtro" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
          <p className="eyebrow text-accent">Café de especialidad · Tarija</p>
          <p className="mt-8 text-6xl font-extralight tracking-[0.3em] md:text-8xl">NEIRO</p>
          <p className="mt-2 text-xs tracking-[0.6em] text-accent md:text-sm">COFFEE ROASTERS</p>
          <h1 className="mt-8 max-w-3xl text-4xl font-extralight leading-[1.05] md:text-6xl">
            Cada taza, <span className="font-semibold text-accent">tostada</span> con intención.
          </h1>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#productos" className="eyebrow bg-accent px-7 py-4 text-accent-foreground transition-colors hover:bg-espresso-foreground">
              Ver productos
            </a>
            <a href="#recetas" className="eyebrow border border-espresso-foreground/40 px-7 py-4 transition-colors hover:border-accent hover:text-accent">
              Recetas
            </a>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="mx-auto max-w-6xl px-6 py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-primary">01 — Productos</p>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">Café a la venta</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Un solo café, tostado en pequeñas cantidades y empacado al pedido. Cada bolsa lleva variedad, altitud y
            notas de cata.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-[0.95fr_1.25fr]">
          <div className="grid grid-cols-2 gap-px bg-border">
            <div className="flex h-full min-h-56 overflow-hidden bg-paper p-3">
              <img
                src={bag250.url}
                alt="Bolsa de café Neiro de 250 g"
                className="h-full w-full scale-[1.3] object-cover"
              />
            </div>
            <div className="flex h-full min-h-56 overflow-hidden bg-paper p-3">
              <img
                src={bag500.url}
                alt="Bolsa de café Neiro de 500 g"
                className="h-full w-full scale-[1.3] object-cover"
              />
            </div>
          </div>
          <div className="bg-card p-8 md:p-12">
            <p className="eyebrow text-primary">Presentaciones y precios</p>
            <ul className="mt-4">
              {products.map((p) => (
                <li key={p.name} className="border-b border-border py-6 last:border-0">
                  <div className="flex items-baseline justify-between gap-6">
                    <p className="text-xl font-medium whitespace-nowrap">{p.name}</p>
                    <span className="text-2xl font-light">{p.price}</span>
                  </div>
                  <a
                    href={waLink(`Hola Neiro, me interesa este café: ${p.name} — ${p.price}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="eyebrow mt-4 flex items-center justify-center gap-2 border border-primary px-5 py-3 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Me interesa este café
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              Cada bolsa lleva variedad, altitud y notas de cata.
            </p>
          </div>
        </div>

        {/* Drip bags */}
        <div className="mt-6 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-[0.9fr_1.6fr]">
          <div className="flex min-h-[220px] overflow-hidden bg-paper p-4">
            <img src={dripBag.url} alt="Filtro de goteo Neiro en sobre individual" className="h-full w-full scale-[1.45] object-cover" />
          </div>
          <article className="flex flex-col justify-center bg-card p-8">
            <p className="eyebrow text-primary">Formato filtro</p>
            <h3 className="mt-3 text-2xl font-medium">Drip bags de café molido</h3>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Sobre individual con filtro de goteo listo para preparar: solo agua caliente. Escríbenos para precio y packs.
            </p>
            <a
              href={waLink("Hola Neiro, me interesan los drip bags de café")}
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-6 flex w-fit items-center justify-center gap-2 border border-primary px-5 py-3 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Consultar por WhatsApp
            </a>
          </article>
        </div>
      </section>

      {/* Quién soy */}
      <section id="quien-soy" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-28 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <img src={v60.url} alt="Preparando café en V60" className="aspect-[3/4] w-full object-cover" />
            <img src={roaster.url} alt="Tostador de muestras" className="mt-12 aspect-[3/4] w-full object-cover" />
          </div>
          <div>
            <p className="eyebrow text-accent">02 — Quién soy</p>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">Soy Santiago</h2>
            <p className="mt-8 leading-relaxed opacity-85">
              Tengo 15 años y vengo de una familia cafetera. Mi pasión por el café nace de una tradición familiar
              transmitida por mi papá.
            </p>
            <p className="mt-5 leading-relaxed opacity-85">
              A los 14 años comencé a profundizar en el mundo del café de especialidad. Me he formado en barismo, tueste
              y catación, con experiencias de aprendizaje en Alquimia, Amor Perfecto y Lohas Beans, donde tuve la
              oportunidad de capacitarme en tueste junto a Juan José Aristizábal.
            </p>
            <p className="mt-5 leading-relaxed opacity-85">
              Hoy, a través de NEIRO, busco unir tradición e innovación, con una visión clara: llevar el café boliviano
              al mundo.
            </p>
            <blockquote className="mt-10 border-l-2 border-accent pl-5 text-xl font-light italic">
              NEIRO — Tradition meets innovation.
            </blockquote>
            <ul className="mt-10 space-y-4 border-t border-secondary-foreground/20 pt-8">
              {["Barismo", "Tueste", "Catación"].map((t) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="h-px w-8 bg-accent" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recetas */}
      <section id="recetas" className="mx-auto max-w-6xl px-6 py-28">
        <p className="eyebrow text-primary">03 — Recetas</p>
        <h2 className="mt-4 text-4xl font-light md:text-5xl">Prepáralo en casa</h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {recipes.map((r) => (
            <article key={r.name}>
              <div className="overflow-hidden">
                <img src={r.img} alt={r.name} className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <h3 className="mt-6 text-2xl font-medium">{r.name}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                {r.specs.map((s) => (
                  <li key={s} className="border-l-2 border-accent pl-3">{s}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed">{r.steps}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Ubicación */}
      <section id="ubicacion" className="bg-espresso text-espresso-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-accent">04 — Ubicación</p>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">Visítanos</h2>
            <p className="mt-8 text-lg font-light">Calle Timoteo Raña</p>
            <p className="opacity-70">Tarija, Bolivia</p>
            <a
              href="https://maps.apple.com/place?address=Calle%20Timoteo%20Ra%C3%B1a,%20Bolivia&coordinate=-21.517763,-64.738331&name=Calle%20Timoteo%20Ra%C3%B1a&map=h"
              target="_blank"
              rel="noreferrer"
              className="eyebrow mt-10 inline-block bg-accent px-7 py-4 text-accent-foreground transition-colors hover:bg-espresso-foreground"
            >
              Cómo llegar
            </a>
            <div className="mt-10 border-t border-espresso-foreground/15 pt-6">
              <p className="eyebrow text-accent">Seguinos</p>
              <div className="mt-4 flex flex-wrap items-center gap-6">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Neiro en ${s.name}`}
                    className="flex items-center gap-3 opacity-80 transition-opacity hover:opacity-100"
                  >
                    {socialIcon(s.name, "h-5 w-5")}
                    <span className="text-sm tracking-wider">{s.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <iframe
            title="Mapa de Neiro Coffee Roasters"
            className="h-96 w-full rounded-sm border border-espresso-foreground/15 sepia-[15%]"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-64.7433%2C-21.5207%2C-64.7333%2C-21.5147&layer=mapnik&marker=-21.517763%2C-64.738331"
          />
        </div>
      </section>

      {/* Empresas amigas */}
      <section id="empresas-amigas" className="mx-auto max-w-6xl px-6 py-28">
        <p className="eyebrow text-primary">05 — Empresas amigas</p>
        <h2 className="mt-4 text-4xl font-light md:text-5xl">Los que nos acompañan</h2>
        <p className="mt-6 max-w-md text-muted-foreground">
          Marcas amigas que comparten la pasión por el trabajo bien hecho.
        </p>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {partners.map((p) => (
            <div key={p.name} className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm ${p.tile}`}>
              <img src={p.img} alt={`Logo de ${p.name}`} className={`h-full w-full ${p.fit}`} />
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-espresso text-espresso-foreground">
        <div className="border-t border-espresso-foreground/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
            <Logo />
            <div className="flex items-center gap-8">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Neiro en ${s.name}`}
                  className="flex items-center gap-3 opacity-70 transition-opacity hover:opacity-100"
                >
                  {socialIcon(s.name, "h-4 w-4")}
                  <span className="text-xs tracking-wider">{s.handle}</span>
                </a>
              ))}
            </div>
            <p className="text-xs opacity-60">© {new Date().getFullYear()} Neiro Coffee Roasters</p>
          </div>
          <p className="pb-8 text-center text-xs opacity-50">NEIRO — Tradition meets innovation.</p>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={waLink("Hola Neiro, quiero más información sobre tus cafés")}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </main>
  );
}
