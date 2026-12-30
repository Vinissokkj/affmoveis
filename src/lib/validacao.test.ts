import { describe, expect, it } from "vitest";
import { dadosIniciais, mascararTelefone, validar, validarCampo, type DadosCliente } from "@/lib/validacao";

const dadosValidos: DadosCliente = {
  empresa: "Escola Exemplo",
  telefone: "(21) 99999-9999",
  email: "compras@exemplo.com.br",
  nome: "Maria Souza",
  segmento: "Escola",
  mensagem: "",
  lgpd: true,
};

describe("máscaras", () => {
  it("formata telefone fixo e celular", () => {
    expect(mascararTelefone("2133334444")).toBe("(21) 3333-4444");
    expect(mascararTelefone("21999998888")).toBe("(21) 99999-8888");
  });
});

describe("validar", () => {
  it("não aponta erro quando todos os campos estão corretos", () => {
    expect(validar(dadosValidos)).toEqual({});
  });

  it("aponta todos os campos obrigatórios do formulário vazio", () => {
    expect(Object.keys(validar(dadosIniciais))).toEqual(["empresa", "telefone", "email", "nome", "segmento", "lgpd"]);
  });

  it("dispensa a empresa para pessoa física", () => {
    expect(validarCampo("empresa", { ...dadosValidos, empresa: "", segmento: "Pessoa física" })).toBeUndefined();
    expect(validarCampo("empresa", { ...dadosValidos, empresa: "" })).toBe("Informe a empresa ou escola.");
  });

  it("exige o consentimento da LGPD", () => {
    expect(validarCampo("lgpd", { ...dadosValidos, lgpd: false })).toMatch(/concordar/);
  });
});
