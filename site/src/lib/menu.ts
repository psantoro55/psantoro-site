// Menu do site, na ordem e na grafia decididas pelo Paulo (27/11/2026): nomes colados.
// `falado`: o mesmo nome, separado, para leitores de tela e para o título da página no Google.
export type ItemMenu = { rotulo: string; falado: string; href: string };

export const MENU: ItemMenu[] = [
  { rotulo: "Home", falado: "Home", href: "/" },
  // 01/12/2026: ConheçaColeções antes da Vitrine. Quem chega clica no 1º link, e a página das
  // coleções (fotos de tamanhos variados, vídeos) é a experiência diferente; a Vitrine é a grade.
  { rotulo: "ConheçaColeções", falado: "Conheça Coleções", href: "/colecoes" },
  { rotulo: "VitrineVirtual", falado: "Vitrine Virtual", href: "/joias" },
  { rotulo: "NossaProposta", falado: "Nossa Proposta", href: "/nossa-proposta" },
  { rotulo: "EmBreve…", falado: "Em breve", href: "/em-breve" },
  { rotulo: "SobEncomenda", falado: "Sob Encomenda", href: "/sob-encomenda" },
  // Blog&Vídeos volta ao menu quando a página tiver conteúdo.
];

export const SUA_CONTA: ItemMenu = { rotulo: "SuaConta", falado: "Sua Conta", href: "/sua-conta" };
export const SUA_SACOLA: ItemMenu = { rotulo: "SuaSacola", falado: "Sua Sacola", href: "/sacola" };

/** Título da aba do navegador: nome separado, que o Google lê melhor. */
export const titulo = (nome: string) => `${nome} · PSantoro Joias`;
