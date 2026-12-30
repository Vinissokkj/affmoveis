import { expect, test } from "@playwright/test";

for (const pagina of ["/", "/produtos", "/produtos?categoria=refeitorio"]) {
  test(`"Ver catálogo completo" em ${pagina} leva a todos os modelos e ao PDF`, async ({ page }) => {
    await page.goto(pagina);
    const botao = page.getByRole("link", { name: "Ver catálogo completo" });
    // Duas vezes: o segundo clique acontece com o endereço já na lista.
    for (let i = 0; i < 2; i++) {
      await botao.click();
      const lista = page.getByRole("region", { name: "Catálogo de produtos" });
      await expect(lista.getByRole("heading", { name: /todos os\s*modelos/i })).toBeInViewport();
      await expect(lista.getByRole("link", { name: /Baixar catálogo/ })).toBeInViewport();
      await expect(page).toHaveURL(/\/produtos#catalogo-grade$/);
    }
  });
}
