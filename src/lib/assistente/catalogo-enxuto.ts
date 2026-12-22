import { produtos } from "@/content/products";

/** Uma linha por produto, para o prompt do assistente. */
export const catalogoEnxuto = produtos
  .map(
    (p) =>
      `${p.codigo} | ${p.nome} | linha: ${p.linha} | ambientes: ${p.ambientes.join(", ") || "-"} | faixas: ${p.faixas.join(", ") || "-"} | lugares: ${p.lugares ?? "não se aplica"}`,
  )
  .join("\n");
