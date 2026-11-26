import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, Rodape } from "@/components/Blocos";
import { formatarPreco } from "@/lib/catalogo";
import { listarProdutos, lojaConfigurada, precoFinal } from "@/lib/nuvemshop";
import { LojaFechada } from "@/components/LojaFechada";

// Teste de integração: lista o que está cadastrado na loja Nuvemshop.
export const instant = false;

export default async function LojaTeste() {
  if (!lojaConfigurada()) return <LojaFechada />;
  const produtos = await listarProdutos();

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[900px] px-4 py-16 sm:px-8">
        <p className="rotulo text-destaque">Teste de integração · Nuvemshop</p>
        <h1 className="mt-4 text-4xl font-light lg:text-5xl">Produtos da loja</h1>
        <p className="mt-4 max-w-xl font-light text-suave">
          Lidos ao vivo da Storefront API. Esta página é só para o teste; não fará parte do site.
        </p>
        <ul className="mt-12 divide-y divide-linha border-y border-linha">
          {produtos.map((p) => {
            const precos = p.variants.filter((v) => v.price !== null).map(precoFinal);
            const min = Math.min(...precos);
            const max = Math.max(...precos);
            return (
              <li key={p.id}>
                <Link href={`/loja/${p.handle}`} className="flex items-baseline justify-between gap-6 py-6 transition-opacity hover:opacity-80">
                  <span>
                    <span className="text-2xl font-light">{p.name}</span>
                    <span className="rotulo mt-1 block text-suave">
                      {p.variants.length} variante(s){p.attributes.length ? ` · ${p.attributes.join(" × ")}` : ""}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-suave">
                    {precos.length ? (min === max ? formatarPreco(min) : `${formatarPreco(min)} a ${formatarPreco(max)}`) : "sem preço"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <Rodape />
    </div>
  );
}
