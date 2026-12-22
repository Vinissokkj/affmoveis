import { describe, expect, it } from "vitest";
import { calcularQuantidade, montarResposta } from "@/lib/assistente/calculo";
import { esquemaPedido, esquemaSaidaIA } from "@/lib/assistente/esquema";

const vazio = { mensagem: "Certo!", opcoes: [], perguntas: [], naoAtendidos: [] };

describe("calcularQuantidade", () => {
  it("mantém só cores que o produto tem e separa a lista por cor", () => {
    const r = montarResposta({
      ...vazio,
      itens: [
        { codigo: "AFF 13", quantidade: 2, corEstrutura: "preto", corTampo: "Azul real" },
        { codigo: "AFF 13", quantidade: 3, corEstrutura: "Roxo" },
      ],
    });
    expect(r.itens).toHaveLength(2);
    expect(r.itens[0]).toMatchObject({ quantidade: 2, corEstrutura: "Preto", corTampo: "Azul real" });
    expect(r.itens[1].corEstrutura).toBeUndefined();
  });

  it("arredonda para cima", () => {
    expect(calcularQuantidade(30, 6)).toBe(5);
    expect(calcularQuantidade(30, 4)).toBe(8);
    expect(calcularQuantidade(30, 1)).toBe(30);
  });
});

describe("montarResposta", () => {
  it("calcula pela quantidade de pessoas e lugares", () => {
    const r = montarResposta({ ...vazio, itens: [{ codigo: "AFF 22", pessoas: 30 }] });
    expect(r.itens).toEqual([
      expect.objectContaining({ codigo: "AFF 22", quantidade: 5, pessoas: 30, lugares: 6 }),
    ]);
  });

  it("repassa a mensagem do assistente", () => {
    expect(montarResposta({ ...vazio, itens: [] }).mensagem).toBe("Certo!");
  });

  it("lugares 1 vira uma unidade por pessoa", () => {
    const r = montarResposta({ ...vazio, itens: [{ codigo: "AFF 05", pessoas: 30 }], opcoes: ["AFF 05", "AFF 07", "AFF 999", "AFF 07"] });
    // Opções: sem repetir, sem o que já está na lista e sem código inventado.
    expect(r.opcoes.map((o) => o.codigo)).toEqual(["AFF 07"]);
    expect(r.itens[0].quantidade).toBe(30);
  });

  it("produto sem lugares com pessoas vira pergunta", () => {
    const r = montarResposta({ ...vazio, itens: [{ codigo: "AFF 62", pessoas: 30 }] });
    expect(r.itens).toEqual([]);
    expect(r.perguntas).toEqual(["Quantas unidades de Armário com duas portas (AFF 62) você precisa?"]);
  });

  it("produto sem lugares com quantidade em peças entra direto", () => {
    const r = montarResposta({ ...vazio, itens: [{ codigo: "AFF 62", quantidade: 2 }] });
    expect(r.itens[0]).toMatchObject({ codigo: "AFF 62", quantidade: 2 });
  });

  it("código inventado vai para naoAtendidos", () => {
    const r = montarResposta({ ...vazio, itens: [{ codigo: "AFF 999", quantidade: 1 }] });
    expect(r.itens).toEqual([]);
    expect(r.naoAtendidos).toEqual(["AFF 999"]);
  });

  it("soma itens repetidos do mesmo código", () => {
    const r = montarResposta({
      ...vazio,
      itens: [
        { codigo: "AFF 05", pessoas: 30 },
        { codigo: "AFF 05", pessoas: 25 },
        { codigo: "AFF 62", quantidade: 1 },
        { codigo: "AFF 62", quantidade: 2 },
      ],
    });
    expect(r.itens).toHaveLength(2);
    expect(r.itens[0]).toMatchObject({ codigo: "AFF 05", quantidade: 55, pessoas: 55 });
    expect(r.itens[1]).toMatchObject({ codigo: "AFF 62", quantidade: 3 });
  });
});

describe("esquemaSaidaIA", () => {
  it("rejeita quantidade zero ou negativa", () => {
    for (const quantidade of [0, -1]) {
      const r = esquemaSaidaIA.safeParse({ ...vazio, itens: [{ codigo: "AFF 05", quantidade }] });
      expect(r.success).toBe(false);
    }
  });

  it("aceita saída válida", () => {
    const r = esquemaSaidaIA.safeParse({ ...vazio, itens: [{ codigo: "AFF 05", pessoas: 30 }] });
    expect(r.success).toBe(true);
  });
});

describe("esquemaPedido", () => {
  const u = (texto: string) => ({ papel: "usuario", texto });
  const a = (texto: string) => ({ papel: "assistente", texto });
  const valido = (mensagens: unknown) => esquemaPedido.safeParse({ mensagens }).success;

  it("aceita conversa que começa e termina no usuário", () => {
    expect(valido([u("oi")])).toBe(true);
    expect(valido([u("oi"), a("Olá!"), u("2 armários")])).toBe(true);
  });

  it("rejeita conversa vazia, começo ou fim no assistente, texto vazio e excesso", () => {
    expect(valido([])).toBe(false);
    expect(valido([a("Olá!"), u("oi")])).toBe(false);
    expect(valido([u("oi"), a("Olá!")])).toBe(false);
    expect(valido([u("  ")])).toBe(false);
    expect(valido([u("x".repeat(2001))])).toBe(false);
    expect(valido([u("oi"), a("x".repeat(6001)), u("oi")])).toBe(false);
    expect(valido(Array.from({ length: 21 }, () => u("oi")))).toBe(false);
  });
});
