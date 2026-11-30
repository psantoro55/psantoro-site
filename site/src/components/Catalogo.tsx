"use client";

import { useMemo, useState } from "react";
import { CartaoPeca } from "./Blocos";
import type { Peca } from "@/lib/catalogo";
import { precoInicial } from "@/lib/precos";

const METAIS = [
  { valor: "Ouro", rotulo: "Ouro" },
  { valor: "Prata", rotulo: "Prata 925" },
];
const FAIXAS = [
  { rotulo: "Até R$ 1.000", min: 0, max: 1000 },
  { rotulo: "R$ 1.000 a 3.000", min: 1000, max: 3000 },
  { rotulo: "R$ 3.000 a 10.000", min: 3000, max: 10000 },
  { rotulo: "Acima de R$ 10.000", min: 10000, max: Infinity },
];
const ORDENS = [
  { valor: "destaque", rotulo: "Destaques" },
  { valor: "menor", rotulo: "Menor preço" },
  { valor: "maior", rotulo: "Maior preço" },
] as const;

type Filtros = { metal: string | null; tipo: string | null; colecao: string | null; faixa: number | null };
const VAZIO: Filtros = { metal: null, tipo: null, colecao: null, faixa: null };

/** Botão de filtro: alterna; clicar no ativo desmarca. */
function Opcao({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={onClick}
      className={`border px-4 py-2 text-sm font-light transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-destaque ${
        ativo ? "border-destaque bg-destaque/10 text-texto" : "border-linha text-suave hover:border-destaque hover:text-texto"
      }`}
    >
      {children}
    </button>
  );
}

function Grupo({ nome, children }: { nome: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[7rem_1fr] sm:items-baseline">
      <p className="text-sm font-light text-suave">{nome}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/** Catálogo com filtros por metal, tipo, coleção e faixa de preço. Grade espaçada, no máximo 3 colunas. */
export function Catalogo({ pecas, colecoes, entreFiltrosEFotos }: { pecas: Peca[]; colecoes: string[]; entreFiltrosEFotos?: React.ReactNode }) {
  const [f, setF] = useState<Filtros>(VAZIO);
  const [ordem, setOrdem] = useState<(typeof ORDENS)[number]["valor"]>("destaque");

  const tipos = useMemo(() => {
    const cont = new Map<string, number>();
    pecas.forEach((p) => cont.set(p.tipo, (cont.get(p.tipo) ?? 0) + 1));
    return [...cont.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [pecas]);

  const lista = useMemo(() => {
    const r = pecas.filter((p) => {
      if (f.metal && p.metal !== f.metal) return false;
      if (f.tipo && p.tipo !== f.tipo) return false;
      if (f.colecao && p.colecao !== f.colecao) return false;
      if (f.faixa !== null) {
        const { min, max } = FAIXAS[f.faixa];
        if (precoInicial(p) < min || precoInicial(p) >= max) return false;
      }
      return true;
    });
    if (ordem === "menor") return [...r].sort((a, b) => precoInicial(a) - precoInicial(b));
    if (ordem === "maior") return [...r].sort((a, b) => precoInicial(b) - precoInicial(a));
    return [...r].sort((a, b) => Number(b.fotoNova) - Number(a.fotoNova));
  }, [pecas, f, ordem]);

  const alternar = <K extends keyof Filtros>(chave: K, valor: Filtros[K]) =>
    setF((atual) => ({ ...atual, [chave]: atual[chave] === valor ? null : valor }));
  const algumFiltro = Object.values(f).some((v) => v !== null);

  return (
    <div>
      <div className="grid gap-4 border-y border-linha py-8">
        <Grupo nome="Metal">
          {METAIS.map((m) => (
            <Opcao key={m.valor} ativo={f.metal === m.valor} onClick={() => alternar("metal", m.valor)}>{m.rotulo}</Opcao>
          ))}
        </Grupo>
        <Grupo nome="Tipo">
          {tipos.map((t) => (
            <Opcao key={t} ativo={f.tipo === t} onClick={() => alternar("tipo", t)}>{t}</Opcao>
          ))}
        </Grupo>
        <Grupo nome="Coleção">
          {colecoes.map((c) => (
            <Opcao key={c} ativo={f.colecao === c} onClick={() => alternar("colecao", c)}>{c}</Opcao>
          ))}
        </Grupo>
        <Grupo nome="Preço">
          {FAIXAS.map((x, i) => (
            <Opcao key={x.rotulo} ativo={f.faixa === i} onClick={() => alternar("faixa", i)}>{x.rotulo}</Opcao>
          ))}
        </Grupo>
      </div>

      {entreFiltrosEFotos}

      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <p className="text-sm font-light text-suave" aria-live="polite">
          {lista.length === 1 ? "1 peça" : `${lista.length} peças`}
          {algumFiltro && (
            <>
              {" "}
              <button type="button" onClick={() => setF(VAZIO)} className="ml-3 text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                Limpar filtros
              </button>
            </>
          )}
        </p>
        <label className="flex items-center gap-3 text-sm font-light text-suave">
          Ordenar por
          <select
            value={ordem}
            onChange={(e) => setOrdem(e.target.value as typeof ordem)}
            className="border border-linha bg-fundo px-3 py-2 text-texto"
          >
            {ORDENS.map((o) => (
              <option key={o.valor} value={o.valor}>{o.rotulo}</option>
            ))}
          </select>
        </label>
      </div>

      {lista.length === 0 ? (
        <div className="py-24 text-center">
          <p className="serifa text-3xl font-light">Nenhuma peça com esses filtros.</p>
          <button type="button" onClick={() => setF(VAZIO)} className="mt-6 border border-linha px-6 py-3 text-sm font-light hover:border-texto">
            Limpar filtros
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
          {lista.map((p) => (
            <li key={p.slug}>
              <CartaoPeca peca={p} tamanhos="(min-width: 1024px) 380px, 50vw" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
