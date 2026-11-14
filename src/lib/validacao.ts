/**
 * Validação e máscaras do formulário de orçamento. Mensagens em português do Brasil.
 */

export const soDigitos = (v: string) => v.replace(/\D/g, "");

/** 00.000.000/0000-00 (formata enquanto digita). */
export function mascararCnpj(v: string): string {
  const d = soDigitos(v).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

/** (00) 0000-0000 ou (00) 00000-0000. */
export function mascararTelefone(v: string): string {
  const d = soDigitos(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Confere os dígitos verificadores do CNPJ. */
export function cnpjValido(v: string): boolean {
  const d = soDigitos(v);
  if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
  const calc = (base: string) => {
    let pesoInicial = base.length - 7;
    let soma = 0;
    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * pesoInicial--;
      if (pesoInicial < 2) pesoInicial = 9;
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  const dv1 = calc(d.slice(0, 12));
  const dv2 = calc(d.slice(0, 12) + dv1);
  return dv1 === Number(d[12]) && dv2 === Number(d[13]);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type TipoCliente = "orgao-publico" | "escola-particular" | "empresa";

export const tiposCliente: { valor: TipoCliente; rotulo: string }[] = [
  { valor: "orgao-publico", rotulo: "Órgão público" },
  { valor: "escola-particular", rotulo: "Escola particular" },
  { valor: "empresa", rotulo: "Empresa" },
];

export type DadosCliente = {
  tipo: TipoCliente;
  nome: string;
  orgao: string;
  cnpj: string;
  cidade: string;
  email: string;
  telefone: string;
  ata: string;
  lgpd: boolean;
};

export type CampoValidado = Exclude<keyof DadosCliente, "tipo" | "ata">;
export type Erros = Partial<Record<CampoValidado, string>>;

export const dadosIniciais: DadosCliente = {
  tipo: "orgao-publico",
  nome: "",
  orgao: "",
  cnpj: "",
  cidade: "",
  email: "",
  telefone: "",
  ata: "",
  lgpd: false,
};

/** Ordem em que os campos aparecem (para focar o primeiro com erro). */
export const ordemCampos: CampoValidado[] = ["nome", "orgao", "cnpj", "cidade", "email", "telefone", "lgpd"];

export function validarCampo(campo: CampoValidado, d: DadosCliente): string | undefined {
  switch (campo) {
    case "nome":
      return d.nome.trim().length < 3 ? "Informe seu nome e cargo." : undefined;
    case "orgao":
      return d.orgao.trim().length < 2 ? "Informe o órgão ou a razão social." : undefined;
    case "cnpj": {
      const n = soDigitos(d.cnpj).length;
      if (n === 0) return "Informe o CNPJ.";
      if (n !== 14) return `O CNPJ precisa ter 14 dígitos (você digitou ${n}).`;
      return cnpjValido(d.cnpj) ? undefined : "CNPJ inválido. Confira os números.";
    }
    case "cidade":
      return d.cidade.trim().length < 2 ? "Informe a cidade e a UF." : undefined;
    case "email":
      if (!d.email.trim()) return "Informe o e-mail.";
      return EMAIL_RE.test(d.email.trim()) ? undefined : "E-mail inválido. Exemplo: nome@orgao.gov.br";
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
