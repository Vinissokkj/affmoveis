import { expect, test } from "@playwright/test";

test.describe("pedido pelo WhatsApp", () => {
  test("cabeçalho leva ao WhatsApp comercial", async ({ page }) => {
    await page.goto("/");
    const botao = page.getByRole("banner").getByRole("link", { name: /abre o WhatsApp/ });
    await expect(botao).toBeVisible();
    await expect(botao).toHaveAttribute("href", /^https:\/\/wa\.me\/5521999999999/);
    await expect(page.locator('a[href^="/orcamento"]')).toHaveCount(0);
  });

  test("página do produto usa a mensagem padrão", async ({ page }) => {
    await page.goto("/produtos/aff-05-conjunto-retangular-em-resina-empilhavel");
    const href = await page.getByRole("link", { name: /Pedir orçamento no WhatsApp/ }).getAttribute("href");
    expect(decodeURIComponent(href!)).toContain("Gostaria de conhecer as opções de mobiliário escolar da AFF Móveis.");
  });

  test("endereço antigo do orçamento leva ao contato", async ({ page }) => {
    await page.goto("/orcamento");
    await expect(page).toHaveURL(/\/contato$/);
  });
});
