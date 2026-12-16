import { expect, test } from "@playwright/test";

const PRODUTO = "/produtos/aff-05-conjunto-retangular-em-resina-empilhavel";

test.describe("fluxo de orçamento", () => {
  test.beforeEach(async ({ context }) => {
    // O envio abre o WhatsApp em outra aba; aqui a resposta é simulada para não sair do ambiente de teste.
    await context.route("https://wa.me/**", (rota) => rota.fulfill({ status: 200, body: "WhatsApp simulado" }));
  });

  test("adiciona um produto, valida o formulário e envia pelo WhatsApp", async ({ page, context }) => {
    await page.goto(PRODUTO);
    await page.getByRole("button", { name: /Adicionar ao orçamento/ }).first().click();

    await page.goto("/orcamento");
    const resumo = page.getByRole("complementary", { name: "Resumo dos itens do orçamento" });
    await expect(
      resumo.getByRole("button", { name: "Remover Conjunto retangular em resina empilhável do orçamento" }),
    ).toBeVisible();

    const enviar = page.getByRole("button", { name: "Enviar orçamento pelo WhatsApp" });

    // Formulário vazio: o envio é bloqueado e os erros aparecem.
    await enviar.click();
    await expect(page.getByText("Corrija os 7 campos destacados para enviar.")).toBeVisible();
    await expect(page).toHaveURL(/\/orcamento$/);

    await page.getByLabel("Nome e cargo").fill("Maria Souza, diretora");
    await page.getByLabel("Órgão, escola ou razão social").fill("Escola Municipal Exemplo");
    await page.getByLabel("CNPJ").fill("11222333000181");
    await page.getByLabel("Cidade / UF").fill("Niterói/RJ");
    await page.getByLabel("E-mail corporativo ou institucional").fill("compras@exemplo.gov.br");
    await page.getByLabel("Telefone / WhatsApp").fill("21999998888");
    await page.getByRole("checkbox", { name: /Concordo com o uso dos meus dados/ }).check();

    const abaWhatsApp = context.waitForEvent("page");
    await enviar.click();

    const whatsapp = await abaWhatsApp;
    const url = decodeURIComponent(whatsapp.url());
    expect(url).toContain("https://wa.me/5521999999999");
    expect(url).toContain("COD. AFF 05");
    expect(url).toContain("CNPJ: 11.222.333/0001-81");

    await expect(page).toHaveURL(/\/orcamento\/enviado$/);
    await expect(page.getByText("Resumo do pedido enviado")).toBeVisible();
  });
});
