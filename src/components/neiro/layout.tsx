import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";
import {
  ADDRESS,
  MAPS,
  WHATSAPP_LABEL,
  orderMessage,
  socials,
  waLink,
} from "./site-data";
import { ArrowRight, WhatsAppIcon, socialIcon } from "./icons";

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "display text-2xl tracking-[0.34em] md:text-3xl",
          tone === "light" ? "text-espresso-foreground" : "text-foreground",
        )}
      >
        NEIRO
      </span>
      <span
        className={cn(
          "mt-1 text-[0.5rem] font-medium tracking-[0.42em]",
          tone === "light" ? "text-copper-light" : "text-copper-deep",
        )}
      >
        COFFEE ROASTERS
      </span>
    </span>
  );
}

const NAV = [
  { label: "Catálogo", href: "/#catalogo" },
  { label: "Drip bags", href: "/#drip-bags" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Contacto", href: "/#contacto" },
];

export function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid || open ? "bg-espresso/95 backdrop-blur-sm" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" aria-label="Neiro Coffee Roasters, ir al inicio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Secciones">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow text-espresso-foreground/75 transition-colors hover:text-espresso-foreground"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/historia"
            className="eyebrow text-espresso-foreground/75 transition-colors hover:text-espresso-foreground"
          >
            Historia
          </Link>
          <a
            href={waLink(orderMessage("250 g"))}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              window.__lovableEvents?.track?.("project.whatsapp_order_clicked", {
                presentation: "header",
              })
            }
            className="eyebrow flex items-center gap-2 bg-copper px-4 py-2.5 text-espresso transition-colors hover:bg-espresso-foreground active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Pedir
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={cn(
              "h-px w-6 bg-espresso-foreground transition-transform",
              open && "translate-y-[3.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "h-px w-6 bg-espresso-foreground transition-transform",
              open && "-translate-y-[3.5px] -rotate-45",
            )}
          />
        </button>
      </div>

      {open && (
        <nav
          aria-label="Menú"
          className="border-t border-espresso-foreground/10 bg-espresso/95 px-5 pb-6 pt-2 backdrop-blur-sm md:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="eyebrow block border-b border-espresso-foreground/10 py-4 text-espresso-foreground/85"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/historia"
            onClick={() => setOpen(false)}
            className="eyebrow block border-b border-espresso-foreground/10 py-4 text-espresso-foreground/85"
          >
            Historia
          </Link>
          <a
            href={waLink(orderMessage("250 g"))}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              setOpen(false);
              window.__lovableEvents?.track?.("project.whatsapp_order_clicked", {
                presentation: "header",
              });
            }}
            className="eyebrow mt-5 flex items-center justify-center gap-2 bg-copper px-4 py-4 text-espresso"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pedir por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}

export function SectionHeading({
  index,
  title,
  intro,
  tone = "dark",
  align = "left",
}: {
  index: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("eyebrow", tone === "dark" ? "text-copper-deep" : "text-copper-light")}>
        {index}
      </p>
      <h2
        className={cn(
          "display mt-4 text-[2.1rem] leading-[1.06] sm:text-5xl",
          tone === "dark" ? "text-foreground" : "text-espresso-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-[0.95rem] leading-relaxed",
            tone === "dark" ? "text-muted-foreground" : "text-espresso-foreground/70",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function WhatsAppButton({
  message,
  label,
  presentation,
  variant = "solid",
  className,
}: {
  message: string;
  label: string;
  presentation: string;
  variant?: "solid" | "outline" | "copper";
  className?: string;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      onClick={() =>
        window.__lovableEvents?.track?.("project.whatsapp_order_clicked", { presentation })
      }
      className={cn(
        "eyebrow inline-flex items-center justify-center gap-2.5 px-6 py-4 transition-colors active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper",
        variant === "solid" && "bg-espresso text-espresso-foreground hover:bg-copper hover:text-espresso",
        variant === "copper" && "bg-copper text-espresso hover:bg-espresso-foreground",
        variant === "outline" &&
          "border border-current text-inherit hover:bg-espresso hover:text-espresso-foreground",
        className,
      )}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 border-b border-espresso-foreground/10 pb-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-espresso-foreground/60">
              Café de especialidad tostado en pequeños lotes en Tarija, Bolivia.
            </p>
          </div>
          <div>
            <p className="eyebrow text-copper-light">Navegación</p>
            <ul className="mt-5 space-y-3 text-sm text-espresso-foreground/70">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-espresso-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/historia" className="transition-colors hover:text-espresso-foreground">
                  Historia
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-copper-light">Seguinos</p>
            <ul className="mt-5 space-y-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Neiro en ${s.name}`}
                    onClick={() =>
                      window.__lovableEvents?.track?.("project.social_profile_clicked", {
                        network: s.name.toLowerCase(),
                      })
                    }
                    className="flex items-center gap-3 text-sm text-espresso-foreground/70 transition-colors hover:text-espresso-foreground"
                  >
                    {socialIcon(s.name, "h-4 w-4")}
                    {s.handle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={waLink(orderMessage("250 g"))}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    window.__lovableEvents?.track?.("project.whatsapp_order_clicked", {
                      presentation: "footer",
                    })
                  }
                  className="flex items-center gap-3 text-sm text-espresso-foreground/70 transition-colors hover:text-espresso-foreground"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {WHATSAPP_LABEL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-espresso-foreground/50 md:flex-row">
          <p>
            {ADDRESS.street} · {ADDRESS.city}
          </p>
          <p className="order-last md:order-none">NEIRO — Tradition meets innovation.</p>
          <p>© {new Date().getFullYear()} Neiro Coffee Roasters</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(orderMessage("250 g"))}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp"
      onClick={() =>
        window.__lovableEvents?.track?.("project.whatsapp_order_clicked", {
          presentation: "floating_button",
        })
      }
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-copper text-espresso shadow-[0_10px_30px_-8px_oklch(0.23_0.0158_53.73/60%)] transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}

export function BackToCatalog({ className }: { className?: string }) {
  return (
    <a
      href="/#catalogo"
      className={cn(
        "eyebrow inline-flex items-center gap-3 text-copper transition-colors hover:text-copper-deep",
        className,
      )}
    >
      Volver al catálogo
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}

export { MAPS };
