"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/data/videos";
import { VideoLocal } from "./VideoLocal";
import { VideoYoutube } from "./VideoYoutube";

const MAX_QUADROS = 7;
const MAX_VIDEOS = 2;

type Item ={ tipo: "foto"; src: string } | { tipo: "video"; video: Video };

/** Capa da miniatura de um vídeo: a do YouTube ou o quadro (.jpg) gravado ao lado do clipe. */
const capaDoVideo = (v: Video) => (v.id ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : v.arquivo!.replace(/\.mp4$/, ".jpg"));

/** Galeria: imagem principal grande e miniaturas. Os vídeos da peça entram logo depois
 *  da primeira foto, com o símbolo de play na miniatura. */
export function Galeria({ imagens, nome, videos = [] }: { imagens: string[]; nome: string; videos?: Video[] }) {
  const fotos: Item[] = imagens.map((src) => ({ tipo: "foto", src }));
  // Decisão do Paulo: no máximo 7 quadros, dos quais no máximo 2 vídeos. A ideia é vender, não distrair.
  const itens: Item[] = [
    ...fotos.slice(0, 1),
    ...videos.slice(0, MAX_VIDEOS).map((video): Item => ({ tipo: "video", video })),
    ...fotos.slice(1),
  ].slice(0, MAX_QUADROS);
  const [atual, setAtual] = useState(0);
  const item = itens[atual] ?? itens[0];

  return (
    <div className="flex min-w-0 flex-col-reverse gap-4 lg:flex-row">
      {itens.length > 1 && (
        <ul className="sem-barra flex shrink-0 gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
          {itens.map((it, i) => (
            <li key={i} className="shrink-0">
              <button
                type="button"
                onClick={() => setAtual(i)}
                aria-label={it.tipo === "video" ? `Vídeo: ${it.video.titulo}` : `Foto ${i + 1} de ${nome}`}
                className={`relative block h-20 w-16 overflow-hidden bg-superficie transition-opacity ${i === atual ? "opacity-100 ring-1 ring-inset ring-texto" : "opacity-50 hover:opacity-90"}`}
              >
                <Image src={it.tipo === "foto" ? it.src : capaDoVideo(it.video)} alt="" fill sizes="64px" className="object-cover" />
                {it.tipo === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-black/50">
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3 fill-white" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="relative w-full min-w-0 flex-1">
        {item.tipo === "foto" ? (
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-superficie">
            <Image src={item.src} alt={nome} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
        ) : item.video.arquivo ? (
          <VideoLocal key={item.video.arquivo} arquivo={item.video.arquivo} titulo={item.video.titulo} quadro="aspect-[4/5]" />
        ) : (
          <VideoYoutube key={item.video.id} id={item.video.id!} titulo={item.video.titulo} vertical={item.video.vertical} quadro="aspect-[4/5]" />
        )}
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
