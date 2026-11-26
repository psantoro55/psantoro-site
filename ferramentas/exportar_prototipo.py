"""Gera os dados dos protótipos (Fase 1) a partir da planilha do levantamento.

Saída: site/src/data/produtos.json  (somente peças à venda no site atual)
Fotos novas que existirem em "Fotos para o site" são copiadas para
site/public/prototipo e passam a ser a primeira imagem da peça.

Uso:  python ferramentas/exportar_prototipo.py
"""
import json
import re
import shutil
import unicodedata
from pathlib import Path

from openpyxl import load_workbook

RAIZ = Path(__file__).resolve().parent.parent
PLANILHA = RAIZ / "levantamento" / "levantamento_site_atual.xlsx"
FOTOS = RAIZ / "Fotos para o site"
PUBLICO = RAIZ / "site" / "public" / "prototipo"
SAIDA = RAIZ / "site" / "src" / "data" / "produtos.json"
EXT_FOTO = {".jpg", ".jpeg", ".png", ".webp"}


def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def resumo(desc, nome):
    """Primeiras frases da descrição, sem o bloco técnico ("Detalhes:")."""
    texto = re.split(r"\bDetalhes\b:?", desc)[0]
    linhas = [l.strip() for l in texto.split("\n") if l.strip()]
    linhas = [l for l in linhas if l.replace("\xa0", " ").strip().lower() != nome.lower()]
    return " ".join(linhas)[:400]


def fotos_locais():
    """Mapa 'pasta da peça' -> lista de fotos encontradas em 'Fotos para o site'."""
    mapa = {}
    if not FOTOS.exists():
        return mapa
    for arq in FOTOS.rglob("*"):
        if arq.suffix.lower() in EXT_FOTO and not arq.parent.name.startswith("_"):
            mapa.setdefault(arq.parent.name, []).append(arq)
    return mapa


# Nomes trocados por decisão do Paulo (25/11/2026). Vale para nome, texto e endereço da peça.
RENOMEAR = [("Buraco Negro (Black Hole)", "Black Hole"), ("Buraco Negro", "Black Hole")]
SLUGS = {"anel-buraco-negro-black-hole": "anel-black-hole"}


def renomear(texto):
    for velho, novo in RENOMEAR:
        texto = texto.replace(velho, novo)
    return texto


def main():
    ws = load_workbook(PLANILHA, read_only=True)["Produtos"]
    linhas = ws.iter_rows(values_only=True)
    cab = next(linhas)
    produtos = [dict(zip(cab, l)) for l in linhas]
    locais = fotos_locais()
    PUBLICO.mkdir(parents=True, exist_ok=True)

    saida = []
    for p in produtos:
        if p.get("Visível na loja") != "Sim" or not p.get("Preço (R$)"):
            continue
        s = p["URL atual"].rstrip("/").split("/")[-1]
        s = SLUGS.get(s, s)
        imagens = [i for i in (p.get("Imagens") or "").split("\n") if i]
        pasta = re.sub(r"\s*:\s*", " - ", p["Nome"]).strip(" .")
        novas = []
        for arq in sorted(locais.get(pasta, [])):
            destino = PUBLICO / f"{s}-{slug(arq.stem)}{arq.suffix.lower()}"
            shutil.copy2(arq, destino)
            novas.append(f"/prototipo/{destino.name}")
        desc = (p.get("Descrição") or "").replace("\xa0", " ")
        saida.append({
            "id": str(p["ID"]),
            "slug": s,
            "nome": renomear(p["Nome"].replace("\xa0", " ").strip()),
            "preco": p["Preço (R$)"],
            "metal": p.get("Metal (detectado)") or "",
            "metalTexto": p.get("Metal (texto)") or "",
            "tipo": p.get("Tipo (detectado)") or "Outros",
            "colecao": p.get("Coleção (detectada)") or "",
            "pedra": p.get("Pedra") or "",
            "prazo": p.get("Prazo de entrega") or "",
            "resumo": renomear(resumo(desc, p["Nome"])),
            "fotoNova": bool(novas),
            "imagens": novas + imagens,
        })

    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"OK: {len(saida)} peças, {sum(1 for x in saida if x['fotoNova'])} com foto nova -> {SAIDA}")


if __name__ == "__main__":
    main()
