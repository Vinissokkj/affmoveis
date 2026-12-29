import { expect, test, type Page } from "@playwright/test";

const HEXAGONAL = {
  slug: "aff-22-conjunto-hexagonal-em-formica",
  codigo: "AFF 22",
  nome: "Conjunto hexagonal em fórmica",
  quantidade: 5,
  pessoas: 30,
  lugares: 6,
};
const ARMARIO = { slug: "aff-62-armario-com-duas-portas", codigo: "AFF 62", nome: "Armário com duas portas", quantidade: 2 };

const TURNO_1 = {
  mensagem: "Ótima escolha para trabalho em grupo.",
  itens: [HEXAGONAL],
  opcoes: [],
  perguntas: ["Quantos armários você precisa?"],
  naoAtendidos: ["Quadro branco"],
};
const TURNO_2 = { mensagem: "Incluí os armários.", itens: [HEXAGONAL, ARMARIO], opcoes: [], perguntas: [], naoAtendidos: [] };

type Resposta = { status?: number; corpo: unknown };

// A API é simulada: o teste não depende do serviço de IA. Devolve as respostas em ordem e guarda o que foi enviado.
async function simularApi(page: Page, respostas: Resposta[]) {
  const enviados: { mensagens: { papel: string; texto: string }[] }[] = [];
  await page.route("**/api/assistente", (rota) => {
    enviados.push(rota.request().postDataJSON());
    const { status = 200, corpo } = respostas[enviados.length - 1];
    return rota.fulfill({ status, contentType: "application/json", body: JSON.stringify(corpo) });
  });
  return enviados;
}

const campo = (page: Page) => page.getByLabel("Sua mensagem");
const conversa = (page: Page) => page.getByRole("log", { name: "Conversa com o assistente" });
const resumo = (page: Page) => page.getByRole("complementary", { name: "Resumo dos itens do orçamento" });

async function enviar(page: Page, texto: string) {
  await campo(page).fill(texto);
  await page.getByRole("button", { name: "Enviar", exact: true }).click();
}

test.describe("assistente de orçamento", () => {
  test("conversa em dois turnos, edita, adiciona e recomeça o histórico", async ({ page }) => {
    const enviados = await simularApi(page, [{ corpo: TURNO_1 }, { corpo: TURNO_2 }, { corpo: TURNO_1 }]);
    await page.goto("/orcamento");

    await enviar(page, "Sala com 30 crianças, mesas em grupo, armários e quadro branco");
    await expect(conversa(page).getByText("para 30 pessoas, 6 por unidade")).toBeVisible();
    await expect(conversa(page).getByText("Quantos armários você precisa?")).toBeVisible();
    await expect(conversa(page).getByText("Quadro branco", { exact: true })).toBeVisible();
    await expect(campo(page)).toBeFocused();

    const qtd = conversa(page).getByLabel("Quantidade de Conjunto hexagonal em fórmica");
    await qtd.fill("7");
    await qtd.blur();
    await enviar(page, "2 armários");
    await expect(conversa(page).getByText("Incluí os armários.")).toBeVisible();

    expect(enviados[0]).toEqual({
      mensagens: [{ papel: "usuario", texto: "Sala com 30 crianças, mesas em grupo, armários e quadro branco" }],
    });
    expect(enviados[1]).toEqual({
      mensagens: [
        enviados[0].mensagens[0],
        {
          papel: "assistente",
          texto:
            "Ótima escolha para trabalho em grupo.\nQuantos armários você precisa?\nLista atual (quantidades finais): AFF 22 (Conjunto hexagonal em fórmica): 7 un.",
        },
        { papel: "usuario", texto: "2 armários" },
      ],
    });

    // Só a resposta mais recente tem itens editáveis.
    await expect(qtd).toHaveCount(1);
    await qtd.fill("8");
    await qtd.blur();
    await conversa(page).getByRole("button", { name: "Adicionar ao orçamento" }).click();
    await expect(conversa(page).getByText("2 itens adicionados ao orçamento.")).toBeVisible();
    await expect(conversa(page).getByRole("button", { name: "Adicionar ao orçamento" })).toHaveCount(0);
    await expect(resumo(page).getByLabel("Quantidade de Conjunto hexagonal em fórmica")).toHaveValue("8");
    await expect(resumo(page).getByLabel("Quantidade de Armário com duas portas")).toHaveValue("2");

    await enviar(page, "Agora outra sala");
    await expect(conversa(page).getByRole("button", { name: "Adicionar ao orçamento" })).toBeVisible();
    expect(enviados[2]).toEqual({ mensagens: [{ papel: "usuario", texto: "Agora outra sala" }] });

    await page.getByRole("button", { name: "Nova conversa" }).click();
    await expect(conversa(page).getByText("Agora outra sala")).toHaveCount(0);
    await expect(conversa(page).getByRole("button", { name: "Refeitório para 120 alunos" })).toBeVisible();
  });

  test("mostra opções do catálogo e troca ao clicar", async ({ page }) => {
    const redondo = { slug: "aff-12-r-conjunto-redondo", codigo: "AFF 12 R", nome: "Conjunto redondo" };
    const enviados = await simularApi(page, [{ corpo: { ...TURNO_1, perguntas: [], opcoes: [redondo] } }, { corpo: TURNO_2 }]);
    await page.goto("/orcamento");
    await enviar(page, "Mesas para 30 crianças");
    await conversa(page).getByRole("button", { name: /Conjunto redondo/ }).click();
    await expect(conversa(page).getByText("Incluí os armários.")).toBeVisible();
    expect(enviados[1].mensagens[1].texto).toContain("Opções mostradas: AFF 12 R (Conjunto redondo)");
    expect(enviados[1].mensagens[2].texto).toBe("Prefiro Conjunto redondo (AFF 12 R)");
  });

  test("dúvida fora do site leva ao WhatsApp com a pergunta escrita", async ({ page }) => {
    const duvidaWhatsapp = "Qual é o peso do Conjunto refeitório (AFF 33)?";
    await simularApi(page, [{ corpo: { ...TURNO_1, itens: [], perguntas: [], naoAtendidos: [], mensagem: "Não está no site.", duvidaWhatsapp } }]);
    await page.goto("/orcamento");
    await enviar(page, "Quanto pesa?");
    const link = conversa(page).getByRole("link", { name: "Falar no WhatsApp" });
    await expect(link).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent((await link.getAttribute("href"))!)).toContain(duvidaWhatsapp);
  });

  test("exemplo clicável envia direto", async ({ page }) => {
    const enviados = await simularApi(page, [{ corpo: TURNO_2 }]);
    await page.goto("/orcamento");
    await page.getByRole("button", { name: "Refeitório para 120 alunos" }).click();
    await expect(conversa(page).getByText("Incluí os armários.")).toBeVisible();
    expect(enviados[0]).toEqual({ mensagens: [{ papel: "usuario", texto: "Refeitório para 120 alunos" }] });
  });

  test("funciona só com o teclado", async ({ page }) => {
    const enviados = await simularApi(page, [{ corpo: TURNO_2 }]);
    await page.goto("/orcamento");
    await expect(campo(page)).toBeVisible();
    await expect(campo(page)).not.toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await campo(page).focus();
    await page.keyboard.type("Uma sala");
    await page.keyboard.press("Shift+Enter");
    await page.keyboard.type("com 30 crianças");
    await page.keyboard.press("Enter");

    const remover = page.getByRole("button", { name: "Remover Armário com duas portas da sugestão" });
    await expect(remover).toBeVisible();
    expect(enviados[0].mensagens[0].texto).toBe("Uma sala\ncom 30 crianças");
    await expect(campo(page)).toBeFocused();
    await expect(campo(page)).toHaveValue("");

    await remover.focus();
    await page.keyboard.press("Enter");
    await expect(remover).toHaveCount(0);

    await conversa(page).getByRole("button", { name: "Adicionar ao orçamento" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("1 item adicionado ao orçamento.")).toBeVisible();
    await expect(resumo(page).getByLabel("Quantidade de Conjunto hexagonal em fórmica")).toHaveValue("5");
  });

  test("cabe na tela do celular", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 });
    await simularApi(page, [{ corpo: { ...TURNO_2, perguntas: TURNO_1.perguntas, naoAtendidos: TURNO_1.naoAtendidos } }]);
    await page.goto("/orcamento");

    await enviar(page, "x".repeat(200));
    await expect(conversa(page).getByRole("button", { name: "Adicionar ao orçamento" })).toBeVisible();

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
    expect(await conversa(page).evaluate((e) => e.scrollWidth - e.clientWidth)).toBe(0);
  });

  test("no limite diário oferece o WhatsApp em vez de tentar de novo", async ({ page }) => {
    const erro = "Você chegou ao limite de 20 mensagens por dia.";
    await simularApi(page, [{ status: 429, corpo: { erro, limite: true } }]);
    await page.goto("/orcamento");

    await enviar(page, "Uma sala com 30 crianças");
    await expect(page.getByRole("alert").filter({ hasText: erro })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tentar de novo" })).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Assistente de orçamento" }).getByRole("link", { name: "Falar no WhatsApp" }),
    ).toHaveAttribute("href", /wa\.me/);
  });

  test("mostra o erro da API e tenta de novo sem perder a mensagem", async ({ page }) => {
    const erro = "O assistente está indisponível agora. Tente de novo em instantes.";
    const enviados = await simularApi(page, [{ corpo: TURNO_1 }, { status: 502, corpo: { erro } }, { corpo: TURNO_2 }]);
    await page.goto("/orcamento");

    await enviar(page, "Uma sala com 30 crianças");
    await expect(conversa(page).getByText(TURNO_1.mensagem)).toBeVisible();
    await enviar(page, "2 armários");
    const alerta = page.getByRole("alert").filter({ hasText: erro });
    await expect(alerta).toBeVisible();
    await expect(conversa(page).getByText("2 armários", { exact: true })).toBeVisible();

    // Adicionar com a mensagem pendente: a nova tentativa leva só ela.
    await conversa(page).getByRole("button", { name: "Adicionar ao orçamento" }).click();
    await page.getByRole("button", { name: "Tentar de novo" }).click();
    await expect(conversa(page).getByText(TURNO_2.mensagem)).toBeVisible();
    await expect(alerta).toHaveCount(0);
    expect(enviados[1].mensagens).toHaveLength(3);
    expect(enviados[2]).toEqual({ mensagens: [{ papel: "usuario", texto: "2 armários" }] });
  });
});
