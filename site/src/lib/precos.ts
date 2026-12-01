// Preços por metal. Fica separado do catálogo (sem o JSON das peças) para poder ser usado
// também nos componentes que rodam no navegador.

/** Decisão do Paulo (30/11/2026): ouro 14k = 77,5% do preço em ouro 18k.
 *  Conta: o grama 14k tem ~22% menos ouro e a peça fica ~15% mais leve; o ouro domina o preço. */
export const FATOR_14K = 0.775;

/** Arredonda sempre para cima, ao próximo múltiplo de R$ 5 (regra do Paulo). */
export const paraCima5 = (v: number) => Math.ceil(v / 5) * 5;

export type PrecoMetal = { metal: string; rotulo: string; valor: number };

/** Preços de uma peça, um por metal. Peça de ouro: 18k (preço da planilha) e 14k (calculado). */
export function precosDaPeca(p: { metal: string; preco: number; metalTexto?: string }): PrecoMetal[] {
  if (p.metal === "Ouro") {
    // Meridianos e Tocha também saem em ouro branco, 18k ou 14k (Paulo, 01/12/2026)
    const ouro = /branco/i.test(p.metalTexto ?? "") ? "Ouro branco" : "Ouro";
    return [
      { metal: `${ouro} 18k`, rotulo: `${ouro} 18k`, valor: p.preco },
      { metal: `${ouro} 14k`, rotulo: `${ouro} 14k`, valor: paraCima5(p.preco * FATOR_14K) },
    ];
  }
  return [{ metal: p.metal, rotulo: p.metal === "Prata" ? "Prata 925" : p.metal, valor: p.preco }];
}

/** Menor preço da peça: é o "a partir de" da vitrine e o que vale nos filtros e na ordenação. */
export const precoInicial = (p: { metal: string; preco: number }) => Math.min(...precosDaPeca(p).map((x) => x.valor));

/** A peça tem mais de um preço (aparece "a partir de")? */
export const temVariosPrecos = (p: { metal: string }) => p.metal === "Ouro";
