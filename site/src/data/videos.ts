// Vídeos usados no site. Dois tipos:
// - YouTube: basta o código do vídeo (id). Em https://www.youtube.com/watch?v=XXXXXXXXXXX
//   ou https://youtube.com/shorts/XXXXXXXXXXX, o código é o XXXXXXXXXXX (11 caracteres).
// - Arquivo próprio (arquivo): clipes curtos, sem som e em repetição, em public/prototipo/.
//
// peca:     slug da peça (o vídeo aparece na página dela)
// colecao:  slug da coleção (aparece na página da coleção)
// home:     true para aparecer em "Joias em movimento", na Home
// proposta: true para aparecer na página Nossa Proposta
// vertical: true para Shorts e vídeos 9:16
// Um vídeo pode ter peca e colecao ao mesmo tempo: aparece nas duas páginas.

export type Video = {
  id?: string;
  arquivo?: string;
  titulo: string;
  vertical?: boolean;
  peca?: string;
  colecao?: string;
  home?: boolean;
  proposta?: boolean | "experimente"; // "experimente": sozinho, depois do texto da proposta
  joias?: boolean; // página Joias, entre os filtros e as fotos
  verPeca?: string; // slug da peça para o link "Ver a peça" (clipes da Home)
};

// "Anel Mole" (r4o1zoY6dQI) aguarda a peça certa.
export const videos: Video[] = [
  // Home: "Joias em movimento"
  { arquivo: "/prototipo/trelica-1.mp4", titulo: "Anel Treliça em ouro 18k", verPeca: "anel-trelica-ouro18kt", home: true },
  { id: "0bbbLmr-Uz8", titulo: "PSantoro Joias: nosso DNA", home: true },
  { id: "vselL384gZU", titulo: "Quais inspirações das coleções de joias PSantoro?", home: true },
  { id: "xUKPzbmrgqs", titulo: "As coleções PSantoro", vertical: true, home: true },
  // "Depoimentos de clientes" (iVI6fSkBRJY) saiu: as imagens ficam ilegíveis no vídeo.
  // Os depoimentos vão ganhar um painel próprio, com as imagens enviadas pelo Paulo.
  { id: "i6b3NYm7-kU", titulo: "Brincos PSantoro", home: true },
  // Nossa Proposta
  { id: "2TruKN0oGNM", titulo: "Afinidades", proposta: true },
  { id: "nrD_744na5A", titulo: "PSantoro e os tipos de joias", proposta: true },
  // Fecha o texto da proposta ("Experimente."), antes de "Conheça seu novo Joalheiro"
  { id: "DtI-mr82k3Y", titulo: "Linhas que guiam", vertical: true, proposta: "experimente" },
  // Página Joias (entre os filtros e as fotos)
  { id: "0lLXvXvxbkA", titulo: "Joias PSantoro e Arte", vertical: true, joias: true },
  // Coleções
  // Na página da peça, os clipes da Treliça vêm da pasta de fotos dela (com a ordem do Paulo)
  { arquivo: "/prototipo/trelica-2.mp4", titulo: "Anel Treliça em ouro 18k", colecao: "cinetika" },
  { id: "OCDOz_tDuL8", titulo: "Coleção CinétiKa: concepção e conceito", colecao: "cinetika" },
  { id: "GAwMDH0cpUM", titulo: "Coleção SOLAR", colecao: "solar" },
  { id: "_KCeZqx8f6E", titulo: "Coleção SOLAR: novas peças", colecao: "solar" },
  { id: "P9OVSJKAINI", titulo: "Anéis Zodí-Aros: nova coleção de joias PSantoro", vertical: true, colecao: "astorya" },
  // Peças
  { id: "MSbIGrdVnGg", titulo: "Anel Saturno: do desenho à peça", peca: "anel-saturno" },
  // Anel SOLAR: o vídeo certo é o clipe da pasta dele ("2 Anel SOLAR.mov"). O antigo do YouTube
  // (6-yJGF34W5c), versão anterior, saiu do site.
  { id: "m7IxAFJ8WE0", titulo: "Anel Treliça em ouro 18k na OSESP", vertical: true, peca: "anel-trelica-ouro18kt" },
  { id: "xp7wv1SkZa4", titulo: "Anel Cidades", vertical: true, peca: "anel-cidades" },
];

export const videosDaHome = () => videos.filter((v) => v.home);
export const videosDaProposta = () => videos.filter((v) => v.proposta === true);
export const videosExperimente = () => videos.filter((v) => v.proposta === "experimente");
export const videosDasJoias = () => videos.filter((v) => v.joias);
export const videosDaColecao = (slug: string) => videos.filter((v) => v.colecao === slug);
export const videosDaPeca = (slug: string) => videos.filter((v) => v.peca === slug);
