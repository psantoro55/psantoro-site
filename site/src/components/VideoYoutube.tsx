"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const urlPlayer = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

/** Vídeo do YouTube "leve": mostra só a capa; o player (youtube-nocookie) carrega
 *  ao clicar. Página mais rápida e sem cookies do YouTube antes do play.
 *  `vertical` (Shorts): abre grande, por cima da página. Num quadro estreito o YouTube
 *  manda uma resolução baixa que algumas placas de vídeo desenham com listras. */
export function VideoYoutube({
  id,
  titulo,
  vertical = false,
  legenda,
  className = "",
  quadro,
  janela = false,
}: {
  id: string;
  titulo: string;
  vertical?: boolean;
  legenda?: string;
  className?: string;
  quadro?: string; // proporção do quadro da capa; padrão: 9:16 (Shorts) ou 16:9
  janela?: boolean; // abre grande, por cima da página, mesmo sendo horizontal
}) {
  const grande = vertical || janela;
  const [tocando, setTocando] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  // Com Cache Components, a página anterior fica escondida (não é desmontada) ao navegar.
  // Ao sair dela, o efeito é limpo: paramos o player e voltamos à capa.
  useEffect(() => {
    if (!tocando) return;
    const iframe = player.current;
    return () => {
      if (iframe) iframe.src = "about:blank";
      setTocando(false);
    };
  }, [tocando]);

  // Janela dos Shorts: fecha com Esc e trava a rolagem da página enquanto aberta.
  useEffect(() => {
    if (!tocando || !grande) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setTocando(false);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", fechar);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", fechar);
    };
  }, [tocando, grande]);

  const proporcao = quadro ?? (vertical ? "aspect-[9/16]" : "aspect-video");
  const capa = (
    <button
      type="button"
      onClick={() => setTocando(true)}
      className="group absolute inset-0 block h-full w-full"
      aria-label={`Assistir: ${titulo}`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes={vertical ? "260px" : "(min-width: 1024px) 60vw, 100vw"}
        className="object-cover opacity-90 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/40 transition-colors group-hover:border-destaque group-hover:bg-black/50">
        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );

  return (
    <figure className={className}>
      <div className={`relative ${proporcao} w-full overflow-hidden bg-superficie`}>
        {tocando && !grande ? (
          <iframe
            ref={player}
            className="absolute inset-0 h-full w-full"
            src={urlPlayer(id)}
            title={titulo}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          capa
        )}
      </div>
      {legenda && <figcaption className="mt-3 text-sm font-light text-suave">{legenda}</figcaption>}

      {tocando &&
        grande &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={titulo}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setTocando(false)}
          >
            <div
              className={
                vertical
                  ? "relative aspect-[9/16] h-[min(90svh,calc((100vw-2rem)*16/9))]"
                  : "relative aspect-video w-[min(calc(100vw-2rem),calc(90svh*16/9))]"
              }
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                ref={player}
                className="absolute inset-0 h-full w-full"
                src={urlPlayer(id)}
                title={titulo}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
            <button
              type="button"
              onClick={() => setTocando(false)}
              aria-label="Fechar vídeo"
              autoFocus
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black text-white hover:border-[#dfb03a] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#dfb03a]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>,
          document.body,
        )}
    </figure>
  );
}
