"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Video } from "@/data/videos";
import type { PrecoMetal } from "@/lib/precos";
import { linkWhatsApp } from "@/lib/contato";
import { FAIXAS_ANEL } from "@/lib/tamanhos";
import { VideoLocal } from "./VideoLocal";
import { VideoYoutube } from "./VideoYoutube";

const MAX_QUADROS = 7;
const MAX_VIDEOS = 2;

type Item ={ tipo: "foto"; src: string } | { tipo: "video"; video: Video };

/** Capa da miniatura de um vídeo: a do YouTube ou o quadro (.jpg) gravado ao lado do clipe. */
const capaDoVideo = (v: Video) => (v.id ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : v.arquivo!.replace(/\.mp4$/, ".jpg"));

/** Galeria: imagem principal grande e miniaturas. Os vídeos da peça entram logo depois
 *  da primeira foto, com o símbolo de play na miniatura. */
export function Galeria({
  imagens,
  nome,
  videos = [],
  clipes = [],
}: {
  imagens: string[];
  nome: string;
  videos?: Video[];
  clipes?: { arquivo: string; posicao: number }[];
}) {
  // Fotos e clipes da pasta da peça, na ordem dos números que o Paulo dá aos arquivos
  const daPasta: Item[] = imagens.map((src) => ({ tipo: "foto", src }));
  for (const c of [...clipes].sort((a, b) => a.posicao - b.posicao)) {
    daPasta.splice(c.posicao, 0, { tipo: "video", video: { arquivo: c.arquivo, titulo: nome } });
  }
  // Vídeos do YouTube: logo depois do primeiro quadro ou, se a pasta tem clipes, depois do último
  // deles. Assim os vídeos escolhidos pelo Paulo na pasta têm prioridade no limite de 2.
  const ultimoClipe = daPasta.findLastIndex((it) => it.tipo === "video");
  const corte = Math.max(1, ultimoClipe + 1);
  const todos: Item[] = [...daPasta.slice(0, corte), ...videos.map((video): Item => ({ tipo: "video", video })), ...daPasta.slice(corte)];
  // Decisão do Paulo: no máximo 7 quadros, dos quais no máximo 2 vídeos. A ideia é vender, não distrair.
  let nVideos = 0;
  const itens = todos.filter((it) => it.tipo === "foto" || ++nVideos <= MAX_VIDEOS).slice(0, MAX_QUADROS);
  const [atual, setAtual] = useState(0);
  // Proporção (largura/altura) de cada foto já carregada. A moldura é 4:5 (0,8): foto perto disso
  // preenche a moldura; foto deitada ou quadrada entra inteira, sem cortar nem ampliar a peça.
  const [proporcao, setProporcao] = useState<Record<string, number>>({});
  const item = itens[atual] ?? itens[0];
  const preenche = item.tipo === "foto" && Math.abs((proporcao[item.src] ?? 0) - 0.8) < 0.1;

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
            <Image
              src={item.src}
              alt={nome}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={preenche ? "object-cover" : "object-contain"}
              onLoad={(e) => {
                const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                if (h) setProporcao((p) => ({ ...p, [item.src]: w / h }));
              }}
            />
          </div>
        ) : item.video.arquivo ? (
          // Clipe inteiro no quadro (sem cortar as bordas): com o movimento, a peça sai e entra
          // pelas laterais e o corte escondia detalhes.
          <VideoLocal key={item.video.arquivo} arquivo={item.video.arquivo} titulo={item.video.titulo} quadro="aspect-[4/5]" inteiro />
        ) : (
          // Na galeria, todo vídeo do YouTube abre grande, por cima da página: num quadro menor o
          // YouTube manda resolução baixa, que algumas placas de vídeo desenham com listras.
          <VideoYoutube key={item.video.id} id={item.video.id!} titulo={item.video.titulo} vertical={item.video.vertical} quadro="aspect-[4/5]" janela />
        )}
      </div>
    </div>
  );
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Preço, metal, pedra e tamanho (visual; a compra será ligada à Nuvemshop na Fase 3).
 *  Peça de ouro: 18k e 14k lado a lado, cada um com seu preço; o preço grande é o do metal escolhido. */
export function Opcoes({
  precos,
  condicao,
  outroMetal,
  anel,
  pedras = [],
  nome,
}: {
  precos: PrecoMetal[];
  condicao: string;
  outroMetal?: string;
  anel: boolean;
  pedras?: string[];
  nome?: string;
}) {
  const metais = [...precos.map((p) => p.rotulo), ...(outroMetal ? [outroMetal] : [])];
  const [m, setM] = useState(metais[0]);
  const escolhido = precos.find((p) => p.rotulo === m) ?? precos[0];
  const [t, setT] = useState<string | null>(null);
  const [pd, setPd] = useState<string | null>(null);
  // Pedras de preço próximo, escolhidas pelo Paulo; outra pedra é conversa à parte, pelo WhatsApp.
  const outraPedra = nome ? linkWhatsApp(`Olá! Gostaria de saber sobre o ${nome} com outra pedra.`) : null;
  return (
    <div className="space-y-10">
      <div>
        <p className="text-2xl font-light">{brl.format(escolhido.valor)}</p>
        <p className="mt-1 text-sm text-suave">
          {precos.length > 1 && <>Em {escolhido.rotulo.toLowerCase()} · </>}
          {condicao}
        </p>
      </div>
      <div className="space-y-8">
      {pedras.length > 0 && (
        <fieldset>
          {pedras.length > 1 && (
            <>
              <legend className="rotulo text-suave">Pedra</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {pedras.map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setPd(x)}
                    aria-pressed={pd === x}
                    className={`border px-4 py-3 text-sm font-light transition-colors ${pd === x ? "border-destaque bg-destaque/10" : "border-linha text-suave hover:border-destaque"}`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </>
          )}
          {outraPedra && (
            <p className={`${pedras.length > 1 ? "mt-3" : ""} text-xs font-light text-suave`}>
              Quer outra pedra?{" "}
              <a href={outraPedra} target="_blank" rel="noopener" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                Fale com a gente
              </a>
              .
            </p>
          )}
        </fieldset>
      )}
      <fieldset>
        <legend className="rotulo text-suave">Metal</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {metais.map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => setM(x)}
              aria-pressed={m === x}
              className={`border px-4 py-3 text-sm font-light transition-colors ${m === x ? "border-destaque bg-destaque/10" : "border-linha text-suave hover:border-destaque"}`}
            >
              {x === "Ouro" ? "Ouro 18k" : x}
              {x === outroMetal ? (
                <span className="ml-2 text-xs text-suave">sob consulta</span>
              ) : (
                precos.length > 1 && <span className="ml-2 text-xs text-suave">{brl.format(precos.find((p) => p.rotulo === x)!.valor)}</span>
              )}
            </button>
          ))}
        </div>
      </fieldset>
      {anel && (
        <fieldset>
          <div className="flex items-baseline justify-between">
            <legend className="rotulo text-suave">Tamanho</legend>
            <Link href="/guia-de-tamanhos" className="text-xs text-suave underline underline-offset-4 hover:text-texto">Guia de tamanhos</Link>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {FAIXAS_ANEL.map((x) => (
              <button
                key={x.tamanho}
                type="button"
                onClick={() => setT(x.tamanho)}
                aria-pressed={t === x.tamanho}
                className={`border px-2 py-3 text-sm font-light transition-colors ${t === x.tamanho ? "border-destaque bg-destaque/10" : "border-linha text-suave hover:border-destaque"}`}
              >
                {x.tamanho}
                <span className="mt-1 block text-[11px] text-suave">aro {x.aros}</span>
              </button>
            ))}
          </div>
          {/* Quadro do site antigo: medida no nó do dedo e aro correspondente na aneleira */}
          <table className="mt-4 w-full text-left text-xs font-light text-suave">
            <thead>
              <tr className="border-b border-linha">
                <th scope="col" className="py-2 font-light">Tamanho</th>
                <th scope="col" className="py-2 font-light">No nó do dedo</th>
                <th scope="col" className="py-2 font-light">Aneleira</th>
              </tr>
            </thead>
            <tbody>
              {FAIXAS_ANEL.map((x) => (
                <tr key={x.tamanho} className={`border-b border-linha ${t === x.tamanho ? "text-texto" : ""}`}>
                  <td className="py-2">{x.tamanho}</td>
                  <td className="py-2">{x.dedo}</td>
                  <td className="py-2">{x.aros}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </fieldset>
      )}
      </div>
    </div>
  );
}
