import { colecoes, formatarPreco, hrefColecao, imagemDaColecao, PECAS_PRONTAS_ASTORYA, pecas } from "@/lib/catalogo";
import { normalizar, type ItemBusca } from "@/lib/busca";
import { precoInicial, temVariosPrecos } from "@/lib/precos";

// Índice da busca do cabeçalho. Não usa nada do pedido, então é gerado uma vez, na publicação.
export async function GET() {
  const itens: ItemBusca[] = [
    ...colecoes.map((c) => ({
      titulo: `Coleção ${c.nome}`,
      detalhe: c.emBreve ? "Coleção temática · em breve" : "Coleção temática",
      href: hrefColecao(c),
      imagem: imagemDaColecao(c),
      termos: normalizar(`colecao ${c.nome} ${c.nome.replace("_", " ")} ${c.chamada}`),
    })),
    ...pecas.map((p) => ({
      titulo: p.nome,
      detalhe: [p.colecao.replace("_", " "), (temVariosPrecos(p) ? "a partir de " : "") + formatarPreco(precoInicial(p))].filter(Boolean).join(" · "),
      href: `/joias/${p.slug}`,
      imagem: p.imagens[0],
      termos: normalizar(`${p.nome} ${p.colecao} ${p.colecao.replace("_", " ")} ${p.tipo} ${p.metal} ${p.metalTexto} ${p.pedra}`),
    })),
    ...PECAS_PRONTAS_ASTORYA.map((p) => ({
      titulo: p.nome,
      detalhe: "Astorya · no lançamento",
      href: "/em-breve",
      imagem: p.imagens[0],
      termos: normalizar(`${p.nome} astorya`),
    })),
  ];
  return Response.json(itens);
}
