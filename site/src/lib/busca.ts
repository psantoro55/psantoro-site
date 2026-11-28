// Busca do cabeçalho: tipos e regras, sem dados (o índice vem de /busca/indice).
export type ItemBusca = {
  titulo: string;
  detalhe: string; // coleção · preço (ou "Coleção temática")
  href: string;
  imagem?: string;
  termos: string; // tudo o que pode ser buscado, sem acentos e em minúsculas
};

export const normalizar = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Todas as palavras digitadas precisam aparecer. Nome que começa com o texto vem primeiro,
 *  depois nome que contém, depois o resto (coleção, metal, pedra). */
export function buscar(indice: ItemBusca[], texto: string, limite = 12) {
  const consulta = normalizar(texto.trim());
  if (!consulta) return [];
  const palavras = consulta.split(/\s+/);
  return indice
    .filter((it) => palavras.every((p) => it.termos.includes(p)))
    .map((it) => {
      const nome = normalizar(it.titulo);
      const nota = nome.startsWith(consulta) ? 0 : palavras.every((p) => nome.includes(p)) ? 1 : 2;
      return { it, nota };
    })
    .sort((a, b) => a.nota - b.nota || a.it.titulo.localeCompare(b.it.titulo, "pt-BR"))
    .slice(0, limite)
    .map((r) => r.it);
}
