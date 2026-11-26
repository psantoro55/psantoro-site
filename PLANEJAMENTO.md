# Planejamento — Novo e-commerce P. Santoro Joias

*Versão 3.1 — 24/11/2026 (plataforma definida: Nuvemshop; Fase 0 concluída; promoções, arredondamento em múltiplos de R$ 5 e fotos)*

## 1. Objetivo

Substituir o site atual (www.psantorojoias.com.br) por uma loja de aparência **refinada**, como as joias autorais que exibe, e **moderna**, como as peças criativas e originais, **com boa leitura e as fotos em primeiro plano**. A troca não pode custar vendas, posição no Google nem clientes.

## 2. Diagnóstico do site atual

| O que existe hoje | Problemas observados |
|---|---|
| Loja em plataforma brasileira hospedada, tema genérico ("charme_fitness") | Visual datado; rodapé "Copyright 2017" |
| Carrinho, preço à vista e parcelado (até 12x), frete Correios por CEP | **Sem Pix nem boleto** |
| Coleções (Astorya, CinétiKa, Línea_Leve, SOLAR, Conjuntos, Seleção 2025), Ouro 18k e Prata 925 | Pouca descrição técnica nas peças; fotos "meramente ilustrativas" |
| Ouro sob encomenda (10–18 dias úteis) | Página de frete fala em "pronta entrega" (contradição) |
| Blog, Vídeos, WhatsApp, Instagram, Facebook, YouTube | Erros de digitação ("WhatssApp", "Devoluçoes"); placeholder "Prezado(a) NOME" no formulário; pop-ups sobrepostos |
| Preços ajustados **um a um** | Trabalho manual a cada variação do preço dos metais |

## 3. Decisões tomadas

- **Arquitetura:** site próprio (visual sob medida) + **Nuvemshop** para catálogo, carrinho, checkout e pagamentos ("headless").
- **Pagamentos:** Pix, cartão parcelado e boleto pelo **Nuvem Pago**, sem taxa extra da plataforma por venda, mais orçamento via WhatsApp.
- **Catálogo:** 97 peças no site atual (81 à venda) → migração automatizada.
- **Prioridades:** Coleções Temáticas, Novos Lançamentos / Nova Coleção, Blog e vídeos, joia sob encomenda, SEO e Google Shopping, **reajuste de preços em massa**.
- **Manter do site atual:** divisão por metal (Ouro, Prata) e por tipo (Anel, Brinco, Pulseira, Pingente, Colar, Outros).
- **Lançamento:** 22/02/2027.

## 4. Diretrizes de design

**Estilo:** refinado (como as joias autorais) e moderno (como as peças criativas e originais), editorial, com muito espaço em branco (ou "espaço negro"), tipografia refinada e a foto sempre como protagonista.

**Identidade (Manual de Aplicação da Marca):**
- Cores principais: preto `#000000` e branco `#FFFFFF`. Apoio: cinza `#E4E4E4` e azul `#446992`.
- Fonte do site: **Lato**, que o manual indica para uso web. A Avenir, fonte principal da marca, exigiria a compra de uma licença web.
- Logo, símbolo e carimbo em versões positiva e negativa, prontos para fundo claro e escuro.

**Uso das assinaturas da marca:**
- **Símbolo + PSantoro:** marca institucional (cabeçalho, rodapé, título do site, embalagens), como no site atual.
- **Símbolo + Paulo Santoro:** a voz do autor, como assinatura de textos, vídeos, posts do blog e da página Nossa Proposta.

**Fundo escuro aprovado** como direção principal na primeira avaliação dos protótipos (24/11/2026).

**Referência visual:** heirest.com. Vale aproveitar: apresentação editorial, hero com frase de marca, faixa de confiança (design autoral, garantia, envio), blocos de "comece por uma categoria", journal/blog, galeria de clientes usando as peças e especificações técnicas claras.

**Mensagens de confiança:** destacar o **design autoral de Paulo Santoro**. Não usar "feito à mão" como afirmação geral, pois só algumas peças são de fato feitas à mão; essa informação vai apenas na página dessas peças. Os textos do site não detalham o processo de produção (desenho → modelagem 3D → fundição → ourives). O post do blog "Etapas: joias, do desenho à peça" é migrado como está.

**Regra obrigatória: nunca usar uma grade maciça de peças** (como a seção "New In: Toi et Moi Ring" da Heirest). No lugar dela:
- no máximo 2–3 peças por linha no computador e 1–2 no celular, com imagens grandes;
- listas de produtos intercaladas com blocos editoriais (foto de ambiente, texto da coleção, vídeo);
- carrosséis com cards amplos em vez de mosaicos densos;
- variações (ouro amarelo/branco, tamanhos) escolhidas dentro da página do produto, não repetidas na vitrine.

**Fundo: escuro ou claro?** Proposta híbrida, decidida com as fotos reais na Fase 1:
- **Fundo escuro** (grafite quase preto) nas páginas de marca: Home, Coleções Temáticas, Nova Coleção e Nossa Proposta. O preto já é cor oficial da marca, e o fundo escuro dá drama e exclusividade e realça o brilho do metal.
- **Fundo claro e quente** (off-white) no catálogo, nas páginas de produto, no checkout e nos textos longos (blog, ajuda). Ali o fundo claro facilita a comparação, mantém fiel a cor do ouro e da prata e deixa a leitura mais confortável.
- Na Fase 1 serão prototipadas as duas versões da página de produto, com fotos reais, para escolher.

## 5. Estrutura e navegação do novo site

**Menu principal**
1. **Nova Coleção** — página-vitrine da coleção mais recente, no formato de lançamento (história, universo visual, peças)
2. **Coleções Temáticas** — página dedicada a todas as coleções (CinétiKa, Línea_Leve, SOLAR, Seleção 2025…), cada uma com página editorial própria. **Astorya** é uma coleção futura, que hoje só existe em desenhos, alguns com nomes provisórios. Ela não entra à venda no lançamento, mas pode aparecer como **"Em breve"**, com os desenhos como prévia, e depois ocupar a aba Nova Coleção.
3. **Novos Lançamentos** — peças recém-lançadas, de qualquer coleção, em ordem cronológica
4. **Joias** — Ouro 18k / Prata 925 → Anel, Brinco, Pulseira, Pingente, Colar, Outros (filtros por metal, tipo, coleção e preço)
5. **Sob Encomenda**
6. **Nossa Proposta**
7. **Blog e Vídeos**

**Páginas de apoio**
- **Página de produto** — galeria com zoom e vídeo, coleção a que pertence (com link para a história), material, peso e medidas, guia de tamanhos, prazo ("sob encomenda: 10–18 dias úteis" ou "pronta entrega"), parcelamento e Pix, botão de WhatsApp
- **Sob Encomenda** — só peças do catálogo (sem estoque no momento ou com ajuste de tamanho); não há criação sob medida, todo desenho é autoral. Formulário (peça, metal, tamanho, observação) → WhatsApp
- **Ajuda** — como comprar, pagamento, frete, embalagem, trocas, cuidados com a joia, privacidade (LGPD)
- **Conta do cliente, carrinho e checkout** (Nuvemshop)

### Vídeos de peças ambientadas

Os vídeos de peças em uso (nas mãos, no corpo, segurando objetos, em locais interessantes) aparecem em quatro lugares:
1. **Home:** abertura com vídeo de impacto, mais uma faixa **"Joias em movimento"** com 3 a 6 vídeos curtos verticais, no estilo dos Reels. Cada vídeo tem o botão "Ver a peça".
2. **Página de produto:** o vídeo da peça entra na galeria, ao lado das fotos.
3. **Páginas de coleção:** vídeos intercalados com as peças, como blocos editoriais. Isso também evita a grade maciça.
4. **Página Vídeos** (menu Blog e Vídeos): galeria completa, filtrável por coleção e por peça.

**Regras para não pesar o site:** vídeos curtos (5 a 20 s), sem som e em repetição automática nas vitrines, comprimidos para web (~2–5 MB cada). Os vídeos só carregam quando aparecem na tela. Vídeos longos ou com som (entrevistas, processo) ficam no YouTube e são exibidos no site.

### Página "Nossa Proposta"
Além da história do designer Paulo Santoro, a página apresenta o **conceito de Coleções Temáticas** como o grande diferencial da marca, adaptado da landing page "Sessão Estratégica de Negócio" para falar com o cliente final:
- **Ideia central:** peças soltas, sem ligação entre si, viram só produto. Uma coleção temática dá a cada joia significado, identidade e pertencimento, que é o que o cliente sofisticado realmente compra.
- **Como nasce uma coleção P. Santoro:** Tema → Universo (cores, ambiente, estética) → Design e curadoria → Narrativa de cada peça → Apresentação.
- **O que isso significa para o cliente:** a joia tem uma história para contar e não é uma peça genérica de vitrine.
- Cada coleção citada leva à sua página temática.

*Texto final a ser escrito na Fase 2 e aprovado por você.*

## 6. Reajuste de preços em massa (nova funcionalidade)

**Problema:** quando o preço do ouro ou da prata muda, hoje é preciso reajustar peça por peça.

**Solução:** uma tela administrativa simples, protegida por senha, no próprio site:
1. Você escolhe **metal** (Ouro ou Prata), e opcionalmente tipo ou coleção, e o **percentual** (ex.: +8% ou −3%).
2. O sistema mostra uma **prévia** com o preço atual e o novo preço de cada peça, já arredondado **sempre para cima, até o próximo valor terminado em 0,00 ou 5,00** (múltiplo de R$ 5). Exemplos: R$ 1.231,40 → R$ 1.235,00; R$ 1.236,00 → R$ 1.240,00; R$ 27.712,00 → R$ 27.715,00. A regra vale também para reajustes negativos e preços promocionais.
3. Ao confirmar, todos os preços são atualizados de uma vez na Nuvemshop, incluindo o preço promocional, se houver. O parcelamento, o Pix e o Google Shopping acompanham automaticamente.
4. Cada reajuste fica registrado em um **histórico com opção de desfazer**.

**Como funciona por trás:** a API da Nuvemshop atualiza o preço de todas as variações de um produto numa só chamada. Para ~100 peças, o reajuste leva cerca de um minuto, respeitando o limite de pedidos da plataforma.

### Promoções com validade

Para promoções pontuais, por exemplo na troca de coleção:
1. Na mesma área administrativa, você escolhe as peças, o **preço promocional** (ou o % de desconto) e, se quiser, a **data de validade**.
2. **Com data:** a página da peça mostra o preço antigo riscado, o preço promocional e o aviso **"Preço promocional válido até dd/mm/aaaa"**. No dia seguinte à data, o site volta sozinho ao preço normal.
3. **Sem data:** a promoção continua valendo até você encerrá-la manualmente, e não aparece aviso de validade.
4. As peças em promoção também podem aparecer juntas numa vitrine "Promoções" (opcional).
5. O reajuste em massa também corrige o preço promocional das peças em promoção, com o mesmo arredondamento.

**Uma peça, vários metais:** a mesma peça pode existir em mais de um metal (ex.: Anel Contraste em ouro amarelo e em prata ou ouro branco). No novo site ela será **um único produto**, com a escolha do metal na página e o preço de cada versão. Por isso o **metal fica registrado em cada versão**, e o reajuste de "Ouro" altera só as versões em ouro. Hoje essas versões aparecem como produtos separados e às vezes em coleções diferentes: o Anel Contraste está na CinétiKa e na SOLAR. Isso será unificado na revisão da Fase 2.

**O que isso exige no banco de produtos:** cada peça terá campos estruturados de **metal** (Ouro 18k / Prata 925, por versão), **tipo**, **coleção** e, quando houver, **validade da promoção**, gravados como campos personalizados ("metafields") da Nuvemshop na migração (Fase 2). O reajuste é **somente por percentual** sobre o preço final atual, que já embute metal, design e margem. O peso do metal fica como campo opcional, preenchido quando houver.

## 7. Arquitetura

```
 Cliente ──► Site P. Santoro (Next.js, hospedado na Vercel)
               │  páginas, coleções, produto, blog, encomenda
               │  + área admin: reajuste de preços em massa
               │
               ├──► Nuvemshop Storefront API: catálogo, busca, cotação de frete,
               │        carrinho → checkout hospedado da Nuvemshop
               │        (Nuvem Pago: Pix, boleto, cartão 12x)
               ├──► Nuvemshop API de administração: preços em massa, campos
               │        personalizados (metal/tipo/coleção), migração de produtos
               ├──► Frete: Correios / Melhor Envio configurados na Nuvemshop
               ├──► Blog/Vídeos: blog da Nuvemshop (via API) ou CMS + YouTube
               └──► WhatsApp: botão por peça + formulário de encomenda
```

**Por que Nuvemshop:** não cobra taxa por venda com o Nuvem Pago. Na Shopify seriam 2% a mais por venda no Brasil, cerca de R$ 556 numa peça de R$ 27.790. Também aceita Pix, boleto e parcelamento de forma nativa e tem suporte em português.

**O que a documentação oficial confirma (nuvemshop.dev, 24/11/2026):**
- **Storefront API**, para o site próprio: catálogo, frete, carrinho e checkout hospedado. O site cria o carrinho e envia o cliente para o endereço de pagamento da Nuvemshop.
- **API de administração**: alteração de preço e preço promocional, campos personalizados em produtos, páginas e blog.
- **Acesso**: é preciso criar uma conta gratuita de parceiro Nuvemshop e um aplicativo próprio, instalado só na sua loja.

**Ponto de atenção:** a Storefront API precisa ser **habilitada para a loja**. Pela documentação, o token de servidor é obtido com o gerente de contas da Nuvemshop. Vou confirmar isso logo que a conta existir.
**Plano B**, se a habilitação não for possível: um tema da própria Nuvemshop totalmente personalizado com o design do projeto. O visual continua exclusivo; muda só a forma de construir.

**Tecnologias:** Next.js + TypeScript + Tailwind CSS; Python para scripts de migração e tratamento de fotos; Git para versionar (tudo já instalado).

## 8. Fases e cronograma estimado

Tempo estimado para construir o novo site, da preparação até o lançamento no ar.

| Fase | Entregas | Duração |
|---|---|---|
| **0. Preparação** ✅ | Ferramentas, base do projeto, levantamento do site atual, análise da marca, escolha da plataforma | concluída em 24/11/2026 |
| **0b. Conta Nuvemshop** | Criar a loja (teste) e a conta de parceiro; ativar a Storefront API; teste técnico de carrinho, checkout e preço em massa | até 04/12/2026 |
| **1. Identidade e design** | Paleta, tipografia, logo aplicada; protótipos de Home, Coleção Temática, Nova Coleção e Produto; **teste de fundo escuro × claro com fotos reais** | 1–2 semanas |
| **2. Catálogo, fotos e textos** | Revisar a planilha do levantamento (metal, tipo, coleção); **atualizar os preços, hoje defasados** (pode ser feito com a própria ferramenta de reajuste em massa, por metal); reunir e tratar as fotos (seção 13); escrever "Nossa Proposta" e os textos das coleções; importar na Nuvemshop | 2 semanas |
| **3. Desenvolvimento do site** | Next.js com todas as páginas da seção 5, integração com a Nuvemshop, versão mobile primeiro | 3–4 semanas |
| **4. Pagamentos, frete, encomenda e admin** | Nuvem Pago (Pix, boleto, cartão 12x), frete, fluxo sob encomenda + WhatsApp, **tela de reajuste de preços em massa e de promoções com validade** | 1–2 semanas |
| **5. SEO e marketing** | URLs amigáveis, títulos/descrições, dados estruturados de produto, sitemap, Google Merchant Center (Shopping), Meta Pixel, Google Analytics | 1 semana |
| **6. Testes** | Compras de teste em todos os meios de pagamento, reajuste de preços em ambiente de teste, celular/desktop, velocidade, acessibilidade, revisão ortográfica | 1 semana |
| **7. Migração e lançamento** | Redirecionamentos 301 de todas as URLs antigas, troca do DNS do domínio, acompanhamento por 30 dias; desligar a loja antiga só depois | 1 semana + 30 dias |

**Meta de lançamento: segunda-feira, 22/02/2027**, depois do Carnaval (6 a 9/02/2027). Começando em 30/11/2026, são 12 semanas. O prazo cabe no plano, mas fica justo, porque as festas de fim de ano tomam cerca de 2 semanas. Para não atrasar:

| Até | Marco |
|---|---|
| 04/12/2026 | Loja Nuvemshop criada, Storefront API ativada, teste técnico aprovado |
| 18/12/2026 | Design aprovado (Fase 1) |
| 22/12 a 03/01 | Recesso: menos aprovações; adianto programação e tratamento de fotos |
| 15/01/2027 | Catálogo e textos completos na Nuvemshop (Fase 2) |
| 05/02/2027 | Site completo, com pagamentos e reajuste de preços (Fases 3 a 5) |
| 10 a 19/02/2027 | Testes e ajustes finais (Fase 6) |
| 22/02/2027 | Lançamento; o site antigo fica ativo por mais 30 dias, como garantia |

## 9. Orçamento

- **Desenvolvimento:** feito nesta pasta, com o Claude; não há contratação de programador nem compra de software.

**A. Custos fixos mensais (estimativa; confirmar na página oficial de planos)**
- Nuvemshop: R$ 69 a R$ 449/mês, conforme o plano (definir na Fase 0b; a API e o volume de vendas influenciam a escolha)
- Hospedagem Vercel: gratuita no início (Pro ~US$ 20/mês, se necessário)
- Conta de parceiro Nuvemshop: gratuita
- Hospedagem de vídeos curtos: provavelmente gratuita no início; com muito tráfego, um serviço de vídeo custa ~US$ 1–10/mês (estimativa)
- Domínio: já pago hoje (renovação anual)

**B. Custos por venda (só quando vende)**
- Taxa da plataforma: **zero** com o Nuvem Pago
- Nuvem Pago: Pix ~0,99%; cartão ~3,29%–4,69% + R$ 0,35, conforme o plano e o prazo de recebimento, mais o custo do parcelamento sem juros
- Frete: pago por envio

**C. Custos únicos (opcionais)**
- **Fotografia profissional** das peças principais: o investimento que mais impacta as vendas (orçar com fotógrafo de joias)
- Licença web da fonte Avenir: opcional; o site usa a Lato, indicada pelo próprio manual da marca

**Aplicativos pagos:** nenhum é obrigatório. O reajuste de preços em massa será desenvolvido sob medida, sem app.

## 10. Riscos e cuidados

- **Storefront API não habilitada** → pedir a ativação logo após criar a loja; se não for possível, seguir com o plano B (tema Nuvemshop personalizado).
- **Perder posições no Google** → redirecionar (301) todas as URLs antigas, já mapeadas no levantamento.
- **Clientes e pedidos antigos** → exportar a base de clientes e o histórico da plataforma atual (respeitando a LGPD).
- **Qualidade das fotos** → a fotografia é o fator nº 1 de venda em joalheria. Se o fundo escuro for adotado, as fotos precisam ser produzidas ou recortadas para ele. O Google Shopping exige foto em fundo claro/neutro, então vale manter também uma versão em fundo claro.
- **Reajuste em massa errado** → sempre com prévia, confirmação, arredondamento e opção de desfazer.
- **Ticket alto (até ~R$ 45 mil)** → reforçar confiança: certificado SSL, selos modernos, garantia, certificado de autenticidade, política de trocas clara e WhatsApp.
- **Contrato da plataforma atual** → verificar fidelidade/aviso prévio antes do cancelamento.

## 11. O que preciso de você

1. **Criar a loja na Nuvemshop** (teste gratuito) e a **conta de parceiro** (gratuita); a criação das contas deve ser feita por você. Em seguida, pedir à Nuvemshop a ativação da Storefront API para a loja.
2. Verba disponível para fotografia profissional (se houver).
3. Acesso (ou exportação) ao painel da loja atual: clientes e pedidos.
4. Fotos das peças organizadas nesta pasta.
5. Revisar, na Fase 2, a planilha do levantamento (metal, tipo e coleção detectados automaticamente).

## 12. Resultados da Fase 0 (24/11/2026)

- **Ferramentas:** Python 3.13, Node.js 26 e Git 2.56 instalados; projeto Next.js criado em `site/` (página provisória com o logo; compilação testada); repositório Git iniciado.
- **Marca:** manual analisado (seção 4); logos copiados para `site/public/marca`.
- **Levantamento do site atual:** `levantamento/levantamento_site_atual.xlsx`, gerado por `ferramentas/levantamento_site.py`:
  - **97 produtos**: 81 à venda (63 em prata, 17 em ouro) e 16 fora das vitrines, sem preço.
  - Por tipo (à venda): 45 anéis, 18 brincos, 10 conjuntos, 6 pingentes, 1 pulseira e 1 outro.
  - Por coleção: CinétiKa 42, SOLAR 22, Astorya 19, Línea_Leve 12.
  - Preços de R$ 280 a R$ 45.350; de 1 a 7 fotos por peça. **Atenção:** os preços do site atual estão defasados e serão atualizados na Fase 2.
  - 20 categorias, 20 posts do blog e 12 páginas institucionais, com todas as URLs registradas para os redirecionamentos.
- **Plataforma:** Nuvemshop escolhida (seção 7).

## 13. Fotos e vídeos

**Origem das imagens, por ordem de preferência:**
1. **Fotos novas em fundo escuro**, editadas, como as de `H:\Fotos PS\Joias PS\Fundo editado` (Anel Contraste, Anel Lascivo, Anel Saturno, Brinco Marciano), sempre na versão **sem nome escrito**, porque o site mostra o nome como texto.
2. **Arquivos originais** no seu computador (`H:\Fotos PS\Joias PS`, 44 imagens hoje): têm mais resolução que as cópias publicadas no site.
3. **Fotos do site atual**, baixadas automaticamente (os endereços já estão na planilha): só para as peças que não tiverem as duas opções acima.

**Padrão desejado para cada foto:**
- resolução mínima de **2000 px** no lado maior, para o zoom ficar nítido (as novas têm de 750 a 1.150 px);
- **sem texto** sobre a imagem;
- fundo escuro consistente: hoje há couro, ardósia, azul-marinho e tecido; vale escolher 1 ou 2 fundos;
- versão em fundo claro para o Google Shopping (pode ser gerada por recorte).

**Organização das fotos (pasta única, com cópias, sem mexer nos originais):**
```
Fotos para o site/
  CinétiKa/ · SOLAR/ · Astorya/ · Línea_Leve/ · Sem coleção/
      Anel Saturno/          ← uma pasta por peça, com o nome igual ao da planilha
          (todas as fotos da peça, qualquer nome de arquivo)
  _Ambientação/              ← fotos de uso, modelos, editoriais, ateliê
  _Vídeos/
  _Não identificadas/        ← fotos que você não souber a que peça pertencem
```
A estrutura de pastas pode ser criada automaticamente a partir da planilha do levantamento; aí basta arrastar as fotos.

**Tratamento das fotos:**
- *Automático (feito aqui):* recorte e enquadramento padrão, redimensionamento, correção de brilho, contraste e cor, nitidez, remoção do fundo com troca por fundo uniforme (escuro ou claro), versão em fundo claro para o Google Shopping, e suavização ou remoção de sombras em fundos lisos.
- *Manual (retoque fino):* apoios, pinos ou massa encostados na peça, poeira, riscos e reflexos indesejados no metal. A remoção automática pode deixar defeitos visíveis num zoom. Faço um teste em algumas fotos; as que não ficarem perfeitas são marcadas para retoque no Photoshop ou com um retocador.

**Vídeos de peças:** o vídeo de uma peça específica vai **na pasta da peça**, junto com as fotos. Vídeos gerais, com várias peças ou de ambientação, vão em `_Vídeos`. Não é preciso enviar todos: uma pré-seleção dos melhores (ex.: 20 a 40) basta para o lançamento; os demais entram aos poucos, também nas redes sociais. A edição (corte do melhor trecho, enquadramento vertical, compressão) pode ser feita aqui.

**Vídeo institucional** (`WhatsApp Video 2026-11-23 at 15.44.56.mp4`, 2,6 MB): candidato ao fundo da Home ou da página Nossa Proposta. O arquivo veio do WhatsApp, que comprime muito; se existir, usar o original em alta qualidade.

## 14. Fase 1 — protótipos (em andamento, 24/11/2026)

Protótipos navegáveis no projeto `site/`, abertos com `npm run dev` (http://localhost:3000), com textos e preços provisórios:
- **Home** (fundo escuro): abertura com o vídeo institucional; manifesto das Coleções Temáticas; coleções em blocos grandes alternados; faixa "Joias em movimento"; destaques em composição assimétrica; Astorya "em breve"; faixa de confiança.
- **Página de coleção** (`/colecoes/cinetika`, `/solar`, `/linea-leve`, `/astorya`): abertura editorial numerada; peças em pares grande/pequena, intercaladas com citações; nada de grade densa.
- **Página de produto** (`/joias/anel-saturno`, etc.): botão flutuante **Fundo: Escuro | Claro** para comparar os dois fundos com as fotos reais.
- **Link para compartilhar:** https://psantoro-prototipo.vercel.app (Vercel, conta gratuita; não aparece no Google). Atualizado a cada nova publicação.
- Dados gerados por `ferramentas/exportar_prototipo.py`. As fotos novas colocadas em "Fotos para o site" entram automaticamente, como primeira imagem da peça, quando o script é rodado de novo.

## 15. Próximo passo

Você cria a loja e a conta de parceiro na Nuvemshop (seção 11, item 1). Enquanto isso, começo a **Fase 1**: protótipos de design com as cores, a fonte e o logo da marca e as fotos atuais das peças.
