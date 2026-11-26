"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const MENU = [
  { rotulo: "Nova Coleção", href: "/nova-colecao" },
  { rotulo: "Coleções Temáticas", href: "/#colecoes" },
  { rotulo: "Novos Lançamentos", href: "#" },
  { rotulo: "Joias", href: "/joias" },
  { rotulo: "Sob Encomenda", href: "/sob-encomenda" },
  { rotulo: "Nossa Proposta", href: "/nossa-proposta" },
  { rotulo: "Blog e Vídeos", href: "#" },
];

/** Cabeçalho. O logo branco ou preto segue o tema da página (tema-escuro / tema-claro).
 *  `sobreposto`: transparente por cima da imagem de abertura. */
export function Cabecalho({ sobreposto = false }: { sobreposto?: boolean }) {
  const [aberto, setAberto] = useState(false);

  return (
    <header
      className={`${sobreposto ? "absolute inset-x-0 top-0 z-30" : "relative border-b border-linha"} text-texto`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-5 sm:px-8 lg:px-12">
        {/* Marca institucional: símbolo + PSantoro. "Paulo Santoro" fica para a voz do autor. */}
        <Link href="/" aria-label="PSantoro Joias — início" className="shrink-0">
          <Image src="/marca/logo-psantoro-horizontal-branco.png" alt="PSantoro" width={1471} height={400} className="hidden h-8 w-auto sm:h-9 [.tema-escuro_&]:block" priority />
          <Image src="/marca/logo-psantoro-horizontal-preto.png" alt="PSantoro" width={1471} height={400} className="h-8 w-auto sm:h-9 [.tema-escuro_&]:hidden" priority />
        </Link>

        <nav className="hidden min-[1400px]:block" aria-label="Menu principal">
          <ul className="flex items-center gap-6">
            {MENU.map((m) => (
              <li key={m.rotulo}>
                <Link href={m.href} className="rotulo whitespace-nowrap tracking-[0.18em] opacity-80 transition-opacity hover:opacity-100">
                  {m.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <Link href="/sacola" className="rotulo hidden whitespace-nowrap opacity-80 transition-opacity hover:opacity-100 sm:inline">Sacola</Link>
          <button
            type="button"
            className="rotulo min-[1400px]:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {aberto && (
        <nav id="menu-movel" className="border-t border-linha bg-fundo min-[1400px]:hidden" aria-label="Menu principal">
          <ul className="flex flex-col px-4 py-4 sm:px-8">
            {MENU.map((m) => (
              <li key={m.rotulo}>
                <Link
                  href={m.href}
                  onClick={() => setAberto(false)}
                  className="block border-b border-linha py-4 text-lg font-light"
                >
                  {m.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
