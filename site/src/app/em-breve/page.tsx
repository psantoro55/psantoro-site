import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, CartaoPeca, Rodape } from "@/components/Blocos";
import { FaixaRolagem } from "@/components/FaixaRolagem";
import { VideoYoutube } from "@/components/VideoYoutube";
import { videosDaColecao } from "@/data/videos";
import Image from "next/image";
import { Fragment } from "react";
import { colecaoPorSlug, DESENHOS_ASTORYA, PECAS_PRONTAS_ASTORYA, pecasDaColecao } from "@/lib/catalogo";
import { INSTAGRAM, linkWhatsApp } from "@/lib/contato";
import { titulo } from "@/lib/menu";
import { SeletorColecoes } from "@/components/SeletorColecoes";

export const metadata = { title: titulo("Em breve: Astorya") };

// EmBreve…: tudo o que está chegando (antigos "Novos lançamentos" e "Nova Coleção").
// Hoje: a coleção Astorya. Textos PROVISÓRIOS (Fase 1).
export default function EmBreve() {
  const astorya = colecaoPorSlug("astorya")!;
  const primeiras = pecasDaColecao(astorya.nome);
  const [videoDesenho] = videosDaColecao("astorya");
  const aviso = linkWhatsApp("Olá! Quero ser avisado(a) do lançamento da coleção Astorya.");

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <SeletorColecoes atual="astorya" />

      {/* Abertura: o nome da coleção é o elemento principal da página */}
      <section className="relative overflow-hidden border-b border-linha">
        {/* Campo de estrelas discreto, só com CSS */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 12% 22%, #e2ca8d 50%, transparent 51%), radial-gradient(1px 1px at 68% 14%, #ebe7e0 50%, transparent 51%), radial-gradient(1.5px 1.5px at 84% 58%, #e2ca8d 50%, transparent 51%), radial-gradient(1px 1px at 32% 76%, #ebe7e0 50%, transparent 51%), radial-gradient(1px 1px at 52% 40%, #a39b8c 50%, transparent 51%), radial-gradient(1px 1px at 92% 86%, #ebe7e0 50%, transparent 51%), radial-gradient(1px 1px at 6% 64%, #a39b8c 50%, transparent 51%), radial-gradient(1.5px 1.5px at 44% 8%, #ebe7e0 50%, transparent 51%)",
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-4 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-32">
          <p className="text-lg font-light text-destaque-suave">
            <span aria-label="Em breve">EmBreve…</span>
            <span className="text-suave"> · a próxima coleção de Paulo Santoro</span>
          </p>
          <h1 className="mt-4 text-[clamp(4.5rem,19vw,17rem)] font-light leading-[0.85] tracking-[-0.02em]">Astorya</h1>
          <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-xl font-light leading-relaxed text-suave">
              Uma viagem pelo Universo: cargueiros estelares, nebulosas e black holes transformados em joia.
            </p>
            <div className="flex flex-wrap gap-4">
              {aviso ? (
                <a href={aviso} target="_blank" rel="noopener" className="rotulo bg-destaque px-6 py-4 text-fundo transition-opacity hover:opacity-85">
                  Quero ser avisado
                </a>
              ) : (
                <span className="rotulo cursor-not-allowed bg-destaque/40 px-6 py-4 text-fundo" title="Número do WhatsApp a configurar">
                  Quero ser avisado
                </span>
              )}
              <a href={INSTAGRAM} target="_blank" rel="noopener" className="rotulo border border-linha px-6 py-4 transition-colors hover:border-texto">
                Seguir no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Desenhos da coleção: o papel aparece como é, sobre fundo branco */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12">
        <h2 className="text-4xl font-light lg:text-5xl">Dos desenhos</h2>
        <p className="mt-4 max-w-xl font-light leading-relaxed text-suave">
          Antes do metal, o papel. Uma prévia dos estudos que dão forma à coleção.
        </p>
      </section>
      {/* Todos os desenhos numa fileira. Desenho 3:4 com 300 px de largura e vídeo 9:16 com
          225 px têm a mesma altura (400 px). O Short do Zodí-Aros vem logo depois do desenho dele. */}
      <FaixaRolagem className="sem-barra -mt-10 flex snap-x scroll-px-4 items-start gap-4 overflow-x-auto px-4 pb-20 sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12">
        {DESENHOS_ASTORYA.map((d, i) => (
          <Fragment key={d.arquivo}>
            <figure className="w-[min(70vw,300px)] shrink-0 snap-start">
              <div className="relative aspect-[3/4] overflow-hidden bg-white">
                <Image src={d.arquivo} alt={`Desenho do ${d.titulo}`} fill sizes="300px" className="object-contain p-4" />
              </div>
              <figcaption className="mt-3 text-sm font-light text-suave">{d.titulo} · desenho</figcaption>
            </figure>
            {i === 0 && videoDesenho?.id && (
              <VideoYoutube
                id={videoDesenho.id}
                titulo={videoDesenho.titulo}
                vertical
                legenda={videoDesenho.titulo}
                className="w-[min(52.5vw,225px)] shrink-0 snap-start"
              />
            )}
          </Fragment>
        ))}
      </FaixaRolagem>

      {/* Primeiras peças já existentes */}
      {primeiras.length + PECAS_PRONTAS_ASTORYA.length > 0 && (
        <section className="border-t border-linha py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <h2 className="text-4xl font-light lg:text-5xl">As primeiras peças</h2>
            <p className="mt-4 max-w-xl font-light leading-relaxed text-suave">
              Peças que abriram o caminho para o universo Astorya.
            </p>
          </div>
          <FaixaRolagem className="sem-barra mt-10 flex snap-x scroll-px-4 sm:scroll-px-8 lg:scroll-px-12 gap-6 overflow-x-auto px-4 sm:px-8 lg:px-12">
            {primeiras.map((p) => (
              <div key={p.slug} className="w-[70vw] max-w-[320px] shrink-0 snap-start">
                <CartaoPeca peca={p} tamanhos="320px" />
              </div>
            ))}
            {/* Peças já feitas que ainda não estão à venda: sem preço e sem link */}
            {PECAS_PRONTAS_ASTORYA.map((p) => (
              <figure key={p.slug} className="w-[70vw] max-w-[320px] shrink-0 snap-start">
                <div className="relative aspect-[4/5] overflow-hidden bg-superficie">
                  <Image src={p.imagens[0]} alt={p.nome} fill sizes="320px" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <p className="rotulo text-suave">Astorya</p>
                  <p className="mt-1 text-lg font-light">{p.nome}</p>
                  <p className="mt-1 text-sm font-light text-destaque-suave">No lançamento</p>
                </figcaption>
              </figure>
            ))}
          </FaixaRolagem>
        </section>
      )}

      <section className="border-t border-linha">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline justify-between gap-6 px-4 py-14 sm:px-8 lg:px-12">
          <p className="serifa text-2xl font-light">Enquanto Astorya não chega, conheça as coleções atuais.</p>
          <Link href="/colecoes" className="text-sm font-light underline decoration-linha underline-offset-4 hover:decoration-destaque">
            Ver as ColeçõesTemáticas
          </Link>
        </div>
      </section>

      <Rodape />
    </div>
  );
}
