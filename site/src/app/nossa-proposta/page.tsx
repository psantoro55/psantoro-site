import Image from "next/image";
import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, FaixaConfianca, Rodape } from "@/components/Blocos";
import { CartaoVideo, larguraVideo, SecaoVideos } from "@/components/SecaoVideos";
import { videosDaProposta, videosExperimente } from "@/data/videos";
import { INSTAGRAM } from "@/lib/contato";
import { colecoes, pecasDaColecao } from "@/lib/catalogo";

export const metadata = { title: "Nossa Proposta · PSantoro Joias" };

// Textos PROVISÓRIOS (Fase 1). A versão final é escrita na Fase 2 e aprovada pelo Paulo.
// Como nasce uma coleção: cinco etapas, com o exemplo real da CinétiKa ao lado de cada uma.
const ETAPAS = [
  { nome: "Tema", texto: "Uma ideia forte o bastante para gerar muitas peças.", exemplo: "O movimento e a energia que ele carrega." },
  { nome: "Universo", texto: "Formas, cores, materiais e atmosfera que pertencem ao tema.", exemplo: "Volumes e planos que mudam com a luz e com o gesto." },
  { nome: "Design e curadoria", texto: "Muitos desenhos; ficam só os que conversam entre si.", exemplo: "Partes que giram, deslizam e se articulam." },
  { nome: "Narrativa", texto: "Cada peça ganha nome, papel e história dentro da coleção.", exemplo: "O Anel Saturno, com seu aro em órbita." },
  { nome: "Apresentação", texto: "A coleção chega reunida, para ser vista e combinada.", exemplo: "Peças que se completam umas às outras." },
];

export default function NossaProposta() {
  const disponiveis = colecoes.filter((c) => !c.emBreve);

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />

      {/* Abertura: a ideia central, dita de uma vez */}
      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-28 lg:pt-28">
        <h1 className="max-w-4xl text-5xl font-light leading-[1.02] sm:text-6xl lg:text-8xl">
          Uma joia sozinha é um objeto. Numa coleção, ela é parte de uma história.
        </h1>
        <p className="mt-10 max-w-xl text-lg font-light leading-relaxed text-suave">
          Na PSantoro, nenhuma peça nasce solta. Cada coleção parte de um tema e constrói seu próprio universo de
          formas e significados. É isso que dá à joia identidade e faz quem a usa se reconhecer nela.
        </p>
      </section>

      {/* Como nasce uma coleção: processo em cinco etapas (sequência real), com o exemplo da CinétiKa */}
      <section className="border-t border-linha" aria-labelledby="como-nasce">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="como-nasce" className="text-4xl font-light lg:text-5xl">Como nasce uma coleção</h2>
            <p className="max-w-sm text-sm font-light text-suave">
              Ao lado de cada etapa, o exemplo da{" "}
              <Link href="/colecoes/cinetika" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                CinétiKa
              </Link>
              .
            </p>
          </div>

          <ol className="mt-14 grid gap-0 lg:grid-cols-5">
            {ETAPAS.map((e, i) => (
              <li key={e.nome} className="relative border-t border-linha py-8 lg:border-l lg:border-t-0 lg:px-6 lg:py-0 lg:first:border-l-0 lg:first:pl-0">
                {/* Marcador dourado sobre a linha: a "estação" de cada etapa */}
                <span aria-hidden className="absolute -top-[3px] left-0 h-[5px] w-10 bg-destaque lg:hidden" />
                <p className="serifa text-5xl font-light text-destaque">{i + 1}</p>
                <h3 className="mt-4 text-2xl font-light">{e.nome}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-suave">{e.texto}</p>
                <p className="serifa mt-6 text-lg italic leading-snug text-destaque-suave">{e.exemplo}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* O que isso significa para o cliente */}
      <section className="border-t border-linha">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-20 sm:px-8 md:grid-cols-2 md:gap-20 lg:px-12 lg:py-28">
          <p className="serifa text-3xl font-light leading-snug lg:text-4xl">
            Você não leva uma peça de vitrine. Leva uma joia que sabe de onde veio e com quais outras conversa.
          </p>
          <div className="space-y-5 font-light leading-relaxed text-suave">
            <p>
              Como as peças de uma coleção nascem juntas, elas se combinam: um anel chama o brinco, o brinco chama o
              pingente. Na página de cada joia mostramos com quais outras ela forma par.
            </p>
            <p>
              Cada peça é feita em ouro 18k ou prata 925, sob encomenda ou a pronta entrega, e chega com a história
              da coleção a que pertence.
            </p>
          </div>
        </div>
      </section>

      <SecaoVideos videos={videosDaProposta()} rotulo="Em vídeo" titulo="A proposta em movimento" />

      {/* Joia de autor: texto do Paulo ("Proposta e Apresentação"), revisado */}
      <section className="border-t border-linha" aria-labelledby="joia-de-autor">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-20 sm:px-8 md:grid-cols-[2fr_3fr] md:gap-20 lg:px-12 lg:py-28">
          <h2 id="joia-de-autor" className="text-4xl font-light leading-tight lg:text-5xl">
            Joia de autor
          </h2>
          <div className="space-y-5 text-lg font-light leading-relaxed text-suave">
            <p>
              Poucos presentes marcam tanto quanto uma joia. Quanto mais especial a peça, mais inesquecível o momento: a
              data, o gesto, quem deu e quem recebeu.
            </p>
            <p>
              Essa emoção cresce quando a joia também é arte. Uma peça com qualidade escultórica e design próprio não é
              apenas usada: é apreciada, comentada, lembrada.
            </p>
            <p>
              E toda obra de arte tem um autor. Ao escolher uma joia autoral, você se aproxima de quem a criou e da ideia
              que a fez nascer. A relação ganha nome, identidade e personalidade.
            </p>
            <p className="text-texto">
              Essa é a proposta da PSantoro Joias: uma alternativa às joias impessoais, de produção industrial e criador
              desconhecido.
            </p>
            <p>
              Muitas vezes, a inspiração vem de outra obra do próprio autor: uma pintura, uma música, uma animação, um
              vídeo. A joia se torna a forma física da história contada e ganha vida própria. É uma peça maior do que o
              seu tamanho, com significado e história.
            </p>
          </div>
        </div>

        {/* "Experimente.": o vídeo fecha o texto */}
        {videosExperimente().length > 0 && (
          <div className="mx-auto flex max-w-[1200px] flex-col items-center px-4 pb-20 sm:px-8 lg:px-12 lg:pb-28">
            <p className="serifa mb-8 text-3xl font-light italic text-destaque-suave lg:text-4xl">Experimente.</p>
            {videosExperimente().map((v) => (
              <CartaoVideo key={v.id} video={v} largura={larguraVideo(v, true)} />
            ))}
          </div>
        )}
      </section>

      {/* Conheça seu novo Joalheiro: foto e trajetória (texto do Paulo, revisado) */}
      <section className="border-t border-linha" aria-labelledby="joalheiro">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-4 py-20 sm:px-8 md:grid-cols-[auto_1fr] md:gap-20 lg:px-12 lg:py-28">
          <div className="relative mx-auto aspect-[490/649] w-[min(70vw,320px)] overflow-hidden bg-superficie">
            <Image src="/prototipo/paulo-santoro.jpg" alt="Paulo Santoro" fill sizes="320px" className="object-cover" />
          </div>
          <div>
            <h2 id="joalheiro" className="text-4xl font-light leading-tight lg:text-5xl">
              Conheça seu novo joalheiro
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 font-light leading-relaxed text-suave">
              <p>
                Engenheiro de formação, Paulo Santoro se interessa por arte desde a infância e sempre a praticou ao lado
                da carreira em finanças e varejo: pintura, aquarela, desenho e escultura. Em 1985, começou na joalheria
                artística. Depois vieram o vídeo, a música e a composição, estudados por conta própria, e, mais
                recentemente, a literatura, em e-books multimídia.
              </p>
              <p>
                Nos anos 90, manteve por alguns anos sua própria ourivesaria em São Paulo, até a vida levá-lo para a
                consultoria. Na pandemia, novas oportunidades e as tecnologias digitais de criação e produção o trouxeram
                de volta às joias, que nunca deixou de acompanhar.
              </p>
              <p>
                Hoje se dedica à joalheria e à Mentoria para Joalherias, um programa nascido da própria experiência, que
                ensina a criar e a potencializar coleções temáticas de joias.
              </p>
              <p>
                As joias estão neste site e no Instagram{" "}
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                  @psantorojoias
                </a>
                ; a mentoria, em{" "}
                <a href="https://www.instagram.com/paulosantorojoias" target="_blank" rel="noopener noreferrer" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                  @paulosantorojoias
                </a>
                . As músicas estão no{" "}
                <a href="https://open.spotify.com/artist/5IUlWCPrcuGexrg3yi6KJQ" target="_blank" rel="noopener noreferrer" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                  Spotify
                </a>
                , e também nas trilhas dos vídeos deste site, todas de sua autoria. A arte e
                a literatura estão reunidas no{" "}
                <a href="https://www.behance.net/pauloalmeida57" target="_blank" rel="noopener noreferrer" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                  Behance
                </a>
                .
              </p>
            </div>
            <Image src="/marca/logo-horizontal-branco.png" alt="PSantoro" width={721} height={197} className="mt-10 h-9 w-auto opacity-90" />
          </div>
        </div>
      </section>

      {/* Índice das coleções: tipografia grande, cada uma leva à sua página */}
      <section className="border-t border-linha" aria-labelledby="colecoes-indice">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
          <h2 id="colecoes-indice" className="text-4xl font-light lg:text-5xl">As coleções</h2>
          <ul className="mt-12 border-t border-linha">
            {disponiveis.map((c) => (
              <li key={c.slug} className="border-b border-linha">
                <Link href={`/colecoes/${c.slug}`} className="group grid items-baseline gap-2 py-8 md:grid-cols-[6rem_1fr_auto] md:gap-8">
                  <span className="serifa text-2xl font-light text-destaque">{c.numero}</span>
                  <span>
                    <span className="block text-4xl font-light transition-colors group-hover:text-destaque-suave lg:text-6xl">{c.nome}</span>
                    <span className="mt-2 block font-light text-suave">{c.chamada}</span>
                  </span>
                  <span className="text-sm font-light text-suave">{pecasDaColecao(c.nome).length} peças</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-linha">
              <Link href="/nova-colecao" className="group grid items-baseline gap-2 py-8 md:grid-cols-[6rem_1fr_auto] md:gap-8">
                <span className="serifa text-2xl font-light text-destaque">04</span>
                <span>
                  <span className="block text-4xl font-light text-suave transition-colors group-hover:text-destaque-suave lg:text-6xl">Astorya</span>
                  <span className="mt-2 block font-light text-suave">A próxima coleção, em breve</span>
                </span>
                <span className="text-sm font-light text-suave">Em breve</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FaixaConfianca />
      <Rodape />
    </div>
  );
}
