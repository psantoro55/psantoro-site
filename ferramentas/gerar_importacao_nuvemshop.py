"""Arquivo de importação de produtos para a Nuvemshop (CSV no formato do modelo baixado do painel).

Lê a planilha revisada pelo Paulo (nomes, preços, "Vai para a loja?") e completa com os dados do
site protótipo (endereço da página, descrição, pedras, prazo). Uma joia = um produto; cada
combinação de Metal x Tamanho x Pedra vira uma linha de variação, com o preço do metal.

Uso: python -I ferramentas/gerar_importacao_nuvemshop.py
"""
import csv
import html
import json
import re
from pathlib import Path

from openpyxl import load_workbook

RAIZ = Path(__file__).resolve().parent.parent
REVISAO = RAIZ / "levantamento" / "Carga Nuvemshop (revisão).xlsx"
PRODUTOS = RAIZ / "site" / "src" / "data" / "produtos.json"
MODELO = RAIZ / "produtos.csv"  # modelo baixado do painel (Produtos > Importar), só para as colunas
SAIDA = RAIZ / "levantamento" / "Nuvemshop - importar produtos.csv"

MARCA = "PSantoro Joias"
TAMANHOS = ["P", "M", "G", "GG"]  # igual a site/src/lib/tamanhos.ts
TIPO_PLURAL = {"Anel": "Anéis", "Brinco": "Brincos", "Conjunto": "Conjuntos", "Pingente": "Pingentes", "Pulseira": "Pulseiras"}
# Embalagem de envio (Paulo, 01/12/2026): caixa 7 x 12 x 18 cm (a mais usada, frete menor), 0,3 kg com a joia
PESO_KG, ALTURA, LARGURA, COMPRIMENTO = "0.30", "7", "12", "18"


def preco(v):
    return f"{float(v):.2f}"


def main():
    colunas = next(csv.reader(MODELO.open(encoding="utf-8-sig"), delimiter=";"))
    pecas = {p["nome"]: p for p in json.loads(PRODUTOS.read_text(encoding="utf-8"))}
    ws = load_workbook(REVISAO, data_only=True)["Produtos"]
    linhas_planilha = ws.iter_rows(values_only=True)
    cab = next(linhas_planilha)

    saida, resumo = [], []
    for valores in linhas_planilha:
        r = dict(zip(cab, valores))
        if not r.get("Produto (nome na loja)"):
            continue
        grupo = [pecas[n.strip()] for n in str(r["Peças do site juntadas"]).split("\n") if n.strip()]
        prata = next((p for p in grupo if p["metal"] == "Prata"), None)
        ouro = next((p for p in grupo if p["metal"] == "Ouro"), None)
        base = prata or ouro
        branco = bool(ouro and re.search("branco", ouro["nome"] + ouro["metalTexto"], re.I))
        nome_ouro = "Ouro branco" if branco else "Ouro"

        metais = []
        if r.get("Prata 925 (R$)"):
            metais.append(("Prata 925", r["Prata 925 (R$)"]))
        if r.get("Ouro 18k (R$)"):
            metais.append((f"{nome_ouro} 18k", r["Ouro 18k (R$)"]))
        if r.get("Ouro 14k (R$)"):
            metais.append((f"{nome_ouro} 14k", r["Ouro 14k (R$)"]))
        pedras = [x.strip() for x in str(r.get("Pedras (opções)") or "").split(";") if x.strip()]

        # Variações: só entram as que têm escolha (metal com 2+, pedra com 2+); tamanho em todo anel
        eixos = []
        if len(metais) > 1:
            eixos.append(("Metal", [m for m, _ in metais]))
        if base["tipo"] == "Anel":
            eixos.append(("Tamanho", TAMANHOS))
        if len(pedras) > 1:
            eixos.append(("Pedra", pedras))
        combinacoes = [[]]
        for nome_eixo, valores_eixo in eixos:
            combinacoes = [c + [(nome_eixo, v)] for c in combinacoes for v in valores_eixo]

        detalhes = [f"Metal: {' ou '.join(m for m, _ in metais)}"]
        if len(pedras) == 1:
            detalhes.append(f"Pedra: {pedras[0]}")
        if base.get("prazo"):
            detalhes.append(f"Prazo de produção: {base['prazo']}")
        detalhes.append(f"Coleção {base['colecao']}, design de Paulo Santoro")
        descricao = f"<p>{html.escape(base['resumo'])}</p><ul>" + "".join(f"<li>{html.escape(d)}</li>" for d in detalhes) + "</ul>"
        visivel = str(r.get("Vai para a loja?") or "").strip().lower().startswith("sim")

        for i, combo in enumerate(combinacoes):
            escolhido = dict(combo)
            valor = dict(metais).get(escolhido.get("Metal"), metais[0][1])
            linha = dict.fromkeys(colunas, "")
            linha["Identificador URL"] = base["slug"]
            for n, (nome_eixo, v) in enumerate(combo, 1):
                linha[f"Nome da variação {n}"] = nome_eixo
                linha[f"Valor da variação {n}"] = v
            linha.update({
                "Preço": preco(valor),
                "Peso (kg)": PESO_KG, "Altura (cm)": ALTURA, "Largura (cm)": LARGURA, "Comprimento (cm)": COMPRIMENTO,
                "Estoque": "",  # vazio = sem limite (peça feita após o pedido)
                "Frete gratis": "SIM",  # política: frete sempre grátis (25/11/2026)
                "Produto Físico": "SIM",
            })
            if i == 0:  # dados do produto só na primeira linha, como no modelo
                linha.update({
                    "Nome": r["Produto (nome na loja)"],
                    "Categorias": f"{TIPO_PLURAL.get(base['tipo'], base['tipo'])}, Coleções > {base['colecao']}",
                    "Exibir na loja": "SIM" if visivel else "NÃO",
                    "Descrição": descricao,
                    "Descrição para SEO": base["resumo"][:155],
                    "Marca": MARCA,
                    "Visibilidade": "Visível" if visivel else "Oculto",
                })
            saida.append(linha)
        resumo.append((r["Produto (nome na loja)"], len(combinacoes), visivel))

    with SAIDA.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=colunas, delimiter=";", quoting=csv.QUOTE_MINIMAL)
        w.writeheader()
        w.writerows(saida)

    print(f"{len(resumo)} produtos ({sum(1 for _, _, v in resumo if v)} visíveis), {len(saida)} linhas de variação")
    maior = max(resumo, key=lambda x: x[1])
    print(f"Mais variações: {maior[0]} ({maior[1]})")
    print("->", SAIDA)


if __name__ == "__main__":
    main()
