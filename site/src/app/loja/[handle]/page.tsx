import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, FaixaConfianca, Rodape } from "@/components/Blocos";
import { Galeria } from "@/components/Produto";
import { CompraLoja } from "@/components/CompraLoja";
import { buscarProduto, lojaConfigurada } from "@/lib/nuvemshop";
import { LojaFechada } from "@/components/LojaFechada";

// Teste de integração: produto lido ao vivo da Nuvemshop.
export const instant = false;

const ENTIDADES: Record<string, string> = { nbsp: " ", amp: "&", quot: '"', lt: "<", gt: ">", ordm: "º", ordf: "ª", deg: "°" };
for (const [letras, sufixo, marca] of [
  ["aeiouAEIOU", "acute", "́"],
  ["aeiouAEIOU", "circ", "̂"],
  ["aeiouAEIOU", "grave", "̀"],
  ["aonAON", "tilde", "̃"],
  ["cC", "cedil", "̧"],
] as const) {
  for (const l of letras) ENTIDADES[l + sufixo] = (l + marca).normalize("NFC");
}

/** A descrição vem em HTML do painel da Nuvemshop; no teste, mostramos só o texto. */
function textoSimples(html: string) {
  return html
    .replace(/<\/(p|div|li|h\d)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&([a-zA-Z]+);/g, (m, nome: string) => ENTIDADES[nome] ?? m)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export default async function ProdutoLoja({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  if (!lojaConfigurada()) return <LojaFechada />;
  const produto = await buscarProduto(handle);
  if (!produto) notFound();

  const imagens = produto.images.map((i) => i.src);
  const descricao = textoSimples(produto.description || "");

  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />

      <main className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-16">
        {imagens.length ? (
          <Galeria imagens={imagens} nome={produto.name} />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center bg-superficie">
            <p className="rotulo text-suave">Sem foto na Nuvemshop</p>
          </div>
        )}

        <div className="lg:sticky lg:top-8 lg:self-start">
          <nav className="rotulo text-suave" aria-label="Você está em">
            <Link href="/">Início</Link> / <Link href="/loja">Loja (teste)</Link>
          </nav>
          <h1 className="mt-6 text-4xl font-light lg:text-5xl">{produto.name}</h1>
          <p className="rotulo mt-3 text-destaque">Dados ao vivo da Nuvemshop</p>

          <div className="mt-8">
            <CompraLoja produtoId={produto.id} atributos={produto.attributes} variantes={produto.variants} />
          </div>

          {descricao && <p className="mt-10 whitespace-pre-line font-light leading-relaxed text-suave">{descricao}</p>}
        </div>
      </main>

      <FaixaConfianca pagamento />
      <Rodape />
    </div>
  );
}
