// Depoimentos de clientes (todos autorizados, segundo o Paulo). Originais em "Imagens depoimentos/"
// e transcrição em levantamento/depoimentos.md. Trechos fiéis; cortes marcados com "…".
// Só o primeiro nome; nomes de terceiros citados nas mensagens ficam de fora.

export type Depoimento = { texto: string; autor: string; origem: string; peca?: string };

// Clientes que compraram ou presentearam (cartões grandes)
export const depoimentos: Depoimento[] = [
  {
    texto:
      "Gostaria de ter filmado, pois por mais que eu diga você jamais vai ter noção do quanto ela adorou… Desde a embalagem, a apresentação, tanto capricho, cuidado, originalidade. E, por fim, a obra de arte propriamente dita.",
    autor: "Marcelo P.",
    origem: "WhatsApp",
    peca: "anel-perola-movel",
  },
  {
    texto:
      "Esta peça, autêntica obra de arte, me fez lembrar de um adolescente vidrado nas máquinas de fliperama da época, seguindo a bolinha pelos labirintos das canaletas…",
    autor: "Marcelo P.",
    origem: "WhatsApp",
    peca: "anel-perola-movel",
  },
  {
    texto: "Ela adorou. O curioso é que ela não percebeu a mobilidade da pérola a princípio. Depois que viu, achou ainda mais interessante.",
    autor: "André",
    origem: "WhatsApp",
    peca: "anel-perola-movel",
  },
  {
    texto: "Ficou tão lindo, que ela disse ter medo de usar… Linda peça. Acabamento incrível. Parabéns!",
    autor: "Marcelo C.",
    origem: "WhatsApp",
    peca: "anel-meridianos-ouro-branco", // Meridianos em ouro branco, com turmalina
  },
  {
    texto: "As meninas amaram tudo! Realmente estão lindas as peças, com acabamento impecável!",
    autor: "Neide",
    origem: "WhatsApp",
    peca: "brinco-egipcio",
  },
  {
    texto: "Estou escrevendo porque amei o anel que ganhei! Tomara que sua grife decole!",
    autor: "Mônica",
    origem: "WhatsApp",
  },
  { texto: "Amei meu anel e o bilhetinho.", autor: "Regina", origem: "WhatsApp" },
  { texto: "Peças maravilhosas! Tenho e uso sempre. Perfeitas!", autor: "Luísa", origem: "Instagram" },
];

// Comentários públicos nas redes (mural de frases curtas, sem nome)
export const destaqueRedes: Depoimento = {
  texto:
    "Você é um artista e não um simples fabricante de joias. Infelizmente poucos percebem isso, mas eu notei desde o primeiro vídeo que vi, cuidadosamente elaborado pra apresentar a criação.",
  autor: "",
  origem: "Instagram",
};

export const comentariosRedes: Depoimento[] = [
  { texto: "A PSantoro produz joias incríveis, com uma criatividade que nunca tinha visto antes.", autor: "", origem: "Instagram" },
  { texto: "Que trabalhoso o processo da criação! Por isso aprecio muito quem cria, ao invés de copiar. Arte!", autor: "", origem: "Instagram" },
  { texto: "Suas criações são geniais!", autor: "", origem: "Instagram" },
  { texto: "Absolutamente lindo seu trabalho, do jeito que gosto.", autor: "", origem: "Instagram" },
  { texto: "Suas joias são lindas e originais! Você é um grande artista!", autor: "", origem: "Facebook" },
  { texto: "São bastante modernos e diferentes dos que a gente vê por aí!", autor: "", origem: "Facebook" },
  { texto: "Joias para personalidades fortes e seguras.", autor: "", origem: "Facebook" },
  { texto: "Diferente, praticamente uma exclusividade.", autor: "", origem: "Facebook" },
  { texto: "Que espetáculo, Paulo!", autor: "", origem: "Facebook" },
];
