import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { titulo } from "@/lib/menu";
import { AvisoPrototipo, FaixaConfianca, Rodape } from "@/components/Blocos";
import { Catalogo } from "@/components/Catalogo";
import { CartaoVideo, larguraVideo } from "@/components/SecaoVideos";
import { videosDasJoias } from "@/data/videos";
import { colecoes, pecas } from "@/lib/catalogo";

export const metadata = { title: titulo("Vitrine Virtual") };

export default function Joias() {
  // Astorya ainda não está à venda: fica na página Nova Coleção.
  const aVenda = pecas.filter((p) => p.colecao !== "Astorya");
  const nomes = colecoes.filter((c) => !c.emBreve).map((c) => c.nome);

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[1320px] px-4 pb-24 pt-14 sm:px-8 lg:px-12 lg:pt-20">
        <h1 className="text-5xl font-light lg:text-7xl" aria-label="Vitrine Virtual">VitrineVirtual</h1>
        <p className="mt-5 max-w-xl font-light leading-relaxed text-suave">
          Monte sua vitrine do jeito que quiser: combine tipo de peça, metal, coleção e faixa de preço. Para conhecer a
          história de cada peça, visite as{" "}
          <Link href="/colecoes" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
            ColeçõesTemáticas
          </Link>
          .
        </p>
        <div className="mt-12">
          <Catalogo
            pecas={aVenda}
            colecoes={nomes}
            entreFiltrosEFotos={
              videosDasJoias().length > 0 && (
                <div className="flex flex-wrap justify-center gap-6 border-b border-linha py-10">
                  {videosDasJoias().map((v) => (
                    <CartaoVideo key={v.id ?? v.arquivo} video={v} largura={larguraVideo(v, true)} />
                  ))}
                </div>
              )
            }
          />
        </div>
      </main>
      <FaixaConfianca />
      <Rodape />
    </div>
  );
}
