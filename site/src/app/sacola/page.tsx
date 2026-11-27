import Image from "next/image";
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, Rodape } from "@/components/Blocos";
import { formatarPreco } from "@/lib/catalogo";
import { buscarCarrinho, lojaConfigurada } from "@/lib/nuvemshop";
import { LojaFechada } from "@/components/LojaFechada";
import { finalizarCompra, tirarDaSacola } from "@/app/loja/acoes";

// Sacola: carrinho guardado na Nuvemshop; o navegador só guarda o código dele num cookie.
export const instant = false;

export default async function Sacola() {
  const id = (await cookies()).get("ps_sacola")?.value;
  if (!lojaConfigurada()) return <LojaFechada />;
  const h = await headers();
  const sacola = id ? await buscarCarrinho(id, h.get("x-forwarded-for")) : null;
  const itens = sacola?.line_items ?? [];

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[900px] px-4 py-16 sm:px-8">
        <h1 className="text-4xl font-light lg:text-5xl" aria-label="Sua Sacola">SuaSacola</h1>

        {itens.length === 0 ? (
          <div className="mt-10">
            <p className="font-light text-suave">Sua sacola está vazia.</p>
            <Link href="/loja" className="rotulo mt-8 inline-block border-b border-linha pb-1">Ver produtos (teste)</Link>
          </div>
        ) : (
          <>
            <ul className="mt-10 divide-y divide-linha border-y border-linha">
              {itens.map((i) => (
                <li key={i.id} className="flex gap-5 py-6">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-superficie">
                    {i.image && <Image src={i.image.src} alt="" fill sizes="96px" className="object-cover" />}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-4">
                      <p className="text-xl font-light">{i.name}</p>
                      <p className="shrink-0 font-light">{formatarPreco(Number(i.cost.total))}</p>
                    </div>
                    <p className="mt-1 text-sm text-suave">
                      {i.variant_options.map((o) => o.value).join(" · ")}
                      {i.quantity > 1 && ` · ${i.quantity} unidades`}
                    </p>
                    {i.cost.compare_at_unit_price && (
                      <p className="mt-1 text-xs text-suave">
                        <span className="line-through">{formatarPreco(Number(i.cost.compare_at_unit_price))}</span> · preço promocional
                      </p>
                    )}
                    {i.instructions.can_remove && (
                      <form action={tirarDaSacola} className="mt-auto pt-3">
                        <input type="hidden" name="item" value={i.id} />
                        <button type="submit" className="rotulo text-suave underline-offset-4 hover:underline">Remover</button>
                      </form>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <dl className="ml-auto mt-8 max-w-sm space-y-2 font-light">
              <div className="flex justify-between"><dt className="text-suave">Subtotal</dt><dd>{formatarPreco(Number(sacola!.cost.subtotal))}</dd></div>
              {Number(sacola!.cost.discount) > 0 && (
                <div className="flex justify-between"><dt className="text-suave">Desconto</dt><dd>− {formatarPreco(Number(sacola!.cost.discount))}</dd></div>
              )}
              <div className="flex justify-between"><dt className="text-suave">Frete</dt><dd className="text-destaque">Grátis · Correios</dd></div>
              <div className="flex justify-between border-t border-linha pt-3 text-xl"><dt>Total</dt><dd>{formatarPreco(Number(sacola!.cost.total))}</dd></div>
            </dl>

            <form action={finalizarCompra} className="ml-auto mt-8 grid max-w-sm gap-3">
              <button type="submit" className="rotulo bg-destaque py-5 text-fundo transition-opacity hover:opacity-85">
                Finalizar compra
              </button>
              <p className="text-center text-xs text-suave">Pagamento seguro na Nuvemshop · Pix, cartão e boleto</p>
            </form>
          </>
        )}
      </main>
      <Rodape />
    </div>
  );
}
