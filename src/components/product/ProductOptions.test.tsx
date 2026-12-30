import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProductOptions } from "@/components/product/ProductOptions";
import { MENSAGEM_PADRAO } from "@/lib/whatsapp";

const cor = (nome: string) => ({ slug: nome.toLowerCase(), nome, amostra: "gray" });

describe("ProductOptions", () => {
  it("abre o WhatsApp com a mensagem padrão, qualquer que seja a cor", async () => {
    render(
      <ProductOptions
        estruturas={[cor("Branco"), cor("Preto")]}
        tampos={[cor("Marfim")]}
      />,
    );
    await userEvent.click(screen.getByRole("radio", { name: /Preto/ }));

    const href = decodeURIComponent(screen.getByRole("link", { name: /Pedir orçamento no WhatsApp/ }).getAttribute("href")!);
    expect(href).toContain("https://wa.me/");
    expect(href).toContain(`?text=${MENSAGEM_PADRAO}`);
  });
});
