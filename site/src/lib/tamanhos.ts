// Tamanhos de anel, do site antigo (quadros enviados pelo Paulo em 01/12/2026).
// O cliente escolhe P, M, G ou GG; cada faixa corresponde a alguns aros da aneleira tradicional.

/** Faixas que o cliente escolhe na página da peça. Medida "no nó do dedo", em cm. */
export const FAIXAS_ANEL = [
  { tamanho: "P", dedo: "5,1 a 5,4 cm", aros: "11 a 14" },
  { tamanho: "M", dedo: "5,5 a 5,8 cm", aros: "15 a 18" },
  // Corrigido em 01/12/2026 pela tabela da fita (6,1 cm = aro 21; 6,5 cm = aro 25)
  { tamanho: "G", dedo: "5,9 a 6,1 cm", aros: "19 a 21" },
  { tamanho: "GG", dedo: "6,2 a 6,5 cm", aros: "22 a 25" },
];

/** Tabela completa da aneleira: aro, diâmetro (cm) e medida da fita (cm). */
export const AROS: { aro: number; diametro: string; fita: string }[] = [
  [10, "1,48", "5,00"], [11, "1,52", "5,10"], [12, "1,55", "5,20"], [13, "1,58", "5,30"],
  [14, "1,62", "5,40"], [15, "1,65", "5,50"], [16, "1,68", "5,60"], [17, "1,72", "5,70"],
  [18, "1,75", "5,80"], [19, "1,78", "5,90"], [20, "1,82", "6,00"], [21, "1,85", "6,10"],
  [22, "1,88", "6,20"], [23, "1,92", "6,30"], [24, "1,95", "6,40"], [25, "1,99", "6,50"],
  [26, "2,02", "6,60"], [27, "2,05", "6,70"], [28, "2,08", "6,80"], [29, "2,12", "6,90"],
  [30, "2,15", "7,00"], [31, "2,18", "7,10"], [32, "2,22", "7,20"], [33, "2,25", "7,30"],
  [34, "2,28", "7,40"], [35, "2,32", "7,50"],
].map(([aro, diametro, fita]) => ({ aro: aro as number, diametro: diametro as string, fita: fita as string }));
