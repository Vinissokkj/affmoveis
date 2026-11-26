"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { chipClasses } from "@/components/ui/FilterChip";
import { InputField } from "@/components/ui/InputField";
import { contato, isPendente } from "@/content/site";
import { mailtoUrl, montarMensagem } from "@/lib/mensagem-orcamento";
import { gerarNumero, orcamento, salvarEnvio, type ItemOrcamento } from "@/lib/orcamento";
import {
  dadosIniciais,
  mascararCnpj,
  mascararTelefone,
  ordemCampos,
  tiposCliente,
  validar,
  validarCampo,
  type CampoValidado,
  type DadosCliente,
  type Erros,
} from "@/lib/validacao";
import { whatsappUrl } from "@/lib/whatsapp";

const ROTULOS_CAMPOS: Record<CampoValidado, string> = {
  nome: "Nome e cargo",
  orgao: "Órgão, escola ou razão social",
  cnpj: "CNPJ",
  cidade: "Cidade / UF",
  email: "E-mail corporativo ou institucional",
  telefone: "Telefone / WhatsApp",
  lgpd: "Concordância LGPD",
};

/**
 * Formulário "Seus dados" integrado ao layout limpo de checkout (referência Pattern).
 * Campos exatamente os do design (LGPD: nada além disso). Só o nº da ata é opcional.
 */
export function QuoteForm({ itens }: { itens: ItemOrcamento[] }) {
  const router = useRouter();
  const [dados, setDados] = useState<DadosCliente>(dadosIniciais);
  const [erros, setErros] = useState<Erros>({});
  const [tocados, setTocados] = useState<Partial<Record<CampoValidado, boolean>>>({});
  const [resumoErro, setResumoErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  const atualizar = <K extends keyof DadosCliente>(campo: K, valor: DadosCliente[K]) => {
    const novo = { ...dados, [campo]: valor };
    setDados(novo);
    if (campo !== "tipo" && campo !== "ata" && (tocados[campo as CampoValidado] || erros[campo as CampoValidado])) {
      setErros((e) => ({ ...e, [campo]: validarCampo(campo as CampoValidado, novo) }));
    }
  };

  const sair = (campo: CampoValidado) => {
    setTocados((t) => ({ ...t, [campo]: true }));
    setErros((e) => ({ ...e, [campo]: validarCampo(campo, dados) }));
  };

  const enviar = (canal: "whatsapp" | "email") => {
    setAviso(null);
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
    let url: string | null;
    if (canal === "whatsapp") {
      url = whatsappUrl(montarMensagem(numero, itens, dados));
      if (!url) {
        setAviso(
          `O envio por WhatsApp ainda não está disponível: o número comercial não foi configurado.${
            isPendente(contato.email) ? "" : " Use o envio por e-mail."
          }`,
        );
        return;
      }
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      if (isPendente(contato.email)) {
        setAviso(
          `O envio por e-mail ainda não está disponível: o e-mail comercial não foi configurado.${
            whatsappUrl() ? " Use o envio por WhatsApp." : ""
          }`,
        );
        return;
      }
      url = mailtoUrl(
        contato.email,
        `Solicitação de orçamento nº ${numero}`,
        montarMensagem(numero, itens, dados, { negrito: false }),
      );
      window.location.href = url;
    }

    salvarEnvio(
      {
        numero,
        data: new Date().toISOString(),
        canal,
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

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    enviar("whatsapp");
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
          Dados para emissão da proposta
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

      <fieldset className="flex flex-col gap-xs pt-2xs">
        <legend className="mb-xs type-body-sm font-medium text-primary">Tipo de comprador</legend>
        <div className="flex flex-wrap gap-xs">
          {tiposCliente.map((t) => {
            const marcado = dados.tipo === t.valor;
            return (
              <label key={t.valor} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="tipo"
                  value={t.valor}
                  checked={marcado}
                  onChange={() => atualizar("tipo", t.valor)}
                  className="peer sr-only"
                />
                <span
                  className={`${chipClasses(marcado)} peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--color-border-focus)]`}
                >
                  {t.rotulo}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-md sm:grid-cols-2">
        <InputField
          {...campo("nome")}
          id="orc-nome"
          maxLength={120}
          label="Nome e cargo"
          placeholder="Seu nome completo"
          autoComplete="name"
          value={dados.nome}
          onChange={(e) => atualizar("nome", e.target.value)}
        />
        <InputField
          {...campo("orgao")}
          id="orc-orgao"
          maxLength={120}
          label="Órgão, escola ou razão social"
          placeholder="Ex.: Secretaria Municipal de Educação"
          autoComplete="organization"
          value={dados.orgao}
          onChange={(e) => atualizar("orgao", e.target.value)}
        />
      </div>

      <div className="grid gap-md sm:grid-cols-2">
        <InputField
          {...campo("cnpj")}
          id="orc-cnpj"
          label="CNPJ"
          placeholder="00.000.000/0000-00"
          inputMode="numeric"
          value={dados.cnpj}
          onChange={(e) => atualizar("cnpj", mascararCnpj(e.target.value))}
        />
        <InputField
          {...campo("cidade")}
          id="orc-cidade"
          maxLength={120}
          label="Cidade / UF"
          placeholder="Ex.: Cidade / UF"
          autoComplete="address-level2"
          value={dados.cidade}
          onChange={(e) => atualizar("cidade", e.target.value)}
        />
      </div>

      <div className="grid gap-md sm:grid-cols-2">
        <InputField
          {...campo("email")}
          id="orc-email"
          maxLength={254}
          label="E-mail corporativo ou institucional"
          type="email"
          placeholder="voce@orgao.gov.br"
          autoComplete="email"
          value={dados.email}
          onChange={(e) => atualizar("email", e.target.value)}
        />
        <InputField
          {...campo("telefone")}
          id="orc-telefone"
          label="Telefone / WhatsApp"
          type="tel"
          placeholder="(00) 00000-0000"
          autoComplete="tel-national"
          value={dados.telefone}
          onChange={(e) => atualizar("telefone", mascararTelefone(e.target.value))}
        />
      </div>

      <InputField
        id="orc-ata"
        maxLength={80}
        label="Nº da ata de registro de preços ou edital (opcional)"
        placeholder="Informe caso a compra seja por adesão ou pregão"
        value={dados.ata}
        onChange={(e) => atualizar("ata", e.target.value)}
      />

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

      {aviso && (
        <p role="alert" className="rounded-md border border-sky bg-sky p-sm type-body-sm text-primary">
          {aviso}
        </p>
      )}

      {/* Barra de ações estilo botão "Continue" da referência Pattern */}
      <div className="flex flex-col gap-sm border-t border-sky pt-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-xs">
          <button
            type="button"
            onClick={() => enviar("email")}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-sky bg-page px-md py-xs type-body-sm font-semibold text-primary transition-colors hover:border-brand hover:bg-sky"
          >
            Enviar por e-mail
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-sky bg-page px-md py-xs type-body-sm font-medium text-secondary transition-colors hover:border-brand hover:bg-sky hover:text-primary"
          >
            Baixar PDF
          </button>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-md bg-action px-xl py-sm type-button text-on-action shadow-xs transition-colors hover:bg-action-hover hover:text-on-action-hover"
        >
          Enviar orçamento pelo WhatsApp
        </button>
      </div>

      <p className="type-caption text-secondary">
        Atendimento direto da fábrica · Respondemos em até 1 hora no horário de atendimento.
      </p>
    </form>
  );
}
