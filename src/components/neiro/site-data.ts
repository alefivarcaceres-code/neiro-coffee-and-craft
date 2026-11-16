import bag250 from "@/assets/bag-250.jpg.asset.json";
import bag500 from "@/assets/bag-500.jpg.asset.json";
import bagsAll from "@/assets/bags-all.jpg.asset.json";
import beans from "@/assets/beans.jpg.asset.json";
import cupping from "@/assets/cupping.jpg.asset.json";
import dripBag from "@/assets/drip-bag.jpg.asset.json";
import pour from "@/assets/pour.jpg.asset.json";
import roaster from "@/assets/roaster.jpg.asset.json";
import v60 from "@/assets/v60.jpg.asset.json";
import logoKavia from "@/assets/logo-kavia.jpg.asset.json";
import logoCriollito from "@/assets/logo-el-criollito.jpg.asset.json";
import logoCasaParra from "@/assets/logo-casa-parra.jpg.asset.json";

export const WHATSAPP = "59164578586";
export const WHATSAPP_LABEL = "+591 64578586";

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

/** Mensaje de pedido que pide el brief: disponibilidad y opciones de entrega. */
export const orderMessage = (coffee?: string) =>
  `Hola, quiero pedir NEIRO Coffee${coffee ? ` ${coffee}` : ""}. ¿Me pueden confirmar disponibilidad y opciones de entrega?`;

export const MAPS = {
  apple:
    "https://maps.apple.com/place?address=Calle%20Timoteo%20Ra%C3%B1a,%20Bolivia&coordinate=-21.517763,-64.738331&name=Calle%20Timoteo%20Ra%C3%B1a&map=h",
  google: "https://www.google.com/maps/search/?api=1&query=-21.517763,-64.738331",
  embed:
    "https://www.openstreetmap.org/export/embed.html?bbox=-64.7433%2C-21.5207%2C-64.7333%2C-21.5147&layer=mapnik&marker=-21.517763%2C-64.738331",
};

export const ADDRESS = { street: "Calle Timoteo Raña", city: "Tarija, Bolivia" };

export const socials = [
  { name: "Instagram", handle: "aura.coffe.bo", url: "https://www.instagram.com/aura.coffe.bo" },
  {
    name: "TikTok",
    handle: "auracoffeeroasters",
    url: "https://www.tiktok.com/@auracoffeeroasters",
  },
] as const;

/**
 * Ficha del café. Solo Origen está confirmado (Santiago habla de "llevar el café
 * boliviano al mundo"). El resto lo tiene que pasar el tostador: se muestra como
 * "Por confirmar" y nunca se inventa.
 */
export const PENDING = "Por confirmar";

export type Product = {
  id: string;
  /** Nombre de la variedad, tal como la pide el cliente. */
  name: string;
  presentation: string;
  weight: string;
  price: string;
  description: string;
  image: string;
  alt: string;
  ficha: { label: string; value: string }[];
};

/**
 * Datos comunes confirmados por Santiago (nov 2026): tueste medio,
 * 1800 msnm y molienda a elección (grano entero o molido).
 * El perfil sensorial sigue sin validar: se muestra como "Por confirmar".
 */
const ficha = (variedad: string, proceso: string) => [
  { label: "Origen", value: "Bolivia" },
  { label: "Variedad", value: variedad },
  { label: "Proceso", value: proceso },
  { label: "Altitud", value: "1800 msnm" },
  { label: "Tueste", value: "Medio" },
  { label: "Molienda", value: "A elección: grano o molido" },
  { label: "Perfil sensorial", value: PENDING },
];

const PRESENTATION = "1 kg";

export const products: Product[] = [
  {
    id: "catuai-lavado",
    name: "Catuai lavado",
    presentation: PRESENTATION,
    weight: "1 kg",
    price: "Bs 240",
    description:
      "El más accesible de la casa: un Catuai de proceso lavado, limpio y dulce, tostado en pequeños lotes.",
    image: bag250.url,
    alt: "Bolsa de café NEIRO Catuai lavado de 1 kg",
    ficha: ficha("Catuai", "Lavado"),
  },
  {
    id: "catuai-honey",
    name: "Catuai honey",
    presentation: PRESENTATION,
    weight: "1 kg",
    price: "Bs 270",
    description:
      "El mismo Catuai en proceso honey: más dulzor y cuerpo, para los que buscan una taza más redonda.",
    image: bag500.url,
    alt: "Bolsa de café NEIRO Catuai honey de 1 kg",
    ficha: ficha("Catuai", "Honey"),
  },
  {
    id: "pacamara-lavado",
    name: "Pacamara lavado",
    presentation: PRESENTATION,
    weight: "1 kg",
    price: "Bs 270",
    description:
      "Grano grande y taza expresiva. Un lavado de altura para métodos de filtro.",
    image: bagsAll.url,
    alt: "Bolsa de café NEIRO Pacamara lavado de 1 kg",
    ficha: ficha("Pacamara", "Lavado"),
  },
  {
    id: "java-lavado",
    name: "Java lavado",
    presentation: PRESENTATION,
    weight: "1 kg",
    price: "Bs 270",
    description:
      "Una variedad poco común en Bolivia, lavada y tostada al punto medio para resaltar su carácter.",
    image: beans.url,
    alt: "Granos de café NEIRO Java lavado",
    ficha: ficha("Java", "Lavado"),
  },
];

/**
 * El café clásico de la casa, en los tres formatos con los precios
 * originales que confirmó Santiago. Su ficha sigue mayormente por confirmar.
 */
const fichaClasico = () => [
  { label: "Origen", value: "Bolivia" },
  { label: "Variedad", value: PENDING },
  { label: "Altitud", value: PENDING },
  { label: "Tueste", value: PENDING },
  { label: "Molienda", value: "A elección: grano o molido" },
  { label: "Perfil sensorial", value: PENDING },
];

export const classicProducts: Product[] = [
  {
    id: "clasico-250",
    name: "El clásico",
    presentation: "250 g",
    weight: "250 g",
    price: "Bs 67",
    description:
      "El formato para conocer el café. Tostado en pequeños lotes y empacado al pedido.",
    image: bag250.url,
    alt: "Bolsa de café NEIRO de 250 g",
    ficha: fichaClasico(),
  },
  {
    id: "clasico-500",
    name: "El clásico",
    presentation: "500 g",
    weight: "500 g",
    price: "Bs 135",
    description: "El de la rutina diaria, para tener café de filtro siempre a mano.",
    image: bag500.url,
    alt: "Bolsa de café NEIRO de 500 g",
    ficha: fichaClasico(),
  },
  {
    id: "clasico-1kg",
    name: "El clásico",
    presentation: "1 kg",
    weight: "1 kg",
    price: "Bs 270",
    description: "Para los que toman seguido o comparten la taza con más gente.",
    image: bagsAll.url,
    alt: "Bolsas de café NEIRO de 1 kg, 500 g y 250 g",
    ficha: fichaClasico(),
  },
];

export const photos = { beans, cupping, dripBag, pour, roaster, v60, bagsAll };

export const partners = [
  { name: "KÁVIA", img: logoKavia.url, tile: "bg-sage", fit: "object-cover" },
  { name: "El Criollito", img: logoCriollito.url, tile: "bg-ink", fit: "object-cover" },
  { name: "Casa Parra", img: logoCasaParra.url, tile: "bg-ink", fit: "object-contain p-2" },
];

/**
 * Reseñas de clientes. Sin reseñas verificadas el módulo queda oculto:
 * el brief pide no generar testimonios ficticios.
 */
export const reviews: { name: string; text: string }[] = [];
