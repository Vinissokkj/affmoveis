import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProductOptions } from "@/components/product/ProductOptions";

const cor = (nome: string) => ({ slug: nome.toLowerCase(), nome, amostra: "gray" });

describe("ProductOptions", () => {
  it("leva o produto e as cores escolhidas para o WhatsApp", async () => {
    render(
      <ProductOptions
        produto={{ codigo: "AFF 13", nome: "Conjunto retangular em fórmica" }}
        estruturas={[cor("Branco"), cor("Preto")]}
        tampos={[cor("Marfim")]}
      />,
    );
    await userEvent.click(screen.getByRole("radio", { name: /Preto/ }));

    const href = decodeURIComponent(screen.getByRole("link", { name: /Pedir orçamento no WhatsApp/ }).getAttribute("href")!);
    expect(href).toContain("https://wa.me/");
    expect(href).toContain("Conjunto retangular em fórmica (AFF 13), cor: estrutura Preto, tampo Marfim.");
  });
});
