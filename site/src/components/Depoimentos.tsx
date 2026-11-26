import Image from "next/image";
import Link from "next/link";
import { comentariosRedes, depoimentos, destaqueRedes, printsRedes } from "@/data/depoimentos";
import { pecaPorSlug } from "@/lib/catalogo";
import { FaixaRolagem } from "./FaixaRolagem";

/** Depoimentos: cartões grandes de quem comprou (com setas) e, abaixo, um mural
 *  de frases curtas deixadas nas redes, com uma frase em destaque. */
export function Depoimentos() {
  return (
    <section className="border-t border-linha py-20 lg:py-28" aria-labelledby="depoimentos">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <h2 id="depoimentos" className="text-3xl font-light lg:text-4xl">O que dizem os clientes</h2>
      </div>

      <FaixaRolagem className="sem-barra mt-12 flex snap-x scroll-px-4 items-stretch gap-6 overflow-x-auto px-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-12 lg:px-12">
        {depoimentos.map((d, i) => {
          const peca = d.peca ? pecaPorSlug(d.peca) : undefined;
          return (
            <figure
              key={i}
              className="flex w-[82vw] max-w-[520px] shrink-0 snap-start flex-col justify-between border border-linha p-8 lg:p-10"
            >
              <blockquote className="text-2xl font-light leading-snug lg:text-[1.75rem]">
                <span aria-hidden className="mr-1 text-destaque">“</span>
                {d.texto}
                <span aria-hidden className="ml-1 text-destaque">”</span>
              </blockquote>
              <figcaption className="mt-8 flex items-end justify-between gap-6 text-sm font-light text-suave">
                <span>
                  <span className="text-texto">{d.autor}</span>, por {d.origem}
                  {peca && (
                    <>
                      {", sobre o "}
                      <Link href={`/joias/${peca.slug}`} className="underline decoration-linha underline-offset-4 hover:decoration-destaque">
                        {peca.nome}
                      </Link>
                    </>
                  )}
                </span>
                {d.print && <MiniPrint src={d.print} />}
              </figcaption>
            </figure>
          );
        })}
      </FaixaRolagem>

      {/* Nas redes: uma frase em destaque e o mural de comentários curtos */}
      <div className="mx-auto mt-20 max-w-[1200px] px-4 sm:px-8 lg:px-12">
        <figure className="border-t border-linha pt-14">
          <blockquote className="max-w-4xl text-3xl font-light italic leading-snug text-destaque-suave sm:text-4xl lg:text-5xl">
            “{destaqueRedes.texto}”
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4 text-sm font-light text-suave">
            {destaqueRedes.print && <MiniPrint src={destaqueRedes.print} />}
            Comentário no {destaqueRedes.origem}
          </figcaption>
        </figure>

        <ul className="mt-16 columns-1 gap-12 sm:columns-2 lg:columns-3">
          {comentariosRedes.map((c, i) => (
            <li key={i} className="mb-10 break-inside-avoid">
              <p className="serifa text-xl font-light leading-snug">“{c.texto}”</p>
              <p className="mt-2 text-xs font-light text-suave">{c.origem}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-end gap-3">
          {printsRedes.map((src) => (
            <MiniPrint key={src} src={src} />
          ))}
          <p className="ml-2 text-xs font-light text-suave">Comentários originais no Instagram e no Facebook</p>
        </div>
      </div>
    </section>
  );
}

/** Miniatura da conversa original: só mostra que ela existe (o arquivo é pequeno e ilegível). */
function MiniPrint({ src }: { src: string }) {
  return (
    <span className="relative block h-16 w-10 shrink-0 overflow-hidden border border-linha bg-superficie opacity-80" title="Conversa original">
      <Image src={src} alt="Miniatura da conversa original" fill sizes="40px" className="object-cover object-top" unoptimized />
    </span>
  );
}
