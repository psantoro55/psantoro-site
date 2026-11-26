"use client";

/* eslint-disable @next/next/no-img-element -- prints pequenos e já otimizados; tamanho natural varia */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Miniatura da conversa original; ao clicar, abre o print grande por cima da página.
 *  `src` é a miniatura; a versão grande tem o mesmo nome terminado em "-g". */
export function PrintOriginal({ src, rotulo = "Ver a conversa original" }: { src: string; rotulo?: string }) {
  const [aberto, setAberto] = useState(false);
  const grande = src.replace(/\.jpg$/, "-g.jpg");

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", fechar);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", fechar);
    };
  }, [aberto]);

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto(true)}
        aria-label={rotulo}
        title={rotulo}
        className="group shrink-0 border border-linha bg-superficie transition-colors hover:border-destaque focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-destaque"
      >
        <img src={src} alt="" loading="lazy" className="block h-24 w-auto max-w-[140px] object-cover opacity-90 transition-opacity group-hover:opacity-100" />
      </button>

      {aberto &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Conversa original"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setAberto(false)}
          >
            <img
              src={grande}
              alt="Print da conversa original com o cliente"
              className="max-h-[90svh] max-w-[min(92vw,720px)] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar"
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
    </>
  );
}
