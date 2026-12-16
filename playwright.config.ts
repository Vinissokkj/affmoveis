import { defineConfig, devices } from "@playwright/test";

const PORTA = 3100;

/**
 * Testes ponta a ponta. O servidor sobe com um build de produção e um número
 * de WhatsApp fictício, para que o envio do orçamento fique disponível.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORTA}`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run build && npm run start -- --port ${PORTA}`,
    url: `http://localhost:${PORTA}`,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
    env: {
      NEXT_PUBLIC_WHATSAPP: "5521999999999",
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORTA}`,
    },
  },
});
