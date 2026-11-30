"use client";

import { useState } from "react";
import { linkWhatsApp } from "@/lib/contato";

const METAIS = ["Ouro 18k", "Ouro 14k", "Prata 925"];

const campo =
  "w-full border border-linha bg-transparent px-4 py-3 font-light text-texto outline-none transition-colors placeholder:text-suave/70 focus:border-destaque";

/** Encomenda de uma peça do catálogo (sem estoque no momento, ou com ajuste de tamanho).
 *  Nada é gravado no site: o formulário só monta a mensagem e abre a conversa no WhatsApp. */
export function FormEncomenda({ pecas }: { pecas: string[] }) {
  const [mensagem, setMensagem] = useState<string | null>(null);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const linhas = [
      `Olá! Meu nome é ${v("nome")} e gostaria de encomendar a peça ${v("peca")}.`,
      `Metal: ${v("metal")}`,
      v("tamanho") && `Tamanho: ${v("tamanho")}`,
      v("ajuste") && `Observação: ${v("ajuste")}`,
      v("prazo") && `Para quando: ${v("prazo")}`,
    ].filter(Boolean);
    const texto = linhas.join("\n");
    const link = linkWhatsApp(texto);
    if (link) window.open(link, "_blank", "noopener");
    setMensagem(texto);
  }

  return (
    <form onSubmit={enviar} className="grid gap-6">
      <label className="grid gap-2 text-sm font-light text-suave">
        Seu nome
        <input name="nome" required autoComplete="given-name" className={campo} />
      </label>

      <label className="grid gap-2 text-sm font-light text-suave">
        Peça
        <input name="peca" required list="lista-pecas" placeholder="Ex.: Anel Saturno" className={campo} />
        <datalist id="lista-pecas">
          {pecas.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </label>

      <fieldset className="grid gap-3">
        <legend className="mb-2 text-sm font-light text-suave">Metal</legend>
        <div className="flex flex-wrap gap-2">
          {METAIS.map((m, i) => (
            <label key={m} className="cursor-pointer">
              <input type="radio" name="metal" value={m} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block border border-linha px-4 py-2 text-sm font-light text-suave transition-colors peer-checked:border-destaque peer-checked:text-texto peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-destaque">
                {m}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-light text-suave">
          Tamanho (anéis)
          <input name="tamanho" placeholder="Ex.: 16" className={campo} />
        </label>
        <label className="grid gap-2 text-sm font-light text-suave">
          Para quando (opcional)
          <input name="prazo" placeholder="Ex.: aniversário em março" className={campo} />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-light text-suave">
        Observação (opcional)
        <textarea
          name="ajuste"
          rows={3}
          placeholder="Ex.: preciso de um tamanho que não aparece na página da peça"
          className={campo}
        />
      </label>

      <div className="mt-2">
        <button type="submit" className="rotulo w-full bg-destaque px-8 py-5 text-fundo transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-destaque sm:w-auto">
          Continuar no WhatsApp
        </button>
        <p className="mt-3 text-xs font-light text-suave">Abre uma conversa com sua mensagem já escrita.</p>
      </div>

      {mensagem && !linkWhatsApp("") && (
        <div className="border border-dashed border-linha p-5 text-sm font-light" role="status">
          <p className="text-destaque">Protótipo: o número do WhatsApp ainda não foi configurado.</p>
          <p className="mt-3 text-suave">Esta é a mensagem que seria enviada:</p>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-texto">{mensagem}</pre>
        </div>
      )}
    </form>
  );
}
