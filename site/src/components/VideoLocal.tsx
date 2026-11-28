"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** Clipe curto do próprio site: sem som, em repetição, e só baixa e toca quando aparece
 *  na tela (pausa ao sair). O quadro quadrado corta as faixas pretas dos vídeos de celular.
 *  Com "reduzir movimento" ligado no aparelho, não toca sozinho: mostra os controles. */
export function VideoLocal({
  arquivo,
  titulo,
  legenda,
  verPeca,
  className = "",
  quadro = "aspect-square",
  inteiro = false,
}: {
  arquivo: string;
  titulo: string;
  legenda?: string;
  verPeca?: string;
  className?: string;
  quadro?: string; // proporção do quadro (na galeria da peça: a mesma das fotos)
  inteiro?: boolean; // mostra o vídeo inteiro, com faixas nas sobras, em vez de cortar as bordas
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <figure className={className}>
      <div className={`relative ${quadro} w-full overflow-hidden bg-superficie`}>
        <video
          ref={ref}
          className={`h-full w-full ${inteiro ? "object-contain" : "object-cover"}`}
          src={arquivo}
          poster={arquivo.replace(/\.mp4$/, ".jpg")} // quadro gravado ao lado do clipe
          muted
          loop
          playsInline
          preload="none"
          aria-label={titulo}
        />
      </div>
      {(legenda || verPeca) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm font-light text-suave">
          {legenda && <span>{legenda}</span>}
          {verPeca && (
            <Link href={`/joias/${verPeca}`} className="shrink-0 text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
              Ver a peça
            </Link>
          )}
        </figcaption>
      )}
    </figure>
  );
}
