"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MENU, SUA_CONTA, SUA_SACOLA } from "@/lib/menu";
import { Busca } from "./Busca";

/** Cabeçalho. O logo branco ou preto segue o tema da página (tema-escuro / tema-claro).
 *  `sobreposto`: transparente por cima da imagem de abertura.
 *  Os nomes do menu são colados de propósito (VitrineVirtual); o leitor de tela ouve o nome separado. */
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

        <nav className="hidden min-[1200px]:block" aria-label="Menu principal">
          <ul className="flex items-center gap-7">
            {MENU.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  aria-label={m.falado}
                  className="whitespace-nowrap text-[0.95rem] font-light tracking-wide opacity-80 transition-opacity hover:opacity-100"
                >
                  {m.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* SuaConta e SuaSacola: ícones no canto, onde todo mundo procura */}
        <div className="flex items-center gap-4">
          <Busca />
          <Link href={SUA_CONTA.href} aria-label={SUA_CONTA.falado} title={SUA_CONTA.rotulo} className="p-1 opacity-80 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <circle cx="12" cy="8.5" r="3.75" />
              <path d="M4.75 20c.9-3.6 3.8-5.75 7.25-5.75S18.35 16.4 19.25 20" />
            </svg>
          </Link>
          <Link href={SUA_SACOLA.href} aria-label={SUA_SACOLA.falado} title={SUA_SACOLA.rotulo} className="p-1 opacity-80 transition-opacity hover:opacity-100">
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="M5.5 8.25h13l-1 12h-11z" />
              <path d="M9 10V6.75a3 3 0 0 1 6 0V10" />
            </svg>
          </Link>
          <button
            type="button"
            className="rotulo ml-1 min-[1200px]:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {aberto && (
        <nav id="menu-movel" className="border-t border-linha bg-fundo min-[1200px]:hidden" aria-label="Menu principal">
          <ul className="flex flex-col px-4 py-4 sm:px-8">
            {[...MENU, SUA_CONTA, SUA_SACOLA].map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  aria-label={m.falado}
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
