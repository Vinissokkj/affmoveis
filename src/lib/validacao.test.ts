import { describe, expect, it } from "vitest";
import {
  cnpjValido,
  dadosIniciais,
  mascararCnpj,
  mascararTelefone,
  validar,
  validarCampo,
  type DadosCliente,
} from "@/lib/validacao";

const dadosValidos: DadosCliente = {
  ...dadosIniciais,
  nome: "Maria Souza, diretora",
  orgao: "Escola Municipal Exemplo",
  cnpj: "11.222.333/0001-81",
  cidade: "Niterói/RJ",
  email: "compras@exemplo.gov.br",
  telefone: "(21) 99999-9999",
  lgpd: true,
};

describe("máscaras", () => {
  it("formata o CNPJ enquanto o usuário digita", () => {
    expect(mascararCnpj("11222333000181")).toBe("11.222.333/0001-81");
    expect(mascararCnpj("112223")).toBe("11.222.3");
  });

  it("formata telefone fixo e celular", () => {
    expect(mascararTelefone("2133334444")).toBe("(21) 3333-4444");
    expect(mascararTelefone("21999998888")).toBe("(21) 99999-8888");
  });
});

describe("cnpjValido", () => {
  it("aceita um CNPJ com dígitos verificadores corretos", () => {
    expect(cnpjValido("11.222.333/0001-81")).toBe(true);
  });

  it("recusa dígito verificador errado, tamanho errado e dígitos repetidos", () => {
    expect(cnpjValido("11.222.333/0001-82")).toBe(false);
    expect(cnpjValido("1122233300018")).toBe(false);
    expect(cnpjValido("11111111111111")).toBe(false);
  });
});

describe("validar", () => {
  it("não aponta erro quando todos os campos estão corretos", () => {
    expect(validar(dadosValidos)).toEqual({});
  });

  it("aponta todos os campos obrigatórios do formulário vazio", () => {
    expect(Object.keys(validar(dadosIniciais))).toEqual([
      "nome",
      "orgao",
      "cnpj",
      "cidade",
      "email",
      "telefone",
      "lgpd",
    ]);
  });

  it("explica quantos dígitos faltam no CNPJ", () => {
    expect(validarCampo("cnpj", { ...dadosValidos, cnpj: "11.222.333" })).toBe(
      "O CNPJ precisa ter 14 dígitos (você digitou 8).",
    );
  });

  it("exige o consentimento da LGPD", () => {
    expect(validarCampo("lgpd", { ...dadosValidos, lgpd: false })).toMatch(/concordar/);
  });
});
