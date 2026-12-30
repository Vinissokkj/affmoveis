/**
 * Validação e máscaras do formulário de orçamento. Mensagens em português do Brasil.
 */

export const soDigitos = (v: string) => v.replace(/\D/g, "");

/** (00) 0000-0000 ou (00) 00000-0000. */
export function mascararTelefone(v: string): string {
  const d = soDigitos(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const segmentos = ["Escola", "Universidade", "Igreja", "Pessoa física", "Revenda", "Outros"] as const;
export type Segmento = (typeof segmentos)[number];

export type DadosCliente = {
  empresa: string;
  telefone: string;
  email: string;
  nome: string;
  segmento: Segmento | "";
  mensagem: string;
  lgpd: boolean;
};

export type CampoValidado = Exclude<keyof DadosCliente, "mensagem">;
export type Erros = Partial<Record<CampoValidado, string>>;

export const dadosIniciais: DadosCliente = {
  empresa: "",
  telefone: "",
  email: "",
  nome: "",
  segmento: "",
  mensagem: "",
  lgpd: false,
};

/** Ordem em que os campos aparecem (para focar o primeiro com erro). */
export const ordemCampos: CampoValidado[] = ["empresa", "telefone", "email", "nome", "segmento", "lgpd"];

export function validarCampo(campo: CampoValidado, d: DadosCliente): string | undefined {
  switch (campo) {
    case "empresa":
      // Pessoa física não tem empresa.
      return d.segmento !== "Pessoa física" && d.empresa.trim().length < 2 ? "Informe a empresa ou escola." : undefined;
    case "nome":
      return d.nome.trim().length < 3 ? "Informe o nome para contato." : undefined;
    case "segmento":
      return d.segmento ? undefined : "Escolha o seu segmento.";
    case "email":
      if (!d.email.trim()) return "Informe o e-mail.";
      return EMAIL_RE.test(d.email.trim()) ? undefined : "E-mail inválido. Exemplo: nome@email.com";
    case "telefone": {
      const n = soDigitos(d.telefone).length;
      if (n === 0) return "Informe o telefone ou WhatsApp.";
      return n === 10 || n === 11 ? undefined : "Telefone inválido. Use DDD + número, ex.: (21) 99999-9999.";
    }
    case "lgpd":
      return d.lgpd ? undefined : "Para enviar, é preciso concordar com o uso dos dados para contato.";
  }
}

export function validar(d: DadosCliente): Erros {
  const erros: Erros = {};
  for (const campo of ordemCampos) {
    const e = validarCampo(campo, d);
    if (e) erros[campo] = e;
  }
  return erros;
}
