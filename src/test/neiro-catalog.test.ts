import { describe, expect, it } from "vitest";

import {
  PENDING,
  WHATSAPP,
  orderMessage,
  products,
  reviews,
  waLink,
} from "@/components/neiro/site-data";

// Reglas comerciales que el cliente fijó: si alguien cambia un precio o el número,
// esta prueba tiene que fallar.
describe("Catálogo NEIRO", () => {
  it("muestra los tres formatos con el precio exacto que dio Santiago", () => {
    const porPresentacion = Object.fromEntries(
      products.map((product) => [product.presentation, product.price]),
    );

    expect(porPresentacion).toEqual({
      "250 g": "Bs 67",
      "500 g": "Bs 135",
      "1 kg": "Bs 270",
    });
  });

  it("usa el número de WhatsApp comercial y el mensaje de pedido del brief", () => {
    expect(WHATSAPP).toBe("59164578586");
    expect(waLink("hola").startsWith("https://wa.me/59164578586?text=")).toBe(true);
    expect(orderMessage("500 g")).toBe(
      "Hola, quiero pedir NEIRO Coffee en presentación de 500 g. ¿Me pueden confirmar disponibilidad y opciones de entrega?",
    );
  });

  it("marca como por confirmar los datos del café que nadie validó", () => {
    for (const product of products) {
      const valores = Object.fromEntries(
        product.ficha.map((field) => [field.label, field.value]),
      );
      for (const label of ["Variedad", "Altitud", "Perfil sensorial", "Tueste", "Molienda"]) {
        expect(valores[label]).toBe(PENDING);
      }
    }
  });

  it("no publica reseñas inventadas", () => {
    expect(reviews).toHaveLength(0);
  });
});
