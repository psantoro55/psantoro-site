import Link from "next/link";
import { Cabecalho } from "./Cabecalho";
import { AvisoPrototipo, Rodape } from "./Blocos";

/** Mostrada no protótipo público, onde a compra ainda não está ligada. */
export function LojaFechada() {
  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[900px] px-4 py-24 sm:px-8 lg:py-32">
        <h1 className="text-5xl font-light lg:text-6xl">A loja abre em breve.</h1>
        <p className="mt-6 max-w-xl font-light leading-relaxed text-suave">
          Este é um protótipo do novo site da PSantoro Joias. As compras ainda não estão abertas por aqui, mas você
          pode conhecer todas as peças e coleções.
        </p>
        <Link href="/joias" className="rotulo mt-10 inline-block bg-destaque px-6 py-4 text-fundo transition-opacity hover:opacity-85">
          Ver as joias
        </Link>
      </main>
      <Rodape />
    </div>
  );
}
