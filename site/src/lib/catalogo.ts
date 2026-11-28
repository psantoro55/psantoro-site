import dados from "@/data/produtos.json";
import astorya from "@/data/astorya.json";

export type Peca = {
  id: string;
  slug: string;
  nome: string;
  preco: number;
  metal: string;
  metalTexto: string;
  tipo: string;
  colecao: string;
  pedra: string; // texto para os detalhes, ex.: "Ônix ou Lápis-lazúli"
  pedras: string[]; // opções de pedra (planilha Pedras.xlsx); com duas ou mais, o cliente escolhe
  prazo: string;
  resumo: string;
  fotoNova: boolean;
  imagens: string[];
  clipes: { arquivo: string; posicao: number }[]; // vídeos da pasta da peça, já leves e sem som
};

export type Colecao = {
  nome: string;
  slug: string;
  numero: string;
  chamada: string;
  texto: string;
  emBreve?: boolean;
};

export const pecas = dados as Peca[];

// Textos PROVISÓRIOS, escritos a partir das descrições atuais das peças.
// Os textos finais serão escritos na Fase 2 e aprovados pelo Paulo.
export const colecoes: Colecao[] = [
  {
    nome: "CinétiKa",
    slug: "cinetika",
    numero: "01",
    chamada: "Formas que se movem com você",
    texto:
      "Partes móveis, volumes e planos que mudam com a luz e com o gesto. Uma coleção sobre o movimento e a energia que ele carrega.",
  },
  {
    nome: "SOLAR",
    slug: "solar",
    numero: "02",
    chamada: "Órbitas, pêndulos e luz",
    texto:
      "Peças articuladas que giram, balançam e orbitam, como um pequeno sistema solar em torno de quem as usa.",
  },
  {
    nome: "Línea_Leve",
    slug: "linea-leve",
    numero: "03",
    chamada: "A beleza do metal em traço fino",
    texto:
      "Linhas leves e desenhos contidos, para o dia a dia de quem prefere a elegância discreta.",
  },
  {
    nome: "Astorya",
    slug: "astorya",
    numero: "04",
    chamada: "Nova coleção · em breve",
    texto:
      "Uma viagem pelo Universo: cargueiros estelares, nebulosas e black holes transformados em joia. Em desenvolvimento.",
    emBreve: true,
  },
];

// Astorya, gerado pela ferramenta a partir de "Fotos para o site/Astorya":
// desenhos (Zodí-Aros primeiro) e peças já feitas que ainda não estão na planilha.
export const DESENHOS_ASTORYA: { titulo: string; arquivo: string }[] = astorya.desenhos;
export const PECAS_PRONTAS_ASTORYA: { nome: string; slug: string; imagens: string[] }[] = astorya.pecas;

// Peça que dá a imagem de cada coleção (Home e ColeçõesTemáticas). Vazio: a primeira peça.
const CAPA_COLECAO: Record<string, string> = {
  cinetika: "anel-saturno",
  solar: "anel-lascivo",
  "linea-leve": "",
  astorya: "anel-nebula",
};

export function capaDaColecao(slugColecao: string, nome: string): Peca | undefined {
  const escolhida = CAPA_COLECAO[slugColecao];
  return (escolhida && pecaPorSlug(escolhida)) || pecasDaColecao(nome)[0];
}

// Capas da página ColeçõesTemáticas, escolhidas pelo Paulo (28/11/2026) para não repetir a Home.
// `foto`: trecho do nome do arquivo na pasta da peça (ex.: "1 Treliça.JPG" vira "1-trelica").
const CAPA_PAGINA_COLECOES: Record<string, { peca: string; foto: string }> = {
  cinetika: { peca: "anel-trelica-ouro18kt", foto: "1-trelica" },
  solar: { peca: "anel-lascivo", foto: "3-lascivo" }, // Lascivo de fundo escuro
  "linea-leve": { peca: "brinco-egipcio", foto: "1-brinco-egipcio-m1" },
  astorya: { peca: "anel-via-lactea", foto: "4-anel-via-lactea-4" },
};

/** Imagem da coleção na página ColeçõesTemáticas. Se a foto escolhida sumir, usa a capa da Home. */
export function imagemDaColecao(c: Colecao): string | undefined {
  const escolha = CAPA_PAGINA_COLECOES[c.slug];
  if (escolha) {
    const imagens = pecaPorSlug(escolha.peca)?.imagens ?? PECAS_PRONTAS_ASTORYA.find((p) => p.slug === escolha.peca)?.imagens ?? [];
    const achada = imagens.find((i) => i.includes(`-${escolha.foto}.`));
    if (achada) return achada;
  }
  return capaDaColecao(c.slug, c.nome)?.imagens[0];
}

/** Endereço da coleção. A que está para chegar vai para EmBreve…, a página completa dela. */
export const hrefColecao = (c: Colecao) => (c.emBreve ? "/em-breve" : `/colecoes/${c.slug}`);

export function colecaoPorSlug(slug: string) {
  return colecoes.find((c) => c.slug === slug);
}

export function colecaoPorNome(nome: string) {
  return colecoes.find((c) => c.nome === nome);
}

// Trocas de posição pedidas pelo Paulo: a primeira peça do par vai para o lugar da segunda.
// Na página da coleção, a primeira de cada dupla aparece grande; a segunda, menor.
const TROCAR_POSICAO: [string, string][] = [
  ["anel-solar-em-ouro-18kt", "anel-solar"], // a foto do SOLAR em prata é melhor: ela fica grande
];

export function pecasDaColecao(nome: string) {
  // Peças com foto nova primeiro: são as que melhor representam o novo visual.
  const lista = pecas
    .filter((p) => p.colecao === nome)
    .sort((a, b) => Number(b.fotoNova) - Number(a.fotoNova));
  for (const [a, b] of TROCAR_POSICAO) {
    const i = lista.findIndex((p) => p.slug === a);
    const j = lista.findIndex((p) => p.slug === b);
    if (i >= 0 && j >= 0) [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

export function pecaPorSlug(slug: string) {
  return pecas.find((p) => p.slug === slug);
}

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatarPreco(valor: number) {
  return brl.format(valor);
}

// Nuvem Pago: até 10x no cartão, juros por conta do cliente (o valor da parcela
// depende da taxa, por isso o site não calcula; o checkout mostra). Pix sem desconto.
export const PARCELAS_MAXIMAS = 10;
export const CONDICAO_PAGAMENTO = `Em até ${PARCELAS_MAXIMAS}x no cartão · Pix e boleto`;

export function tambemEmOuro(p: Peca) {
  return p.metal === "Prata" && /ouro/i.test(p.metalTexto + " " + p.resumo);
}
