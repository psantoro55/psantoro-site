"""Cria a estrutura de pastas para reunir as fotos das peças.

Lê a planilha do levantamento e cria uma pasta por peça, agrupada por coleção.
Pastas que já existem são mantidas (o script pode ser rodado de novo sem apagar nada).

Uso:  python ferramentas/criar_pastas_fotos.py
"""
import csv
import re
from pathlib import Path

from openpyxl import load_workbook

RAIZ = Path(__file__).resolve().parent.parent
PLANILHA = RAIZ / "levantamento" / "levantamento_site_atual.xlsx"
DESTINO = RAIZ / "Fotos para o site"
EXTRAS = ["_Ambientação", "_Vídeos", "_Não identificadas"]


def nome_de_pasta(texto):
    """Troca caracteres que o Windows não aceita em nomes de pasta."""
    t = re.sub(r'\s*:\s*', " - ", texto.strip())
    t = re.sub(r'[\\/*?"<>|]', "-", t)
    return re.sub(r"\s+", " ", t).strip(" .")


def main():
    ws = load_workbook(PLANILHA, read_only=True)["Produtos"]
    linhas = ws.iter_rows(values_only=True)
    cab = next(linhas)
    produtos = [dict(zip(cab, l)) for l in linhas]

    usados, indice = set(), []
    for p in sorted(produtos, key=lambda x: x["Nome"]):
        colecao = p.get("Coleção (detectada)") or "Sem coleção"
        base = DESTINO if p.get("Visível na loja") == "Sim" else DESTINO / "_Fora da loja atual"
        nome = nome_de_pasta(p["Nome"])
        pasta = base / colecao / nome
        if pasta in usados:  # nomes repetidos recebem o ID da peça
            pasta = base / colecao / f"{nome} ({p['ID']})"
        usados.add(pasta)
        pasta.mkdir(parents=True, exist_ok=True)
        indice.append({
            "Pasta": str(pasta.relative_to(DESTINO)),
            "ID": p["ID"],
            "Nome": p["Nome"],
            "Metal": p.get("Metal (detectado)") or "",
            "Tipo": p.get("Tipo (detectado)") or "",
            "URL atual": p["URL atual"],
        })

    for extra in EXTRAS:
        (DESTINO / extra).mkdir(parents=True, exist_ok=True)

    with open(DESTINO / "_indice_pastas.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=list(indice[0].keys()), delimiter=";")
        w.writeheader()
        w.writerows(indice)

    (DESTINO / "LEIA-ME.txt").write_text(
        "COMO USAR ESTA PASTA\n\n"
        "1. COPIE (não mova) as fotos de cada peça para a pasta com o nome dela.\n"
        "   Pode colocar todas as fotos, até as ruins: as melhores serão escolhidas pela qualidade.\n"
        "2. Fotos de uso, modelos, ateliê e editoriais: _Ambientação\n"
        "3. Vídeos: _Vídeos\n"
        "4. Fotos que você não souber de qual peça são: _Não identificadas\n"
        "5. Peça nova, que não tem pasta: crie uma pasta com o nome dela dentro da coleção.\n"
        "6. _Fora da loja atual: peças que existem no site atual, mas não estão à venda.\n\n"
        "O arquivo _indice_pastas.csv liga cada pasta à peça da planilha. Não é preciso editá-lo.\n",
        encoding="utf-8",
    )
    print(f"OK: {len(indice)} pastas de peças + {len(EXTRAS)} extras em {DESTINO}")


if __name__ == "__main__":
    main()
