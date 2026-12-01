import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, CartaoPeca, FaixaConfianca, Rodape } from "@/components/Blocos";
import { Galeria, Opcoes } from "@/components/Produto";
import { videosDaPeca } from "@/data/videos";
import { colecaoPorNome, CONDICAO_PAGAMENTO, pecaPorSlug, pecas, pecasDaColecao, tambemEmOuro } from "@/lib/catalogo";
import { precosDaPeca } from "@/lib/precos";

// Protótipo: página pode bloquear na navegação. Na Fase 3 o conteúdo dinâmico
// (preço e estoque vindos da Nuvemshop) ficará dentro de <Suspense>.
export const instant = false;

export async function generateStaticParams() {
  return pecas.map((p) => ({ slug: p.slug }));
}

export default async function PaginaProduto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const peca = pecaPorSlug(slug);
  if (!peca) notFound();

  const colecao = colecaoPorNome(peca.colecao);
  // "Da mesma coleção": as 3 peças que vêm logo depois desta na coleção, voltando ao começo no fim.
  // Assim cada página indica peças diferentes (pedido do Paulo, 01/12/2026), sempre as mesmas por página.
  const daColecao = pecasDaColecao(peca.colecao);
  const aqui = daColecao.findIndex((p) => p.slug === peca.slug);
  const relacionadas = [...daColecao.slice(aqui + 1), ...daColecao.slice(0, Math.max(aqui, 0))].slice(0, 3);
  const detalhes = [
    // Peça de ouro sai em 18k ou 14k: o texto da planilha só fala do 18k
    ["Metal", peca.metal === "Ouro" ? (peca.metalTexto || "Ouro").replace(/18\s*kt?/i, "18k ou 14k") : peca.metalTexto || peca.metal],
    ["Pedra", peca.pedra],
    ["Prazo", peca.prazo],
    ["Coleção", peca.colecao],
  ].filter(([, v]) => v && !/^sem pedra$/i.test(v));

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />

      <main className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-16">
        <Galeria imagens={peca.imagens} nome={peca.nome} videos={videosDaPeca(peca.slug)} clipes={peca.clipes} />

        <div className="lg:sticky lg:top-8 lg:self-start">
          <nav className="rotulo text-suave" aria-label="Você está em">
            <Link href="/">Início</Link> /{" "}
            {colecao ? <Link href={`/colecoes/${colecao.slug}`}>{colecao.nome}</Link> : peca.tipo}
          </nav>
          <h1 className="mt-6 text-4xl font-light tracking-tight lg:text-5xl">{peca.nome}</h1>
          {colecao && <p className="rotulo mt-3 text-destaque">Coleção {colecao.nome}</p>}

          <div className="mt-8">
            <Opcoes
              precos={precosDaPeca(peca)}
              condicao={CONDICAO_PAGAMENTO}
              outroMetal={tambemEmOuro(peca) ? "Ouro" : undefined}
              anel={peca.tipo === "Anel"}
              pedras={peca.pedras}
              nome={peca.nome}
            />
          </div>

          <div className="mt-10 grid gap-3">
            <button type="button" className="rotulo bg-destaque py-5 text-fundo transition-opacity hover:opacity-85">
              Adicionar à sacola
            </button>
            <button type="button" className="rotulo border border-linha py-5 transition-colors hover:border-texto">
              Tirar dúvidas pelo WhatsApp
            </button>
          </div>

          {peca.resumo && <p className="mt-10 font-light leading-relaxed text-suave">{peca.resumo}</p>}

          <dl className="mt-10 border-t border-linha">
            {detalhes.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-linha py-4 text-sm">
                <dt className="rotulo text-suave">{k}</dt>
                <dd className="text-right font-light">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>

      {colecao && relacionadas.length > 0 && (
        <section className="border-t border-linha">
          <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between">
              <div>
                <p className="rotulo text-suave">Da mesma coleção</p>
                <h2 className="mt-3 text-3xl font-light">{colecao.nome}</h2>
              </div>
              <Link href={`/colecoes/${colecao.slug}`} className="rotulo border-b border-linha pb-1">Ver coleção</Link>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {relacionadas.map((p) => (
                <CartaoPeca key={p.slug} peca={p} tamanhos="(min-width: 768px) 33vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaixaConfianca pagamento />
      <Rodape />
    </div>
  );
}
