import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, Rodape } from "@/components/Blocos";
import { titulo } from "@/lib/menu";

export const metadata = { title: titulo("Sua Conta") };

// SuaConta: no lançamento, leva à área de cliente da Nuvemshop (cadastro, endereços e pedidos),
// com a marca PSantoro. Sem banco de dados próprio: a Nuvemshop guarda os dados e cuida da LGPD.
export default function SuaConta() {
  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[900px] px-4 py-16 sm:px-8 lg:py-24">
        <h1 className="text-5xl font-light lg:text-7xl" aria-label="Sua Conta">SuaConta</h1>
        <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-suave">
          Seu espaço como cliente PSantoro: seus pedidos, seus endereços e as novidades das coleções em primeira mão.
        </p>
        <ul className="mt-12 grid gap-px border-y border-linha sm:grid-cols-3">
          {[
            ["Seus pedidos", "Acompanhe cada joia, da produção à entrega."],
            ["Seus dados", "Endereços guardados para comprar sem digitar tudo de novo."],
            ["Em primeira mão", "Pré-venda das novas coleções e convites para quem já é cliente."],
          ].map(([t, d]) => (
            <li key={t} className="py-8 sm:pr-8">
              <p className="text-xl font-light">{t}</p>
              <p className="mt-2 text-sm font-light leading-relaxed text-suave">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 border-l border-destaque pl-4 text-sm font-light text-suave">
          A área de cliente abre junto com a loja. Enquanto isso, conheça a{" "}
          <Link href="/joias" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
            VitrineVirtual
          </Link>
          .
        </p>
      </main>
      <Rodape />
    </div>
  );
}
