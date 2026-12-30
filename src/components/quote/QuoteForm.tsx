"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { InputField } from "@/components/ui/InputField";
import { montarMensagem } from "@/lib/mensagem-orcamento";
import { gerarNumero, orcamento, salvarEnvio, type ItemOrcamento } from "@/lib/orcamento";
import {
  dadosIniciais,
  mascararTelefone,
  ordemCampos,
  segmentos,
  validar,
  validarCampo,
  type CampoValidado,
  type DadosCliente,
  type Erros,
} from "@/lib/validacao";
import { whatsappUrl } from "@/lib/whatsapp";

const ROTULOS_CAMPOS: Record<CampoValidado, string> = {
  empresa: "Empresa",
  telefone: "Telefone",
  email: "E-mail",
  nome: "Nome para contato",
  segmento: "Segmento",
  lgpd: "Concordância LGPD",
};

/** Formulário "Seus dados": poucos campos, no modelo pedido pelo cliente. Envia o pedido pelo WhatsApp. */
export function QuoteForm({ itens }: { itens: ItemOrcamento[] }) {
  const router = useRouter();
  const [dados, setDados] = useState<DadosCliente>(dadosIniciais);
  const [erros, setErros] = useState<Erros>({});
  const [tocados, setTocados] = useState<Partial<Record<CampoValidado, boolean>>>({});
  const [resumoErro, setResumoErro] = useState<string | null>(null);

  const atualizar = <K extends keyof DadosCliente>(campo: K, valor: DadosCliente[K]) => {
    const novo = { ...dados, [campo]: valor };
    setDados(novo);
    // Revalida só o que já foi tocado ou está com erro (o segmento muda a exigência da empresa).
    setErros((e) =>
      Object.fromEntries(
        ordemCampos.filter((c) => tocados[c] || e[c]).map((c) => [c, validarCampo(c, novo)]),
      ),
    );
  };

  const sair = (campo: CampoValidado) => {
    setTocados((t) => ({ ...t, [campo]: true }));
    setErros((e) => ({ ...e, [campo]: validarCampo(campo, dados) }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const encontrados = validar(dados);
    setErros(encontrados);
    const invalidos = ordemCampos.filter((c) => encontrados[c]);
    if (invalidos.length > 0) {
      setResumoErro(
        invalidos.length === 1
          ? "Corrija o campo destacado para enviar."
          : `Corrija os ${invalidos.length} campos destacados para enviar.`,
      );
      document.getElementById(`orc-${invalidos[0]}`)?.focus();
      return;
    }
    setResumoErro(null);

    const numero = gerarNumero();
    // O número comercial está sempre definido em content/site.
    const url = whatsappUrl(montarMensagem(numero, itens, dados))!;
    window.open(url, "_blank", "noopener,noreferrer");

    salvarEnvio(
      {
        numero,
        data: new Date().toISOString(),
        canal: "whatsapp",
        itens: itens.map(({ slug, codigo, nome, corEstrutura, corTampo, quantidade }) => ({
          slug,
          codigo,
          nome,
          corEstrutura,
          corTampo,
          quantidade,
        })),
      },
      url,
    );
    orcamento.limpar();
    router.push("/orcamento/enviado");
  };

  const campo = (nome: CampoValidado) => ({
    error: erros[nome],
    onBlur: () => sair(nome),
    required: true as const,
    "aria-required": true as const,
  });

  const camposComErro = ordemCampos.filter((c) => erros[c]);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="seus-dados-titulo"
      className="flex flex-col gap-md print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-xs border-b border-sky pb-sm">
        <h2 id="seus-dados-titulo" className="font-sans text-xl font-extrabold text-brand-deep">
          Seus dados
        </h2>
        <span className="type-caption text-secondary">Campos com * são obrigatórios</span>
      </div>

      {resumoErro && (
        <div
          role="alert"
          className="flex flex-col gap-xs rounded-md border border-error bg-page px-md py-sm type-body-sm text-error"
        >
          <p className="flex items-center gap-xs font-semibold">
            <span aria-hidden="true">!</span>
            <span>{resumoErro}</span>
          </p>
          {camposComErro.length > 0 && (
            <ul className="list-disc pl-lg text-primary">
              {camposComErro.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => document.getElementById(`orc-${c}`)?.focus()}
                    className="cursor-pointer text-left font-medium text-error underline-offset-2 hover:underline"
                  >
                    {ROTULOS_CAMPOS[c]}: {erros[c]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="grid gap-md sm:grid-cols-3">
        <InputField
          {...campo("empresa")}
          required={dados.segmento !== "Pessoa física"}
          aria-required={dados.segmento !== "Pessoa física"}
          id="orc-empresa"
          maxLength={120}
          label="Empresa"
          autoComplete="organization"
          value={dados.empresa}
          onChange={(e) => atualizar("empresa", e.target.value)}
        />
        <InputField
          {...campo("telefone")}
          id="orc-telefone"
          label="Telefone"
          type="tel"
          autoComplete="tel-national"
          value={dados.telefone}
          onChange={(e) => atualizar("telefone", mascararTelefone(e.target.value))}
        />
        <InputField
          {...campo("email")}
          id="orc-email"
          maxLength={254}
          label="E-mail"
          type="email"
          autoComplete="email"
          value={dados.email}
          onChange={(e) => atualizar("email", e.target.value)}
        />
      </div>

      <InputField
        {...campo("nome")}
        id="orc-nome"
        maxLength={120}
        label="Nome para contato"
        autoComplete="name"
        value={dados.nome}
        onChange={(e) => atualizar("nome", e.target.value)}
      />

      <div className="grid gap-md sm:grid-cols-[auto_1fr] sm:gap-xl">
        <fieldset aria-describedby={erros.segmento ? "orc-segmento-erro" : undefined}>
          <legend className="type-body-sm text-primary">
            Qual seu segmento?
            <span aria-hidden="true" className="text-error">
              {" "}
              *
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-x-md sm:grid-cols-1">
            {segmentos.map((s, i) => (
              <label key={s} className="flex min-h-11 cursor-pointer items-center gap-xs type-body-sm text-primary sm:min-h-9">
                <input
                  id={i === 0 ? "orc-segmento" : undefined}
                  type="radio"
                  name="segmento"
                  value={s}
                  required
                  checked={dados.segmento === s}
                  onChange={() => atualizar("segmento", s)}
                  className="size-5 shrink-0 cursor-pointer accent-brand"
                />
                {s}
              </label>
            ))}
          </div>
          {erros.segmento && (
            <p id="orc-segmento-erro" className="type-body-sm text-error">
              {erros.segmento}
            </p>
          )}
        </fieldset>

        <div className="flex min-w-0 flex-col gap-2xs">
          <label htmlFor="orc-mensagem" className="type-body-sm text-primary">
            Mensagem
          </label>
          <textarea
            id="orc-mensagem"
            maxLength={1000}
            rows={5}
            placeholder="Ex.: cidade de entrega, prazo ou dúvidas"
            value={dados.mensagem}
            onChange={(e) => atualizar("mensagem", e.target.value)}
            className="w-full flex-1 rounded-md border border-input bg-page px-md py-sm type-body text-primary placeholder:text-secondary hover:border-brand focus:border-focus"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2xs border-t border-sky pt-sm">
        <Checkbox
          id="orc-lgpd"
          alignTop
          checked={dados.lgpd}
          onChange={(e) => {
            atualizar("lgpd", e.target.checked);
            setTocados((t) => ({ ...t, lgpd: true }));
          }}
          aria-required
          aria-invalid={erros.lgpd ? true : undefined}
          aria-describedby={erros.lgpd ? "orc-lgpd-erro" : undefined}
          label={
            <span className="type-body-sm text-secondary">
              Concordo com o uso dos meus dados para contato sobre este orçamento (LGPD).
            </span>
          }
        />
        {erros.lgpd && (
          <p id="orc-lgpd-erro" className="type-body-sm text-error">
            {erros.lgpd}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md bg-action px-xl py-sm type-button text-on-action shadow-xs transition-colors hover:bg-action-hover hover:text-on-action-hover"
      >
        Enviar pelo WhatsApp
      </button>

      <p className="type-caption text-secondary">
        Atendimento direto da fábrica · Respondemos em até 1 hora no horário de atendimento.
      </p>
    </form>
  );
}
