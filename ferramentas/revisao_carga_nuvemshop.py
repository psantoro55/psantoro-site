"""Planilha de revisão da carga de produtos na Nuvemshop.

Junta numa linha só a mesma joia que no site antigo existia duas vezes (prata e ouro),
com os preços por metal (14k = 77,5% do 18k, como no site) e as opções de cada peça.
O Paulo revisa e corrige; depois a planilha vira o arquivo de importação da Nuvemshop.

Uso: python -I ferramentas/revisao_carga_nuvemshop.py
"""
import json
import math
import re
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

RAIZ = Path(__file__).resolve().parent.parent
PRODUTOS = RAIZ / "site" / "src" / "data" / "produtos.json"
SAIDA = RAIZ / "levantamento" / "Carga Nuvemshop (revisão).xlsx"
FATOR_14K = 0.775  # igual a site/src/lib/precos.ts
TAMANHOS_ANEL = "P / M / G / GG"  # decisão do Paulo, 01/12/2026 (quadro em site/src/lib/tamanhos.ts)

# Sufixos que só dizem o metal: tirados para achar o "nome da joia"
SUFIXO_METAL = re.compile(r"\s*(?:[-,]\s*)?(?:em\s+)?ouro\s*(?:branco|18\s*kt?)\s*$", re.I)
# Casos que o nome sozinho não resolve
NOME_MANUAL = {
    "Anel Tocha 2023, em Ouro Branco": "Anel Tocha",
    "Crucifixo: Fusão (masculino)": "Crucifixo Fusão, masculino",
    "Crucifixo: Fusão (tamanho Feminino)": "Crucifixo Fusão, feminino",
    "Crucifixo: Fusão - versão em prata, tam. masculino": "Crucifixo Fusão, masculino",
    "Crucifixo: Fusão, versão em prata - tam. feminino": "Crucifixo Fusão, feminino",
}


def paraCima5(v):
    return math.ceil(v / 5) * 5


def nome_da_joia(nome):
    if nome in NOME_MANUAL:
        return NOME_MANUAL[nome]
    return re.sub(r"\s+", " ", SUFIXO_METAL.sub("", nome)).strip(" -,")


def main():
    pecas = json.loads(PRODUTOS.read_text(encoding="utf-8"))
    joias = {}
    for p in pecas:
        joias.setdefault(nome_da_joia(p["nome"]), []).append(p)

    linhas = []
    for nome, grupo in joias.items():
        prata = next((p for p in grupo if p["metal"] == "Prata"), None)
        ouro = next((p for p in grupo if p["metal"] == "Ouro"), None)
        base = prata or ouro
        # Decisões do Paulo em 01/12/2026 viram nota (sem amarelo); amarelo fica só para dúvida nova
        obs = []
        if ouro and re.search(r"branco", ouro["nome"] + ouro["metalTexto"], re.I):
            obs.append("Decidido: o ouro é OURO BRANCO (opções 'Ouro branco 18k' e 'Ouro branco 14k')")
        if prata and not ouro and re.search(r"ouro", prata["metalTexto"], re.I):
            obs.append("Decidido: só prata; o texto cita o detalhe em ouro 14k")
        if base["colecao"] == "Astorya":
            obs.append("Decidido: Astorya fica fora da loja até o lançamento")
        if len(grupo) > 2:
            obs.append(f"{len(grupo)} peças com o mesmo nome: conferir")
        pedras = sorted({x for p in grupo for x in p["pedras"]})
        linhas.append({
            "Produto (nome na loja)": nome,
            "Coleção": base["colecao"],
            "Tipo": base["tipo"],
            "Prata 925 (R$)": prata["preco"] if prata else None,
            "Ouro 18k (R$)": ouro["preco"] if ouro else None,
            "Ouro 14k (R$)": paraCima5(ouro["preco"] * FATOR_14K) if ouro else None,
            "Tamanhos": TAMANHOS_ANEL if base["tipo"] == "Anel" else "",
            "Pedras (opções)": "; ".join(pedras),
            "Vai para a loja?": "Não (Astorya)" if base["colecao"] == "Astorya" else "Sim",
            "Peças do site juntadas": "\n".join(p["nome"] for p in grupo),
            "Observações": "\n".join(obs),
        })
    linhas.sort(key=lambda l: (l["Coleção"], l["Tipo"], l["Produto (nome na loja)"]))

    wb = Workbook()
    ws = wb.active
    ws.title = "Produtos"
    cab = list(linhas[0])
    ws.append(cab)
    for l in linhas:
        ws.append([l[c] for c in cab])
    larguras = [34, 12, 11, 14, 14, 14, 20, 30, 16, 44, 46]
    for i, w in enumerate(larguras, 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor="333333")
        c.alignment = Alignment(wrap_text=True, vertical="center")
    for linha in ws.iter_rows(min_row=2):
        for c in linha:
            c.alignment = Alignment(wrap_text=True, vertical="top")
            if isinstance(c.value, (int, float)):
                c.number_format = '#,##0.00'
        if linha[10].value and "Decidido" not in str(linha[10].value):
            linha[10].fill = PatternFill("solid", fgColor="FFF2CC")
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = ws.dimensions

    leia = wb.create_sheet("Como usar")
    for t in [
        "Revisão da carga de produtos para a Nuvemshop (gerada pelo Claude a partir do site protótipo).",
        "",
        "Cada linha é UMA joia na loja. Quando a mesma joia existia em prata e em ouro no site antigo,",
        "as duas viraram uma linha só, com o metal como opção (coluna 'Peças do site juntadas').",
        "",
        "Preços: prata e ouro 18k são os do site (decisão de 30/11/2026). Ouro 14k = 77,5% do 18k,",
        "arredondado para cima ao múltiplo de R$ 5. Pode corrigir qualquer preço direto na célula.",
        "",
        "Observações em amarelo: pontos para você decidir.",
        "Tamanhos de anel: P / M / G / GG (quadro do site antigo, também na página Guia de tamanhos).",
        "Decidido em 01/12/2026: ouro branco vira opção; Tocha sem '2023' (junta prata e ouro branco);",
        "Fé e Paralelo só prata; Cruzado só prata, com detalhe em ouro 14k; Astorya fora da loja por ora.",
        "Pedras: não mudam o preço (uma opção para o cliente escolher).",
        "",
        "Pode editar nomes, preços, 'Vai para a loja?' e observações. Depois me avise:",
        "eu transformo esta planilha no arquivo de importação da Nuvemshop.",
    ]:
        leia.append([t])
    leia.column_dimensions["A"].width = 100
    wb.save(SAIDA)

    juntadas = sum(1 for l in linhas if "\n" in l["Peças do site juntadas"])
    print(f"{len(pecas)} peças do site -> {len(linhas)} produtos ({juntadas} juntando prata e ouro)")
    for l in linhas:
        if "\n" in l["Peças do site juntadas"]:
            print("  ", l["Produto (nome na loja)"], "<-", l["Peças do site juntadas"].replace("\n", " + "))
    print(f"Com observação: {sum(1 for l in linhas if l['Observações'])}")
    print("->", SAIDA)


if __name__ == "__main__":
    main()
