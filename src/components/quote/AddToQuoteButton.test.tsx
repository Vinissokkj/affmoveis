import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AddToQuoteButton } from "@/components/quote/AddToQuoteButton";
import { orcamento, type NovoItem } from "@/lib/orcamento";

const item: NovoItem = {
  slug: "aff-05-conjunto-retangular-em-resina-empilhavel",
  codigo: "AFF 05",
  nome: "Conjunto retangular em resina empilhável",
  corEstrutura: "Azul",
  quantidade: 2,
};

describe("AddToQuoteButton", () => {
  it("adiciona o item ao orçamento e mostra o atalho para a lista", async () => {
    const user = userEvent.setup();
    render(<AddToQuoteButton item={item} />);

    await user.click(screen.getByRole("button", { name: "Adicionar ao orçamento" }));

    expect(screen.getByRole("button", { name: /Adicionado ao orçamento/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver orçamento" })).toHaveAttribute("href", "/orcamento");
    const salvo = JSON.parse(window.localStorage.getItem("affmoveis:orcamento:v1") ?? "[]");
    expect(salvo).toEqual([expect.objectContaining({ codigo: "AFF 05", quantidade: 2 })]);
    orcamento.limpar();
  });
});
