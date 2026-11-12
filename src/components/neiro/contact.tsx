import { ADDRESS, MAPS, PENDING, WHATSAPP_LABEL, orderMessage, socials, waLink } from "./site-data";
import { SectionHeading, WhatsAppButton } from "./layout";
import { socialIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contacto" className="bg-espresso text-espresso-foreground">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-14 md:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              index="06 — Pedidos y contacto"
              title="Tu próximo gran café comienza aquí."
              tone="light"
            />

            <div className="mt-10">
              <WhatsAppButton
                message={orderMessage("250 g")}
                label="Hacer mi pedido por WhatsApp"
                presentation="contact_section"
                variant="copper"
              />
            </div>

            <div className="mt-12 space-y-8 border-t border-espresso-foreground/15 pt-8">
              <div>
                <p className="eyebrow text-copper-light">WhatsApp</p>
                <a
                  href={waLink(orderMessage("250 g"))}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    window.__lovableEvents?.track?.("project.whatsapp_order_clicked", {
                      presentation: "contact_number",
                    })
                  }
                  className="mt-3 flex items-center gap-3 text-lg font-light text-espresso-foreground/90 transition-colors hover:text-copper"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {WHATSAPP_LABEL}
                </a>
              </div>

              <div>
                <p className="eyebrow text-copper-light">Seguinos</p>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Neiro en ${social.name}`}
                      onClick={() =>
                        window.__lovableEvents?.track?.("project.social_profile_clicked", {
                          network: social.name.toLowerCase(),
                        })
                      }
                      className="flex items-center gap-3 text-sm tracking-wider text-espresso-foreground/80 transition-colors hover:text-copper"
                    >
                      {socialIcon(social.name, "h-4 w-4")}
                      {social.handle}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow text-copper-light">Dónde estamos</p>
                <p className="mt-3 text-lg font-light">{ADDRESS.street}</p>
                <p className="text-sm text-espresso-foreground/60">{ADDRESS.city}</p>
                <div className="mt-5 flex flex-wrap gap-4">
                  <a
                    href={MAPS.google}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      window.__lovableEvents?.track?.("project.primary_cta_clicked", {
                        cta: "map_google",
                      })
                    }
                    className="eyebrow border border-espresso-foreground/30 px-5 py-3 transition-colors hover:border-copper hover:text-copper"
                  >
                    Abrir en Google Maps
                  </a>
                  <a
                    href={MAPS.apple}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      window.__lovableEvents?.track?.("project.primary_cta_clicked", {
                        cta: "map_apple",
                      })
                    }
                    className="eyebrow border border-espresso-foreground/30 px-5 py-3 transition-colors hover:border-copper hover:text-copper"
                  >
                    Cómo llegar
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <p className="text-xs text-espresso-foreground/55">
                  Horarios de atención:{" "}
                  <span className="italic text-espresso-foreground/80">{PENDING}</span>
                </p>
                <p className="text-xs text-espresso-foreground/55">
                  Entregas y métodos de pago:{" "}
                  <span className="italic text-espresso-foreground/80">{PENDING}</span>
                </p>
              </div>
            </div>
          </div>

          <Reveal className="self-center">
            <iframe
              title="Mapa de la ubicación de Neiro Coffee Roasters en Calle Timoteo Raña, Tarija"
              className="h-[26rem] w-full border border-espresso-foreground/15 invert-[0.9] hue-rotate-180 saturate-[0.55] md:h-[34rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={MAPS.embed}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
