"use client";

import { useActionState, useMemo, useState } from "react";
import { adicionarASacola, calcularFrete } from "@/app/loja/acoes";

// Formatação local (não importar o catálogo inteiro no navegador).
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const formatarPreco = (v: number) => brl.format(v);
// Até 10x no cartão com juros do cliente: o valor da parcela aparece no checkout.
const CONDICAO_PAGAMENTO = "Em até 10x no cartão · Pix e boleto";

/** Prazo de produção em dias úteis (regra do site atual). Pronta entrega: só preparo.
 *  Ouro é sempre sob encomenda. Na Fase 3, virá de um campo da peça na Nuvemshop. */
function prazoProducao(v: { values: string[]; stock: number | null }): [number, number] {
  const ouro = v.values.some((x) => /ouro/i.test(x));
  if (!ouro && v.stock !== null && v.stock > 0) return [1, 2];
  return ouro ? [10, 18] : [7, 15];
}

/** Dias de preparo que a Nuvemshop já soma ao prazo dos Correios (Configurações >
 *  Centro de distribuição). O site desconta esse valor fixo e põe no lugar o prazo
 *  de produção da peça/metal. Se mudar lá, mude aqui. */
const PREPARO_NUVEMSHOP = 15;
const transporte = (dias: number) => Math.max(0, dias - PREPARO_NUVEMSHOP);
const nomeEnvio = (nome: string) => nome.replace(/^Nuvem Envio\s+/i, "");

type Variante = {
  id: number;
  values: string[];
  price: string | null;
  promotional_price: string | null;
  stock: number | null;
};

/** Escolha de opções (metal, tamanho...), preço da variante, frete e "Adicionar à sacola",
 *  com dados reais da Nuvemshop. */
export function CompraLoja({ produtoId, atributos, variantes }: { produtoId: number; atributos: string[]; variantes: Variante[] }) {
  const disponiveis = variantes.filter((v) => v.price !== null);
  const inicial = disponiveis.find((v) => v.stock === null || v.stock > 0) ?? disponiveis[0];
  const [escolha, setEscolha] = useState<string[]>(inicial?.values ?? []);
  const variante = useMemo(
    () => disponiveis.find((v) => v.values.every((x, i) => x === escolha[i])),
    [disponiveis, escolha],
  );
  const semEstoque = variante?.stock === 0;

  const [estado, adicionar, adicionando] = useActionState(adicionarASacola, undefined);
  const [frete, cotar, cotando] = useActionState(calcularFrete, undefined);

  const preco = variante ? Number(variante.promotional_price ?? variante.price) : 0;
  const cheio = variante?.promotional_price ? Number(variante.price) : null;

  return (
    <div>
      {variante ? (
        <div>
          <p className="text-2xl font-light">
            {cheio && <span className="mr-3 text-lg text-suave line-through">{formatarPreco(cheio)}</span>}
            {formatarPreco(preco)}
          </p>
          <p className="mt-1 text-sm text-suave">
            {CONDICAO_PAGAMENTO}
          </p>
          <p className="mt-3 text-sm text-destaque">Frete grátis para todo o Brasil · Correios</p>
        </div>
      ) : (
        <p className="text-sm text-suave">Combinação indisponível.</p>
      )}

      {atributos.map((nome, i) => {
        const valores = [...new Set(disponiveis.map((v) => v.values[i]))];
        return (
          <fieldset key={nome} className="mt-8">
            <legend className="rotulo text-suave">{nome}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {valores.map((valor) => {
                const ativo = escolha[i] === valor;
                return (
                  <button
                    key={valor}
                    type="button"
                    aria-pressed={ativo}
                    onClick={() => setEscolha((e) => e.map((x, j) => (j === i ? valor : x)))}
                    className={`min-w-12 border px-4 py-3 text-sm font-light transition-colors ${ativo ? "border-texto" : "border-linha text-suave hover:border-texto"}`}
                  >
                    {valor}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      <form action={adicionar} className="mt-10 grid gap-3">
        <input type="hidden" name="produto" value={produtoId} />
        <input type="hidden" name="variante" value={variante?.id ?? ""} />
        <button
          type="submit"
          disabled={!variante || semEstoque || adicionando}
          className="rotulo bg-destaque py-5 text-fundo transition-opacity hover:opacity-85 disabled:opacity-40"
        >
          {adicionando ? "Adicionando…" : semEstoque ? "Sem estoque" : "Adicionar à sacola"}
        </button>
        {estado?.erro && <p className="text-sm text-red-400">{estado.erro}</p>}
      </form>

      <form action={cotar} className="mt-8">
        <label htmlFor="cep" className="rotulo text-suave">Prazo de entrega</label>
        <input type="hidden" name="variante" value={variante?.id ?? ""} />
        <div className="mt-3 flex gap-2">
          <input
            id="cep"
            name="cep"
            inputMode="numeric"
            placeholder="00000-000"
            defaultValue={frete?.cep}
            maxLength={9}
            className="w-40 border border-linha bg-transparent px-4 py-3 text-sm font-light outline-none focus:border-texto"
          />
          <button type="submit" disabled={cotando} className="rotulo border border-linha px-5 transition-colors hover:border-texto">
            {cotando ? "…" : "OK"}
          </button>
        </div>
        {frete?.erro && <p className="mt-3 text-sm text-red-400">{frete.erro}</p>}
        {frete?.opcoes && variante && (() => {
          const [pMin, pMax] = prazoProducao(variante);
          return (
            <div className="mt-4 text-sm font-light">
              <ul className="space-y-2">
                {frete.opcoes.map((o) => {
                  const d = o.days_until;
                  return (
                    <li key={o.code + o.name} className="flex justify-between gap-4 border-b border-linha pb-2">
                      <span>
                        {nomeEnvio(o.name)}
                        <span className="block text-xs text-suave">
                          {d
                            ? `Entrega em ${pMin + transporte(d.working_start)} a ${pMax + transporte(d.working_end)} dias úteis`
                            : `Produção e preparo: ${pMin} a ${pMax} dias úteis + prazo de envio`}
                        </span>
                      </span>
                      <span className="shrink-0 text-destaque">Grátis</span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-suave">
                {pMin <= 2 ? "Pronta entrega." : "Peça produzida sob encomenda."} O prazo começa a contar após a confirmação do pagamento.
              </p>
            </div>
          );
        })()}
      </form>
    </div>
  );
}
