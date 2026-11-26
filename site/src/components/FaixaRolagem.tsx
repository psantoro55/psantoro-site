"use client";

import { useEffect, useRef, useState } from "react";

/** Faixa que rola para o lado, com setas que mostram que há mais conteúdo.
 *  As setas somem no começo e no fim; no celular o dedo continua funcionando. */
export function FaixaRolagem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inicio, setInicio] = useState(true);
  const [fim, setFim] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const atualizar = () => {
      setInicio(el.scrollLeft < 8);
      setFim(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    };
    atualizar();
    el.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      el.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  function mover(direcao: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direcao * el.clientWidth * 0.8, behavior: suave ? "smooth" : "auto" });
  }

  const seta =
    "absolute top-[38%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-destaque/60 bg-black/75 text-texto transition-colors hover:border-destaque hover:bg-black/90 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-destaque";

  return (
    <div className="relative">
      <div ref={ref} className={className}>
        {children}
      </div>
      {!inicio && (
        <button type="button" aria-label="Ver anteriores" onClick={() => mover(-1)} className={`${seta} left-2 sm:left-4`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      )}
      {!fim && (
        <button type="button" aria-label="Ver mais" onClick={() => mover(1)} className={`${seta} right-2 sm:right-4`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
