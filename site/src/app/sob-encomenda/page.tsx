import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, Rodape } from "@/components/Blocos";
import { FormEncomenda } from "@/components/FormEncomenda";
import { pecas } from "@/lib/catalogo";

export const metadata = { title: "Sob Encomenda · PSantoro Joias" };

// Sob encomenda = peças do catálogo que não estão prontas no momento, ou com ajuste de tamanho.
// Não há criação sob medida: todo desenho é autoral, de Paulo Santoro. Textos PROVISÓRIOS (Fase 1).
const PASSOS = [
  { nome: "Escolha a peça", texto: "Qualquer joia das coleções pode ser encomendada, no metal e no tamanho que você precisa." },
  { nome: "Confirmação", texto: "Confirmamos com você metal, tamanho, valor e prazo." },
  { nome: "Produção", texto: "Confirmado o pagamento, a peça entra em produção." },
  { nome: "Entrega", texto: "A joia segue pelos Correios, com frete grátis, na caixa PSantoro." },
];

export default function SobEncomenda() {
  const nomes = pecas
    .filter((p) => p.colecao !== "Astorya")
    .map((p) => p.nome)
    .sort((a, b) => a.localeCompare(b, "pt-BR"));

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />

      <section className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-16 sm:px-8 lg:px-12 lg:pt-28">
        <h1 className="max-w-3xl text-5xl font-light leading-[1.02] sm:text-6xl lg:text-8xl">Sua joia, feita para você.</h1>
        <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-suave">
          Toda peça das coleções pode ser feita sob encomenda: quando não está pronta no momento ou quando você precisa
          de um ajuste de tamanho.
        </p>
        <p className="mt-4 max-w-xl font-light leading-relaxed text-suave">
          A maioria das encomendas pode ser feita direto na{" "}
          <Link href="/joias" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
            página da peça
          </Link>
          , escolhendo metal e tamanho. Use o formulário abaixo para o que não estiver lá.
        </p>
      </section>

      <section className="border-t border-linha">
        <div className="mx-auto grid max-w-[1200px] gap-16 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-24 lg:px-12 lg:py-24">
          {/* Como funciona: sequência real de etapas */}
          <div>
            <h2 className="text-4xl font-light">Como funciona</h2>
            <ol className="mt-10">
              {PASSOS.map((p, i) => (
                <li key={p.nome} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-linha py-6 last:border-b">
                  <span className="serifa text-3xl font-light leading-none text-destaque">{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-light leading-none">{p.nome}</h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-suave">{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-md text-sm font-light leading-relaxed text-suave">
              Prazo de produção: 10 a 18 dias úteis para ouro (18k ou 14k) e 7 a 15 dias úteis para prata 925, contados a partir
              da confirmação do pagamento, mais o prazo dos Correios.
            </p>
          </div>

          <div>
            <h2 className="text-4xl font-light">Encomendar uma peça</h2>
            <p className="mt-4 mb-10 max-w-md font-light leading-relaxed text-suave">
              Diga qual peça, o metal e o tamanho. Respondemos pelo WhatsApp com valor e prazo.
            </p>
            <FormEncomenda pecas={nomes} />
          </div>
        </div>
      </section>

      <Rodape />
    </div>
  );
}
