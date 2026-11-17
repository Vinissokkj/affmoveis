import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { FinalCta } from "@/components/FinalCta";
import { CAPS } from "@/components/home/EditorialTitle";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Container";
import { privacidade } from "@/content/institucional";
import { contato, empresa, enderecoCompleto, exibir } from "@/content/site";
import { cn } from "@/lib/cn";
import { openGraphBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: privacidade.descricao,
  alternates: { canonical: "/privacidade" },
  openGraph: { ...openGraphBase, title: "Política de privacidade — AFFMOVEIS", description: privacidade.descricao, url: "/privacidade" },
};

function Bloco({ id, numero, titulo, children }: { id: string; numero: string; titulo: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      data-reveal="up"
      className="flex flex-col gap-sm rounded-lg border border-default bg-page p-lg shadow-card-hover md:p-xl"
    >
      <div className="flex items-center justify-between gap-sm border-b border-default pb-xs">
        <span className={cn("text-brand tabular-nums", CAPS)}>Seção {numero}</span>
        <span aria-hidden="true" className="h-[2px] w-6 bg-error" />
      </div>
      <h2 id={id} className="font-sans text-xl font-semibold text-primary">
        {titulo}
      </h2>
      <div className="flex flex-col gap-sm type-body text-secondary [&_li]:ml-lg [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2xs">
        {children}
      </div>
    </section>
  );
}

/**
 * Política de privacidade (LGPD) — descreve o que o site faz de fato hoje.
 * Texto-base para revisão jurídica; itens entre colchetes dependem do cliente.
 */
export default function PrivacidadePage() {
  return (
    <div className="bg-page text-primary">
      <PageHeader
        breadcrumb={[{ label: "Início", href: "/" }, { label: "Política de privacidade" }]}
        eyebrow="LGPD & Transparência"
        watermark="LGPD"
        title={privacidade.titulo}
        description={privacidade.descricao}
      />

      <div className="border-b border-dashed border-cream bg-page">
        <Container className="py-2xl lg:border-x lg:border-dashed lg:border-cream lg:py-3xl">
          <div className="flex max-w-[820px] flex-col gap-lg">
            <p className={cn("text-secondary", CAPS)}>Última atualização: {privacidade.atualizacao}.</p>

            <Bloco id="controlador" numero="01" titulo="1. Quem é o controlador dos dados">
              <p>
                {empresa.razaoSocial} ({empresa.nome}), CNPJ {exibir(empresa.cnpj)}, com sede em {enderecoCompleto}.
              </p>
            </Bloco>

            <Bloco id="dados" numero="02" titulo="2. Quais dados coletamos">
              <p>
                O site só coleta dados pessoais no formulário do <Link href="/orcamento" className="text-link underline">Meu Orçamento</Link>, e apenas quando você decide enviar a solicitação:
              </p>
              <ul>
                <li>tipo de cliente, nome e cargo;</li>
                <li>órgão ou razão social e CNPJ;</li>
                <li>cidade/UF, e-mail e telefone/WhatsApp;</li>
                <li>número da ata ou do edital (opcional);</li>
                <li>os itens, as cores e as quantidades do orçamento.</li>
              </ul>
              <p>Não usamos cookies de publicidade nem ferramentas de rastreamento ou estatística de navegação.</p>
            </Bloco>

            <Bloco id="finalidade" numero="03" titulo="3. Para que usamos e base legal">
              <p>
                Os dados são usados somente para responder à sua solicitação de orçamento e entrar em contato sobre ela. A base
                legal é o seu consentimento, dado na caixa de concordância do formulário (art. 7º, I, da LGPD), e a execução de
                procedimentos preliminares a um contrato a seu pedido (art. 7º, V).
              </p>
            </Bloco>

            <Bloco id="envio" numero="04" titulo="4. Como os dados chegam até nós">
              <p>
                O site não guarda os dados do formulário em servidor. Ao enviar, você escolhe o canal: o WhatsApp ou o seu
                programa de e-mail é aberto com a mensagem pronta, e o envio acontece por esse serviço, sujeito também às
                políticas de privacidade dele.
              </p>
              <p>
                No seu navegador ficam guardados apenas os itens do orçamento e o resumo do último pedido (número, data, canal
                e itens), para a página de confirmação. Esses dados não incluem informações pessoais. O link para reenviar a
                mensagem, que contém seus dados de contato, fica só enquanto a aba estiver aberta.
              </p>
            </Bloco>

            <Bloco id="armazenamento" numero="05" titulo="5. Armazenamento e prazo de guarda">
              <p>
                O site não armazena os dados do seu pedido de orçamento. Ao enviar, a mensagem segue pelo WhatsApp ou pelo
                e-mail comercial da {empresa.nome}, e é nesses canais que ela fica guardada. No seu navegador ficam apenas os
                itens do orçamento, sem dados pessoais; os dados de contato ficam só enquanto a aba estiver aberta.
              </p>
              <p>
                Guardamos os pedidos de orçamento por até 12 meses após o último contato. Se o orçamento resultar em compra, os
                dados passam a integrar os registros da venda e são mantidos pelo prazo exigido pela legislação fiscal, em
                geral 5 anos. Você pode pedir a exclusão dos seus dados a qualquer momento pelo e-mail{" "}
                <a href={`mailto:${exibir(contato.email)}`} className="text-link underline">
                  {exibir(contato.email)}
                </a>
                .
              </p>
            </Bloco>

            <Bloco id="compartilhamento" numero="06" titulo="6. Compartilhamento">
              <p>Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</p>
            </Bloco>

            <Bloco id="direitos" numero="07" titulo="7. Seus direitos">
              <p>Conforme o art. 18 da LGPD, você pode solicitar a qualquer momento:</p>
              <ul>
                <li>confirmação de que tratamos seus dados e acesso a eles;</li>
                <li>correção de dados incompletos, inexatos ou desatualizados;</li>
                <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
                <li>eliminação dos dados tratados com base no consentimento e revogação do consentimento;</li>
                <li>informação sobre com quem os dados foram compartilhados.</li>
              </ul>
            </Bloco>

            <Bloco id="contato-privacidade" numero="08" titulo="8. Como falar conosco sobre privacidade">
              <p>
                Para exercer seus direitos ou tirar dúvidas sobre privacidade, use o e-mail{" "}
                <a href={`mailto:${exibir(contato.email)}`} className="text-link underline">
                  {exibir(contato.email)}
                </a>{" "}
                ou o telefone {exibir(contato.telefone)}.
              </p>
            </Bloco>

            <Bloco id="alteracoes" numero="09" titulo="9. Alterações nesta política">
              <p>Esta política pode ser atualizada. A data da última atualização fica sempre no topo desta página.</p>
            </Bloco>
          </div>
        </Container>
      </div>

      <FinalCta />
    </div>
  );
}
