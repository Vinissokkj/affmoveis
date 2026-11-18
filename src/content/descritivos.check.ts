/** Verificação simples dos descritivos: compile com tsc e rode com node (ver relatório). */
import assert from "node:assert/strict";
import { gerarDescritivo, tamanhosDoProduto } from "./descritivos";

const produtos = {
  "AFF 08": ["maternal", "infantil", "juvenil"],
  "AFF 05": ["infantil"],
  "AFF 06": ["infantil", "juvenil", "adulto"],
  "AFF 04": ["maternal", "infantil", "juvenil"],
} as const;

for (const [codigo, tamanhos] of Object.entries(produtos)) {
  assert.deepEqual(tamanhosDoProduto(codigo).map((t) => t.slug), tamanhos, codigo);
  for (const t of tamanhos) {
    const d = gerarDescritivo(codigo, t);
    assert.ok(d, `${codigo} ${t}`);
    const resumoTexto = [d.titulo, ...d.resumo.map((s) => `${s.titulo} – ${s.texto}`)].join("\n");
    for (const [nome, txt] of [["completo", d.textoPlano], ["resumo", resumoTexto]] as const) {
      assert.ok(!/[{}]/.test(txt), `${codigo} ${t} ${nome}: marcador sobrando`);
    }
    assert.ok(d.textoPlano.includes(`TAMANHO ${t.toUpperCase()}`) || codigo === "AFF 05");
    assert.ok(d.resumo.length > 0 && d.resumo.length <= d.secoes.length);
    assert.ok(d.resumo.every((s) => s.texto.length < 400));
    assert.ok(resumoTexto.length < d.textoPlano.length, `${codigo} ${t}: resumo deve ser menor`);
  }
}

function completo(codigo: string, t: "maternal" | "infantil" | "juvenil" | "adulto") {
  const d = gerarDescritivo(codigo, t);
  assert.ok(d);
  return d;
}
const resumoDe = (d: ReturnType<typeof completo>) => d.resumo.map((s) => s.texto).join("\n");

// AFF 08
const a08 = completo("AFF 08", "maternal");
assert.ok(a08.textoPlano.includes("altura do tampo ao chão 46 cm,"));
assert.ok(a08.textoPlano.includes("Medindo 26 cm de altura do assento ao chão."));
assert.ok(resumoDe(a08).includes("altura do tampo ao chão 46 cm"));
assert.ok(resumoDe(a08).includes("suporta 15 kg"));

// AFF 05
const a05 = completo("AFF 05", "infantil");
assert.ok(a05.textoPlano.includes("59 cm da superfície do tampo ao chão"));
assert.ok(a05.textoPlano.includes("assento ao chão: 35 cm"));
assert.ok(resumoDe(a05).includes("59 cm da superfície do tampo ao chão"));
assert.ok(resumoDe(a05).includes("35 cm do chão"));
assert.equal(a05.resumo.filter((s) => s.titulo === "PONTEIRAS").length, 1);
assert.equal(a05.secoes.filter((s) => s.titulo.startsWith("PONTEIRAS")).length, 2);

// AFF 06 (texto base adulto: 76 / 46)
const a06 = completo("AFF 06", "adulto");
assert.ok(a06.titulo.includes("TAMANHO ADULTO"));
assert.ok(a06.textoPlano.includes("tampo ao chão de 76 cm."));
assert.ok(a06.textoPlano.includes("Medida do assento ao chão: 46 cm."));
assert.ok(resumoDe(a06).includes("76 cm da superfície do tampo ao chão"));
assert.ok(resumoDe(a06).includes("assento a 46 cm do chão"));
assert.ok(completo("AFF 06", "infantil").textoPlano.includes("tampo ao chão de 59 cm."));

// AFF 04: 68 cm na parte anterior é largura fixa, não altura.
for (const [t, tampo, assento] of [["maternal", "46 cm", "26 cm"], ["infantil", "59 cm", "35 cm"], ["juvenil", "68 cm", "38 cm"]] as const) {
  const a04 = completo("AFF 04", t);
  for (const txt of [a04.textoPlano, resumoDe(a04)]) {
    assert.ok(txt.includes("68 cm na parte anterior"), `04 ${t}`);
    assert.ok(txt.includes(`tampo ao chão: ${tampo}`), `04 ${t}`);
  }
  assert.ok(a04.textoPlano.includes(`Medida do assento ao chão: ${assento}.`));
}
const a04 = completo("AFF 04", "maternal");
assert.ok(a04.titulo.includes("TETRA TRAPÉZIO – TAMANHO MATERNAL"));
assert.ok(a04.secoes.some((s) => s.titulo === "ESTRUTURA DA MESA"));
assert.ok(!a04.resumo.some((s) => s.titulo === "ESTRUTURA DA MESA"), "resumo sem a estrutura duplicada");
assert.ok(a04.resumo.some((s) => s.titulo === "ESTRUTURA DA CADEIRA"));

console.log("descritivos: ok");
