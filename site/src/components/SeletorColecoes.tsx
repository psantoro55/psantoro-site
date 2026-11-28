import Link from "next/link";
import { colecoes, hrefColecao } from "@/lib/catalogo";

/** Faixa no topo de cada coleção: pula para as outras sem precisar rolar até o fim. */
export function SeletorColecoes({ atual }: { atual: string }) {
  return (
    <nav aria-label="Coleções temáticas" className="border-b border-linha">
      <ul className="sem-barra mx-auto flex max-w-[1440px] items-center gap-8 overflow-x-auto px-4 py-4 sm:px-8 lg:px-12">
        <li className="shrink-0">
          <Link href="/colecoes" aria-label="Coleções Temáticas" className="text-sm font-light text-suave transition-colors hover:text-texto">
            ColeçõesTemáticas
          </Link>
        </li>
        {colecoes.map((c) => (
          <li key={c.slug} className="shrink-0">
            {c.slug === atual ? (
              <span aria-current="page" className="text-sm font-light text-destaque">
                <span className="mr-2 text-xs">{c.numero}</span>
                {c.nome}
              </span>
            ) : (
              <Link href={hrefColecao(c)} className="text-sm font-light opacity-80 transition-opacity hover:opacity-100">
                <span className="mr-2 text-xs text-suave">{c.numero}</span>
                {c.nome}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
