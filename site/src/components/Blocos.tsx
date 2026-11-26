import Image from "next/image";
import Link from "next/link";
import { colecaoPorNome, CONDICAO_PAGAMENTO, formatarPreco, PARCELAS_MAXIMAS, type Peca } from "@/lib/catalogo";

/** Faixa discreta avisando que é um protótipo, com atalhos para as páginas a avaliar. */
export function AvisoPrototipo() {
  return (
    <div className="bg-[#446992] px-4 py-2 text-center text-[11px] tracking-wide text-white">
      Protótipo · Fase 1 · textos e preços provisórios ·{" "}
      <Link href="/" className="underline underline-offset-2">Home</Link> ·{" "}
      <Link href="/colecoes/cinetika" className="underline underline-offset-2">Coleção</Link> ·{" "}
      <Link href="/joias/anel-saturno" className="underline underline-offset-2">Produto</Link> ·{" "}
      <Link href="/joias" className="underline underline-offset-2">Joias</Link> ·{" "}
      <Link href="/nossa-proposta" className="underline underline-offset-2">Nossa Proposta</Link> ·{" "}
      <Link href="/sob-encomenda" className="underline underline-offset-2">Sob Encomenda</Link> ·{" "}
      <Link href="/nova-colecao" className="underline underline-offset-2">Nova Coleção</Link>
    </div>
  );
}

/** Cartão de peça: imagem grande, nome e preço. Nunca usado em grade densa. */
export function CartaoPeca({ peca, proporcao = "aspect-[4/5]", tamanhos }: { peca: Peca; proporcao?: string; tamanhos: string }) {
  const colecao = colecaoPorNome(peca.colecao);
  return (
    <Link href={`/joias/${peca.slug}`} className="group block">
      <div className={`relative ${proporcao} overflow-hidden bg-superficie`}>
        <Image
          src={peca.imagens[0]}
          alt={peca.nome}
          fill
          sizes={tamanhos}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          {colecao && <p className="rotulo text-suave">{colecao.nome}</p>}
          <h3 className="mt-1 text-lg font-light">{peca.nome}</h3>
        </div>
        <p className="shrink-0 text-sm text-suave">{formatarPreco(peca.preco)}</p>
      </div>
    </Link>
  );
}

export function Preco({ valor }: { valor: number }) {
  return (
    <div>
      <p className="text-2xl font-light">{formatarPreco(valor)}</p>
      <p className="mt-1 text-sm text-suave">
        {CONDICAO_PAGAMENTO}
      </p>
    </div>
  );
}

/** Faixa de confiança. As condições de pagamento só aparecem na página da peça
 *  (momento da compra), não na Home nem nas coleções. */
export function FaixaConfianca({ pagamento = false }: { pagamento?: boolean }) {
  const todos = [
    ["Design autoral", "Peças criadas por Paulo Santoro"],
    ["Ouro 18k e Prata 925", "Metais nobres, sob encomenda ou pronta entrega"],
    [`Até ${PARCELAS_MAXIMAS}x no cartão`, "Pix, boleto e cartão"],
    ["Frete grátis", "Para todo o Brasil"],
  ];
  const itens = pagamento ? todos : todos.filter(([t]) => !t.includes("no cartão"));
  return (
    <section className="border-y border-linha">
      <ul className={`mx-auto grid max-w-[1440px] grid-cols-2 gap-y-8 px-4 py-10 sm:px-8 ${itens.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:px-12`}>
        {itens.map(([t, s]) => (
          <li key={t} className="pr-4">
            <p className="rotulo">{t}</p>
            <p className="mt-2 text-sm font-light text-suave">{s}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LINKS_RODAPE: Record<string, string> = {
  "Nova Coleção": "/nova-colecao",
  "Coleções Temáticas": "/#colecoes",
  Joias: "/joias",
  "Sob Encomenda": "/sob-encomenda",
  "Nossa Proposta": "/nossa-proposta",
  Instagram: "https://www.instagram.com/psantorojoias",
};

export function Rodape() {
  return (
    <footer className="mt-auto border-t border-linha">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-12">
        <div>
          <Image src="/marca/logo-psantoro-branco.png" alt="PSantoro" width={471} height={342} className="hidden h-11 w-auto [.tema-escuro_&]:block" />
          <Image src="/marca/logo-psantoro-preto.png" alt="PSantoro" width={471} height={342} className="h-11 w-auto [.tema-escuro_&]:hidden" />
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-suave">
            Joias autorais em ouro 18k e prata 925, organizadas em coleções temáticas.
          </p>
        </div>
        {[
          ["Loja", ["Nova Coleção", "Coleções Temáticas", "Novos Lançamentos", "Joias", "Sob Encomenda"]],
          ["A marca", ["Nossa Proposta", "Blog", "Vídeos", "Instagram"]],
          ["Ajuda", ["Como comprar", "Pagamento", "Frete e prazos", "Trocas e devoluções", "Privacidade"]],
        ].map(([titulo, links]) => (
          <div key={titulo as string}>
            <p className="rotulo">{titulo}</p>
            <ul className="mt-4 space-y-2 text-sm font-light text-suave">
              {(links as string[]).map((l) =>
                LINKS_RODAPE[l] ? (
                  <li key={l}>
                    <Link href={LINKS_RODAPE[l]} className="transition-colors hover:text-texto">{l}</Link>
                  </li>
                ) : (
                  <li key={l}>{l}</li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto max-w-[1440px] px-4 pb-8 text-xs text-suave sm:px-8 lg:px-12">
        © 2027 PSantoro Joias · Design de Paulo Santoro
      </p>
    </footer>
  );
}
