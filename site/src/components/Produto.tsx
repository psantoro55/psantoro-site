"use client";

import Image from "next/image";
import { useState } from "react";

/** Galeria: imagem principal grande e miniaturas. */
export function Galeria({ imagens, nome }: { imagens: string[]; nome: string }) {
  const [atual, setAtual] = useState(0);
  return (
    <div className="flex min-w-0 flex-col-reverse gap-4 lg:flex-row">
      {imagens.length > 1 && (
        <ul className="sem-barra flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
          {imagens.slice(0, 7).map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setAtual(i)}
                aria-label={`Foto ${i + 1} de ${nome}`}
                className={`relative block h-20 w-16 overflow-hidden bg-superficie transition-opacity ${i === atual ? "opacity-100 ring-1 ring-texto" : "opacity-50 hover:opacity-90"}`}
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="relative aspect-[4/5] w-full min-w-0 flex-1 overflow-hidden bg-superficie">
        <Image src={imagens[atual]} alt={nome} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}

/** Escolha de metal e tamanho (visual; a compra será ligada à Nuvemshop na Fase 3). */
export function Opcoes({ metal, outroMetal, anel }: { metal: string; outroMetal?: string; anel: boolean }) {
  const metais = [metal, outroMetal].filter(Boolean) as string[];
  const [m, setM] = useState(metais[0]);
  const [t, setT] = useState<string | null>(null);
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="rotulo text-suave">Metal</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {metais.map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => setM(x)}
              aria-pressed={m === x}
              className={`border px-4 py-3 text-sm font-light transition-colors ${m === x ? "border-texto" : "border-linha text-suave hover:border-texto"}`}
            >
              {x === "Ouro" ? "Ouro 18k" : x === "Prata" ? "Prata 925" : x}
              {x === outroMetal && <span className="ml-2 text-xs text-suave">sob consulta</span>}
            </button>
          ))}
        </div>
      </fieldset>
      {anel && (
        <fieldset>
          <div className="flex items-baseline justify-between">
            <legend className="rotulo text-suave">Tamanho</legend>
            <span className="text-xs text-suave underline underline-offset-4">Guia de tamanhos</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["12", "14", "16", "18", "20", "22", "24"].map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => setT(x)}
                aria-pressed={t === x}
                className={`h-11 w-11 border text-sm font-light transition-colors ${t === x ? "border-texto" : "border-linha text-suave hover:border-texto"}`}
              >
                {x}
              </button>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
