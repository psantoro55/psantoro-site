import type { Video } from "@/data/videos";
import { FaixaRolagem } from "./FaixaRolagem";
import { VideoLocal } from "./VideoLocal";
import { VideoYoutube } from "./VideoYoutube";

/** Um vídeo, do YouTube ou arquivo próprio, no tamanho certo para uma faixa. */
export function CartaoVideo({ video: v, largura }: { video: Video; largura: string }) {
  if (v.arquivo) {
    return <VideoLocal arquivo={v.arquivo} titulo={v.titulo} legenda={v.titulo} verPeca={v.verPeca} className={`shrink-0 snap-start ${largura}`} />;
  }
  return <VideoYoutube id={v.id!} titulo={v.titulo} vertical={v.vertical} legenda={v.titulo} className={`shrink-0 snap-start ${largura}`} />;
}

/** Larguras padrão: vertical estreito, clipe próprio quadrado, horizontal largo. */
export function larguraVideo(v: Video, unico = false) {
  if (v.vertical) return "w-[60vw] max-w-[280px]";
  if (v.arquivo) return unico ? "w-[80vw] max-w-[420px]" : "w-[70vw] max-w-[360px]";
  return unico ? "w-full max-w-[860px]" : "w-[85vw] max-w-[560px]";
}

/** Faixa de vídeos (peça, coleção ou Nossa Proposta). Some quando não há vídeos. */
export function SecaoVideos({ videos, rotulo = "Em movimento", titulo }: { videos: Video[]; rotulo?: string; titulo?: string }) {
  if (videos.length === 0) return null;
  const um = videos.length === 1;
  return (
    <section className="border-t border-linha py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <p className="rotulo text-suave">{rotulo}</p>
        {titulo && <h2 className="mt-3 text-3xl font-light lg:text-4xl">{titulo}</h2>}
      </div>
      <FaixaRolagem className={`sem-barra mt-10 flex snap-x scroll-px-4 sm:scroll-px-8 lg:scroll-px-12 items-start gap-6 overflow-x-auto px-4 sm:px-8 lg:px-12 ${um ? "justify-center" : ""}`}>
        {videos.map((v) => (
          <CartaoVideo key={v.id ?? v.arquivo} video={v} largura={larguraVideo(v, um)} />
        ))}
      </FaixaRolagem>
    </section>
  );
}
