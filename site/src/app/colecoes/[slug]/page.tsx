import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, CartaoPeca, FaixaConfianca, Rodape } from "@/components/Blocos";
import { SecaoVideos } from "@/components/SecaoVideos";
import { SeletorColecoes } from "@/components/SeletorColecoes";
import { titulo } from "@/lib/menu";
import { videosDaColecao } from "@/data/videos";
import { colecaoPorSlug, colecoes, DESENHOS_ASTORYA, hrefColecao, pecasDaColecao, type Peca } from "@/lib/catalogo";

// Protótipo: ver comentário em joias/[slug]/page.tsx
export const instant = false;

export async function generateStaticParams() {
  return colecoes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const colecao = colecaoPorSlug((await params).slug);
  return { title: titulo(colecao ? `Coleção ${colecao.nome}` : "Coleções Temáticas") };
}

/** Agrupa em pares: uma peça grande e outra menor, deslocada — composição editorial. */
function pares(lista: Peca[]) {
  const grupos: Peca[][] = [];
  for (let i = 0; i < lista.length; i += 2) grupos.push(lista.slice(i, i + 2));
  return grupos;
}

export default async function PaginaColecao({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const colecao = colecaoPorSlug(slug);
  if (!colecao) notFound();

  const lista = colecao.emBreve ? [] : pecasDaColecao(colecao.nome);
  const tipos = [...new Set(lista.map((p) => p.tipo))];
  const grupos = pares(lista);
  const videos = videosDaColecao(colecao.slug);
  // Os vídeos entram no meio das peças, para quem não rola até o fim também assistir.
  const meio = Math.ceil(grupos.length / 2);
  const faixaVideos = (
    <div className="-mx-4 my-10 border-b border-linha sm:-mx-8 lg:-mx-12">
      <SecaoVideos videos={videos} titulo={`${colecao.nome} em movimento`} />
    </div>
  );

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <SeletorColecoes atual={colecao.slug} />

      {/* Abertura da coleção */}
      <section className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 pb-16 pt-16 sm:px-8 md:grid-cols-[auto_1fr] md:gap-20 lg:px-12 lg:pt-24">
        <p className="serifa text-7xl font-light leading-none text-destaque lg:text-9xl">{colecao.numero}</p>
        <div>
          <p className="rotulo text-suave">Coleção temática</p>
          <h1 className="mt-4 text-5xl font-light lg:text-7xl">{colecao.nome}</h1>
          <p className="rotulo mt-5 text-suave">{colecao.chamada}</p>
          <p className="mt-8 max-w-2xl text-xl font-light leading-relaxed">{colecao.texto}</p>
          {!colecao.emBreve && (
            <p className="rotulo mt-10 text-suave">
              {lista.length} peças · {tipos.join(" · ")}
            </p>
          )}
        </div>
      </section>

      {colecao.emBreve ? (
        <section className="mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-8 lg:px-12">
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,420px)_1fr] md:gap-16">
            {DESENHOS_ASTORYA[0]?.arquivo && (
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <Image src={DESENHOS_ASTORYA[0].arquivo} alt={`Desenho do ${DESENHOS_ASTORYA[0].titulo}`} fill sizes="420px" className="object-contain p-4" />
                </div>
                <figcaption className="mt-3 text-sm font-light text-suave">{DESENHOS_ASTORYA[0].titulo} · desenho</figcaption>
              </figure>
            )}
            <div>
              <p className="serifa text-3xl font-light leading-snug">Antes do metal, o papel.</p>
              <p className="mt-4 max-w-md font-light leading-relaxed text-suave">
                A coleção ainda está nos desenhos. Veja os estudos e as primeiras peças na página de lançamento.
              </p>
              <Link href="/em-breve" className="mt-8 inline-block text-sm font-light underline decoration-linha underline-offset-4 hover:decoration-destaque">
                Ver em EmBreve…
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto w-full max-w-[1440px] px-4 pb-24 sm:px-8 lg:px-12">
          {grupos.map((grupo, i) => (
            <div key={i}>
              {i === meio && videos.length > 0 && faixaVideos}
              <div className={`grid gap-10 py-10 md:grid-cols-12 md:gap-12 md:py-14`}>
                {grupo[0] && (
                  <div className={i % 2 ? "md:col-span-5 md:col-start-8 md:row-start-1" : "md:col-span-7"}>
                    <CartaoPeca peca={grupo[0]} tamanhos="(min-width: 768px) 58vw, 100vw" />
                  </div>
                )}
                {grupo[1] && (
                  <div className={i % 2 ? "md:col-span-6 md:col-start-1 md:row-start-1 md:pt-40" : "md:col-span-4 md:col-start-9 md:pt-40"}>
                    <CartaoPeca peca={grupo[1]} proporcao="aspect-square" tamanhos="(min-width: 768px) 34vw, 100vw" />
                  </div>
                )}
              </div>

              {/* Bloco editorial a cada dois pares: a história da peça em destaque */}
              {i % 2 === 1 && grupo[0]?.resumo && (
                <blockquote className="my-10 border-y border-linha py-16 md:px-24">
                  <p className="text-3xl font-light italic leading-snug md:text-4xl">“{grupo[0].resumo.split(/(?<=[.!?])\s/)[0]}”</p>
                  <footer className="rotulo mt-6 text-suave">
                    <Link href={`/joias/${grupo[0].slug}`}>{grupo[0].nome}</Link>
                  </footer>
                </blockquote>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Sem peças à venda (coleção em breve), os vídeos ficam aqui */}
      {grupos.length < 2 && <SecaoVideos videos={videos} titulo={`${colecao.nome} em movimento`} />}

      {/* Outras coleções */}
      <section className="border-t border-linha">
        <div className="mx-auto grid max-w-[1440px] gap-px px-4 py-16 sm:px-8 md:grid-cols-3 lg:px-12">
          {colecoes
            .filter((c) => c.slug !== colecao.slug)
            .map((c) => (
              <Link key={c.slug} href={hrefColecao(c)} className="group py-6 md:pr-8">
                <p className="rotulo text-destaque">{c.numero}</p>
                <p className="mt-2 text-2xl font-light transition-opacity group-hover:opacity-70">{c.nome}</p>
                <p className="mt-1 text-sm font-light text-suave">{c.chamada}</p>
              </Link>
            ))}
        </div>
      </section>

      <FaixaConfianca />
      <Rodape />
    </div>
  );
}
