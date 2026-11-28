"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buscar, type ItemBusca } from "@/lib/busca";

const SUGESTOES = ["Treliça", "Saturno", "ônix", "ouro", "brinco", "Línea Leve"];

/** Lupa do cabeçalho. Abre por cima da página; os resultados aparecem enquanto se digita.
 *  O índice (todas as peças e coleções) só é baixado na primeira vez que a busca abre. */
export function Busca() {
  const [aberta, setAberta] = useState(false);
  const [texto, setTexto] = useState("");
  const [indice, setIndice] = useState<ItemBusca[] | null>(null);
  const campo = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!aberta) return;
    if (!indice) {
      fetch("/busca/indice")
        .then((r) => r.json())
        .then(setIndice)
        .catch(() => setIndice([]));
    }
    campo.current?.focus();
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberta(false);
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", fechar);
    return () => {
      document.body.style.overflow = antes;
      window.removeEventListener("keydown", fechar);
    };
  }, [aberta, indice]);

  const resultados = useMemo(() => (indice ? buscar(indice, texto) : []), [indice, texto]);

  const ir = (href: string) => {
    setAberta(false);
    setTexto("");
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setAberta(true)}
        aria-label="Buscar peças"
        title="Buscar"
        className="p-1 opacity-80 transition-opacity hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.25" />
          <path d="M15.25 15.25 20 20" />
        </svg>
      </button>

      {aberta &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar peças"
            className="tema-escuro fixed inset-0 z-[60] overflow-y-auto bg-fundo/[0.98] text-texto"
            onClick={() => setAberta(false)}
          >
            <div className="mx-auto w-full max-w-[860px] px-4 pb-16 pt-6 sm:px-8 sm:pt-14" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-4 border-b border-destaque pb-3">
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-suave" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.25" />
                  <path d="M15.25 15.25 20 20" />
                </svg>
                <input
                  ref={campo}
                  type="search"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && resultados[0] && ir(resultados[0].href)}
                  placeholder="Nome da peça, coleção, pedra ou metal"
                  aria-label="Buscar"
                  className="min-w-0 flex-1 bg-transparent text-2xl font-light outline-none placeholder:text-suave/70 sm:text-3xl [&::-webkit-search-cancel-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => setAberta(false)}
                  aria-label="Fechar a busca"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-linha hover:border-destaque"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              {!texto.trim() ? (
                <div className="mt-8">
                  <p className="text-sm font-light text-suave">Experimente:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGESTOES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTexto(s)}
                        className="border border-linha px-4 py-2 text-sm font-light text-suave transition-colors hover:border-destaque hover:text-texto"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : !indice ? (
                <p className="mt-8 font-light text-suave">Carregando…</p>
              ) : resultados.length === 0 ? (
                <p className="mt-8 font-light text-suave" aria-live="polite">
                  Nenhuma peça com “{texto}”. Veja a{" "}
                  <Link href="/joias" onClick={() => setAberta(false)} className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                    VitrineVirtual
                  </Link>
                  .
                </p>
              ) : (
                <ul className="mt-6" aria-live="polite">
                  {resultados.map((r) => (
                    <li key={r.href + r.titulo}>
                      <Link
                        href={r.href}
                        onClick={(e) => {
                          e.preventDefault();
                          ir(r.href);
                        }}
                        className="group flex items-center gap-5 border-b border-linha py-3"
                      >
                        <span className="relative block h-16 w-14 shrink-0 overflow-hidden bg-superficie">
                          {r.imagem && <Image src={r.imagem} alt="" fill sizes="56px" className="object-cover" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-lg font-light transition-colors group-hover:text-destaque-suave">{r.titulo}</span>
                          <span className="block text-sm font-light text-suave">{r.detalhe}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
