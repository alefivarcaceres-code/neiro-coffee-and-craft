import { describe, expect, it } from "vitest";

import {
  PENDING,
  WHATSAPP,
  classicProducts,
  orderMessage,
  products,
  reviews,
  waLink,
} from "@/components/neiro/site-data";

// Reglas comerciales que el cliente fijó: si alguien cambia un precio o el número,
// esta prueba tiene que fallar.
describe("Catálogo NEIRO", () => {
  it("muestra las cuatro variedades con el precio exacto que dio Santiago", () => {
    const porVariedad = Object.fromEntries(
      products.map((product) => [product.name, product.price]),
    );

    expect(porVariedad).toEqual({
      "Catuai lavado": "Bs 240",
      "Catuai honey": "Bs 270",
      "Pacamara lavado": "Bs 270",
      "Java lavado": "Bs 270",
    });
  });

  it("conserva el clásico en los tres formatos con sus precios originales", () => {
    const porFormato = Object.fromEntries(
      classicProducts.map((product) => [product.presentation, product.price]),
    );

    expect(porFormato).toEqual({
      "250 g": "Bs 67",
      "500 g": "Bs 135",
      "1 kg": "Bs 270",
    });
  });

  it("vende cada variedad solo en bolsa de 1 kg", () => {
    for (const product of products) {
      expect(product.presentation).toBe("1 kg");
      expect(product.weight).toBe("1 kg");
    }
  });

  it("usa el número de WhatsApp comercial y el mensaje de pedido del brief", () => {
    expect(WHATSAPP).toBe("59164578586");
    expect(waLink("hola").startsWith("https://wa.me/59164578586?text=")).toBe(true);
    expect(orderMessage("Catuai honey")).toBe(
      "Hola, quiero pedir NEIRO Coffee Catuai honey. ¿Me pueden confirmar disponibilidad y opciones de entrega?",
    );
    expect(orderMessage()).toBe(
      "Hola, quiero pedir NEIRO Coffee. ¿Me pueden confirmar disponibilidad y opciones de entrega?",
    );
  });

  it("muestra los datos confirmados del café: tueste medio, 1800 msnm y molienda a elección", () => {
    for (const product of products) {
      const valores = Object.fromEntries(
        product.ficha.map((field) => [field.label, field.value]),
      );
      expect(valores["Origen"]).toBe("Bolivia");
      expect(valores["Altitud"]).toBe("1800 msnm");
      expect(valores["Tueste"]).toBe("Medio");
      expect(valores["Molienda"]).toBe("A elección: grano o molido");
    }
  });

  it("marca como por confirmar el perfil sensorial que nadie validó", () => {
    for (const product of products) {
      const valores = Object.fromEntries(
        product.ficha.map((field) => [field.label, field.value]),
      );
      expect(valores["Perfil sensorial"]).toBe(PENDING);
    }
  });

  it("no publica reseñas inventadas", () => {
    expect(reviews).toHaveLength(0);
  });
});
