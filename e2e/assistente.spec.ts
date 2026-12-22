import { expect, test, type Page } from "@playwright/test";

const RESPOSTA = {
  itens: [
    {
      slug: "aff-22-conjunto-hexagonal-em-formica",
      codigo: "AFF 22",
      nome: "Conjunto hexagonal em fórmica",
      quantidade: 5,
      pessoas: 30,
      lugares: 6,
    },
    { slug: "aff-62-armario-com-duas-portas", codigo: "AFF 62", nome: "Armário com duas portas", quantidade: 2 },
  ],
  perguntas: ["Qual a faixa etária dos alunos?"],
  naoAtendidos: ["Quadro branco"],
};

const TEXTO = "Uma sala com 30 crianças, mesas em grupo e dois armários. Também um quadro branco.";

// A API é simulada: o teste não depende do serviço de IA.
async function simularApi(page: Page, status = 200, corpo: unknown = RESPOSTA) {
  await page.route("**/api/assistente", (rota) =>
    rota.fulfill({ status, contentType: "application/json", body: JSON.stringify(corpo) }),
  );
}

test.describe("assistente de orçamento", () => {
  test("sugere itens, permite editar e adiciona ao orçamento", async ({ page }) => {
    await simularApi(page);
    await page.goto("/orcamento");

    await page.getByLabel("O que você precisa mobiliar").fill(TEXTO);
    await expect(page.getByText(`${TEXTO.length}/2000 caracteres`)).toBeVisible();
    await page.getByRole("button", { name: "Sugerir itens" }).click();

    const assistente = page.getByRole("region", { name: "Descreva o que sua escola precisa" });
    await expect(assistente.getByText("Conjunto hexagonal em fórmica")).toBeVisible();
    await expect(assistente.getByText("para 30 pessoas, 6 por unidade")).toBeVisible();
    await expect(assistente.getByText("Armário com duas portas")).toBeVisible();
    await expect(assistente.getByText("Qual a faixa etária dos alunos?")).toBeVisible();
    await expect(assistente.getByText("Quadro branco", { exact: true })).toBeVisible();

    const qtd = assistente.getByLabel("Quantidade de Conjunto hexagonal em fórmica");
    await qtd.fill("7");
    await qtd.blur();
    await expect(qtd).toHaveValue("7");

    await assistente.getByRole("button", { name: "Adicionar ao orçamento" }).click();
    await expect(assistente.getByText("2 itens adicionados ao orçamento.")).toBeVisible();

    const resumo = page.getByRole("complementary", { name: "Resumo dos itens do orçamento" });
    await expect(resumo.getByLabel("Quantidade de Conjunto hexagonal em fórmica")).toHaveValue("7");
    await expect(resumo.getByLabel("Quantidade de Armário com duas portas")).toHaveValue("2");
  });

  test("funciona só com o teclado", async ({ page }) => {
    await simularApi(page);
    await page.goto("/orcamento");

    const campo = page.getByLabel("O que você precisa mobiliar");
    await campo.focus();
    await page.keyboard.type(TEXTO);
    // Tab passa pelo link de privacidade e chega ao botão de envio.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Sugerir itens" })).toBeFocused();
    await page.keyboard.press("Enter");

    const remover = page.getByRole("button", { name: "Remover Armário com duas portas da sugestão" });
    await expect(remover).toBeVisible();
    await remover.focus();
    await page.keyboard.press("Enter");
    await expect(remover).toHaveCount(0);

    const adicionar = page.getByRole("button", { name: "Adicionar ao orçamento" });
    await adicionar.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("1 item adicionado ao orçamento.")).toBeVisible();

    const resumo = page.getByRole("complementary", { name: "Resumo dos itens do orçamento" });
    await expect(resumo.getByLabel("Quantidade de Conjunto hexagonal em fórmica")).toHaveValue("5");
  });

  test("cabe na tela do celular", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 });
    await simularApi(page);
    await page.goto("/orcamento");

    await page.getByLabel("O que você precisa mobiliar").fill(TEXTO);
    await page.getByRole("button", { name: "Sugerir itens" }).click();
    await expect(page.getByRole("button", { name: "Adicionar ao orçamento" })).toBeVisible();

    const larguraPagina = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(larguraPagina).toBeLessThanOrEqual(375);
  });

  test("mostra a mensagem de erro da API", async ({ page }) => {
    await simularApi(page, 502, { erro: "O assistente está indisponível agora. Tente de novo em instantes." });
    await page.goto("/orcamento");

    await page.getByLabel("O que você precisa mobiliar").fill(TEXTO);
    await page.getByRole("button", { name: "Sugerir itens" }).click();

    await expect(
      page.getByRole("alert").filter({ hasText: "O assistente está indisponível agora. Tente de novo em instantes." }),
    ).toBeVisible();
  });
});
