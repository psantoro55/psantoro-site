import Image from "next/image";
import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, CartaoPeca, FaixaConfianca, Rodape } from "@/components/Blocos";
import { FaixaRolagem } from "@/components/FaixaRolagem";
import { Depoimentos } from "@/components/Depoimentos";
import { CartaoVideo } from "@/components/SecaoVideos";
import { videosDaHome } from "@/data/videos";
import { colecoes, pecaPorSlug, pecasDaColecao, type Peca } from "@/lib/catalogo";

// Peças escolhidas para o protótipo: as que já têm foto nova em fundo escuro.
const DESTAQUES = ["anel-saturno", "anel-contraste-ouro18kt", "anel-lascivo"];
const CAPA_COLECAO: Record<string, string> = {
  cinetika: "anel-saturno",
  solar: "anel-lascivo",
  "linea-leve": "",
};

function capa(slugColecao: string, nome: string): Peca | undefined {
  const escolhida = CAPA_COLECAO[slugColecao];
  return (escolhida && pecaPorSlug(escolhida)) || pecasDaColecao(nome)[0];
}

export default function Home() {
  const destaques = DESTAQUES.map(pecaPorSlug).filter(Boolean) as Peca[];
  const marciano = pecaPorSlug("brinco-marciano");

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />

      {/* 1. Abertura com o vídeo institucional */}
      {/* O vídeo (9:16) tem faixas pretas em cima e embaixo; a imagem útil é ~4:5.
          O quadro 4:5 com object-cover corta as faixas. No celular o quadro é menor,
          para o vídeo e o texto caberem juntos na tela. */}
      <Cabecalho />
      <section className="mx-auto grid w-full max-w-[1200px] items-center gap-6 px-4 pb-10 pt-4 sm:px-8 md:grid-cols-[1fr_auto] md:gap-16 md:py-14 lg:px-12">
        <div className="relative mx-auto aspect-[4/5] w-[min(72vw,280px)] overflow-hidden bg-superficie md:order-2 md:h-[min(58svh,460px)] md:w-auto">
          <video
            className="h-full w-full object-cover"
            src="/prototipo/institucional.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </div>
        <div className="md:order-1">
          <p className="rotulo text-destaque">Joalheria autoral · Coleções temáticas</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-light leading-[1.05] text-texto sm:text-6xl md:mt-5 lg:text-7xl">
            Cada joia nasce de uma história.
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#colecoes" className="rotulo bg-destaque px-6 py-4 text-fundo transition-opacity hover:opacity-85">
              Conhecer as coleções
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Manifesto: o conceito de coleções temáticas */}
      <section className="mx-auto grid max-w-[1440px] gap-10 px-4 py-24 sm:px-8 md:grid-cols-[1fr_2fr] lg:px-12 lg:py-32">
        <p className="rotulo text-suave">Nossa proposta</p>
        <div>
          <p className="serifa text-3xl font-light leading-snug sm:text-4xl lg:text-5xl">
            Peças soltas viram só um produto. Reunidas em torno de um tema, ganham{" "}
            <span className="italic text-destaque-suave">significado, identidade e pertencimento</span>.
          </p>
          <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-suave">
            Cada coleção Paulo Santoro parte de um tema e constrói o seu próprio universo de formas, cores e
            narrativas. Assim, cada joia tem uma história para contar.
          </p>
          {/* Voz do autor: assinatura "Paulo Santoro" */}
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Image src="/marca/logo-horizontal-branco.png" alt="Paulo Santoro" width={721} height={197} className="h-9 w-auto opacity-90" />
            <Link href="/nossa-proposta" className="rotulo border-b border-linha pb-1">Ler mais</Link>
          </div>
        </div>
      </section>

      {/* 3. Coleções temáticas: blocos grandes alternados */}
      <section id="colecoes" className="border-t border-linha">
        <div className="mx-auto max-w-[1440px] px-4 pt-20 sm:px-8 lg:px-12">
          <p className="rotulo text-suave">Coleções temáticas</p>
        </div>
        {colecoes.filter((c) => !c.emBreve).map((c, i) => {
          const p = capa(c.slug, c.nome);
          const n = pecasDaColecao(c.nome).length;
          return (
            <article
              key={c.slug}
              className="mx-auto grid max-w-[1100px] items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-2 md:gap-16 lg:px-12 lg:py-14"
            >
              <Link
                href={`/colecoes/${c.slug}`}
                className={`group relative block aspect-[4/5] w-full max-w-[340px] justify-self-center overflow-hidden bg-superficie ${i % 2 ? "md:order-2 md:justify-self-start" : "md:justify-self-end"}`}
              >
                {p && (
                  <Image src={p.imagens[0]} alt={`Coleção ${c.nome}`} fill sizes="(min-width: 768px) 340px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                )}
              </Link>
              <div className={i % 2 ? "md:order-1 md:pl-12" : "md:pr-12"}>
                <p className="serifa text-6xl font-light text-destaque lg:text-8xl">{c.numero}</p>
                <h2 className="mt-6 text-4xl font-light tracking-tight lg:text-5xl">{c.nome}</h2>
                <p className="rotulo mt-4 text-suave">{c.chamada}</p>
                <p className="mt-6 max-w-md font-light leading-relaxed text-suave">{c.texto}</p>
                <Link href={`/colecoes/${c.slug}`} className="rotulo mt-8 inline-block border-b border-linha pb-1">
                  Ver as {n} peças
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {/* 4. Joias em movimento: vídeos curtos verticais */}
      <section className="border-t border-linha py-20">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between px-4 sm:px-8 lg:px-12">
          <div>
            <p className="rotulo text-suave">Joias em movimento</p>
            <h2 className="mt-3 text-3xl font-light">Nas mãos, no dia a dia</h2>
          </div>
          <Link href="#" className="rotulo hidden border-b border-linha pb-1 sm:inline-block">Todos os vídeos</Link>
        </div>
        <FaixaRolagem className="sem-barra mt-10 flex snap-x scroll-px-4 sm:scroll-px-8 lg:scroll-px-12 items-start gap-4 overflow-x-auto px-4 sm:px-8 lg:px-12">
          {videosDaHome().map((v) => (
            <CartaoVideo
              key={v.id ?? v.arquivo}
              video={v}
              largura={v.vertical ? "w-[56vw] max-w-[230px]" : v.arquivo ? "w-[70vw] max-w-[300px]" : "w-[85vw] max-w-[540px]"}
            />
          ))}
        </FaixaRolagem>
      </section>

      {/* 5. Peças em destaque: composição assimétrica, sem grade densa */}
      <section className="border-t border-linha">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12">
          <p className="rotulo text-suave">Em destaque</p>
          <div className="mx-auto mt-10 grid max-w-[760px] gap-10 md:grid-cols-[1.1fr_1fr] md:gap-12">
            {destaques[0] && <CartaoPeca peca={destaques[0]} tamanhos="(min-width: 768px) 390px, 100vw" />}
            <div className="grid gap-10 md:pt-24">
              {destaques.slice(1).map((p) => (
                <CartaoPeca key={p.slug} peca={p} proporcao="aspect-[4/3]" tamanhos="(min-width: 768px) 340px, 100vw" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos de clientes */}
      <Depoimentos />

      {/* 6. Astorya: nova coleção em breve */}
      <section className="relative overflow-hidden border-t border-linha">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-24 sm:px-8 md:grid-cols-2 lg:px-12">
          <div>
            <p className="rotulo text-destaque">Nova coleção · em breve</p>
            <h2 className="mt-5 text-5xl font-light lg:text-7xl">Astorya</h2>
            <p className="mt-6 max-w-md font-light leading-relaxed text-suave">
              {colecoes.find((c) => c.slug === "astorya")?.texto}
            </p>
            <Link href="/nova-colecao" className="rotulo mt-8 inline-block border-b border-linha pb-1">Acompanhar o lançamento</Link>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-linha text-center">
            <p className="rotulo max-w-[16rem] leading-loose text-suave">Espaço para os desenhos da coleção</p>
          </div>
        </div>
      </section>

      <FaixaConfianca />
      <Rodape />
    </div>
  );
}
