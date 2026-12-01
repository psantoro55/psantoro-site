import Image from "next/image";
import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, FaixaConfianca, Rodape } from "@/components/Blocos";
import { colecoes, hrefColecao, imagemDaColecao, pecasDaColecao } from "@/lib/catalogo";
import { titulo } from "@/lib/menu";

export const metadata = { title: titulo("Conheça Coleções") };

// Abertura das coleções: as quatro de uma vez, no topo. Cada uma leva à sua página.
export default function ColecoesTematicas() {
  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[1440px] px-4 pb-24 pt-14 sm:px-8 lg:px-12 lg:pt-20">
        <h1 className="text-5xl font-light lg:text-7xl" aria-label="Conheça Coleções">ConheçaColeções</h1>
        <p className="mt-5 max-w-xl font-light leading-relaxed text-suave">
          Cada coleção parte de um tema e constrói seu próprio universo de formas. Escolha uma para conhecer as peças e
          a história por trás delas.
        </p>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10">
          {colecoes.map((c) => {
            const capa = imagemDaColecao(c);
            const n = pecasDaColecao(c.nome).length;
            return (
              <li key={c.slug}>
                <Link href={hrefColecao(c)} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-superficie">
                    {capa && (
                      <Image
                        src={capa}
                        alt={`Coleção ${c.nome}`}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <p className="serifa mt-5 text-3xl font-light text-destaque lg:text-4xl">{c.numero}</p>
                  <h2 className="mt-2 text-2xl font-light transition-colors group-hover:text-destaque-suave lg:text-3xl">{c.nome}</h2>
                  <p className="mt-2 text-[15px] leading-snug text-texto/80 sm:text-sm sm:font-light sm:text-suave">{c.chamada}</p>
                  <p className="rotulo mt-4 text-suave">{c.emBreve ? "Em breve" : `${n} peças`}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <FaixaConfianca />
      <Rodape />
    </div>
  );
}
