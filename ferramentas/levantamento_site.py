"""Levantamento do site atual (www.psantorojoias.com.br).

Lê o sitemap, visita cada produto, categoria e artigo do blog e grava
uma planilha Excel com tudo o que precisa ser migrado para o novo site.

Uso:  python ferramentas/levantamento_site.py
Saída: levantamento/levantamento_site_atual.xlsx
"""
import re
import time
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from openpyxl import Workbook
from openpyxl.styles import Font
from openpyxl.utils import get_column_letter

BASE = "https://www.psantorojoias.com.br"
SAIDA = Path(__file__).resolve().parent.parent / "levantamento" / "levantamento_site_atual.xlsx"
PAUSA = 0.5  # segundos entre pedidos, para não sobrecarregar o site
sessao = requests.Session()
sessao.headers["User-Agent"] = "Mozilla/5.0 (levantamento de conteudo para migracao)"


COLECOES = ["Astorya", "CinétiKa", "Línea_Leve", "SOLAR"]


def normalizar_colecao(texto):
    t = (texto or "").lower().replace("í", "i").replace("é", "e")
    for c in COLECOES:
        if c.lower().replace("í", "i").replace("é", "e") in t:
            return c
    return ""


def baixar(url, tentativas=3):
    for n in range(tentativas):
        try:
            r = sessao.get(url, timeout=30)
            r.raise_for_status()
            break
        except requests.RequestException:
            if n == tentativas - 1:
                raise
            time.sleep(3)
    r.encoding = r.apparent_encoding
    time.sleep(PAUSA)
    return BeautifulSoup(r.text, "html.parser"), r.text


def meta(b, prop):
    m = b.find("meta", property=prop) or b.find("meta", attrs={"name": prop})
    return (m.get("content") or "").strip() if m else ""


def valor(texto):
    m = re.search(r"R\$\s*([\d\.]+,\d\d)", texto or "")
    return float(m.group(1).replace(".", "").replace(",", ".")) if m else None


def campo(rotulo, texto):
    m = re.search(rotulo + r"\s*:\s*(.+)", texto, re.I)
    return m.group(1).strip() if m else ""


def produto(url):
    b, html = baixar(url)
    nome = meta(b, "og:title").replace(" - PSantoro Joias", "").strip()
    caixa_preco = b.find(class_="product_info_price")
    preco_txt = caixa_preco.get_text(" ", strip=True) if caixa_preco else ""
    antigo = re.search(r"De\s*R\$\s*([\d\.]+,\d\d)", preco_txt)
    desc_el = b.find(class_="product_footer_description")
    desc = desc_el.get_text("\n", strip=True).replace("\xa0", " ") if desc_el else ""
    og_img = meta(b, "og:image")
    pid = re.search(r"/(\d+)-", og_img)
    imagens = []
    if pid:
        for caminho in re.findall(r"uploads/images/[^\"' )]+", html):
            if f"/{pid.group(1)}-" in caminho:
                u = f"{BASE}/{caminho}"
                if u not in imagens:
                    imagens.append(u)
    colecao = re.search(r"Cole[cç][aã]o\s+([^,\.\n]+)", desc)
    nome_min = nome.lower()
    tipo = next((t for k, t in [("anel", "Anel"), ("aneis", "Anel"), ("brinco", "Brinco"), ("pulseira", "Pulseira"),
                                ("pingente", "Pingente"), ("crucifixo", "Pingente"), ("colar", "Colar"),
                                ("gargantilha", "Colar"), ("conjunto", "Conjunto")] if k in nome_min), "Outros")
    metal_txt = campo("Metal", desc)
    metal = "Ouro" if re.search(r"ouro", metal_txt + " " + nome, re.I) else ("Prata" if re.search(r"prata", metal_txt + " " + desc, re.I) else "")
    return {
        "ID": pid.group(1) if pid else "",
        "Nome": nome,
        "URL atual": url,
        "Preço (R$)": valor(preco_txt.replace("De R$ " + (antigo.group(1) if antigo else "x"), "")),
        "Preço antigo (R$)": valor("R$ " + antigo.group(1)) if antigo else None,
        "Texto do preço": preco_txt,
        "Metal (detectado)": metal,
        "Tipo (detectado)": tipo,
        "Coleção (detectada)": normalizar_colecao(colecao.group(1) if colecao else desc),
        "Metal (texto)": metal_txt,
        "Pedra": campo("Pedra", desc),
        "Prazo de entrega": campo("Prazo de Entrega", desc),
        "Nº de imagens": len(imagens),
        "Imagens": "\n".join(imagens),
        "Descrição": desc,
    }


def categoria(url):
    """Lê a listagem principal da categoria, percorrendo todas as páginas (url/1, url/2...)."""
    b, _ = baixar(url)
    titulo = meta(b, "og:title").replace(" - PSantoro Joias", "").strip()
    links = []
    pagina = 1
    while True:
        novos = 0
        for item in b.select(".categories article.products_item"):
            a = item.find("a", href=re.compile("/produto/"))
            if not a:
                continue
            h = (a["href"] if a["href"].startswith("http") else BASE + a["href"]).split("#")[0]
            if h not in links:
                links.append(h)
                novos += 1
        tem_proxima = any(a.get("href", "").rstrip("/").endswith(f"/{pagina + 1}") for a in b.select("[class*=pag] a"))
        if not novos or not tem_proxima:
            break
        pagina += 1
        b, _ = baixar(f"{url}/{pagina}")
    return titulo, links


def artigo(url):
    b, _ = baixar(url)
    titulo = meta(b, "og:title").replace(" - PSantoro Joias", "").strip()
    data = meta(b, "article:published_time")
    return {"Título": titulo, "URL atual": url, "Publicado": data, "Imagem": meta(b, "og:image")}


def gravar_aba(wb, nome, linhas):
    ws = wb.create_sheet(nome)
    if not linhas:
        return
    cab = list(linhas[0].keys())
    ws.append(cab)
    for c in ws[1]:
        c.font = Font(bold=True)
    for l in linhas:
        ws.append([l.get(k) for k in cab])
    for i, k in enumerate(cab, 1):
        larg = min(60, max(len(str(k)), *(len(str(l.get(k) or "").split("\n")[0]) for l in linhas)) + 2)
        ws.column_dimensions[get_column_letter(i)].width = larg
    ws.freeze_panes = "B2"
    ws.auto_filter.ref = ws.dimensions


def main():
    xml = sessao.get(BASE + "/sitemap.xml", timeout=30).text
    urls = re.findall(r"<loc>(.*?)</loc>", xml)
    prods = [u for u in urls if "/produto/" in u]
    cats = [u for u in urls if "/produtos/" in u]
    arts = [u for u in urls if "/artigo/" in u]
    outras = [u for u in urls if u not in prods + cats + arts]

    produtos, erros = [], []
    for i, u in enumerate(prods, 1):
        print(f"produto {i}/{len(prods)}: {u}")
        try:
            produtos.append(produto(u))
        except Exception as e:  # registra e segue
            erros.append({"URL": u, "Erro": str(e)})

    for p in produtos:
        p["Categorias no site atual"] = ""
    por_url = {p["URL atual"]: p for p in produtos}
    categorias = []
    for u in cats:
        print("categoria:", u)
        try:
            titulo, links = categoria(u)
        except Exception as e:
            erros.append({"URL": u, "Erro": str(e)})
            continue
        categorias.append({"Categoria": titulo, "URL atual": u, "Nº de produtos": len(links),
                           "Produtos": "\n".join(por_url.get(l, {}).get("Nome", l) for l in links)})
        for l in links:
            if l in por_url:
                atual = por_url[l].get("Categorias no site atual", "")
                por_url[l]["Categorias no site atual"] = (atual + " | " if atual else "") + titulo

    # completa coleção, metal e tipo a partir das categorias do site atual
    mapa_tipo = {"Anéis": "Anel", "Brincos": "Brinco", "Pulseiras": "Pulseira", "Colares & outros": "Colar/Outros"}
    for p in produtos:
        cats_p = p.get("Categorias no site atual", "")
        if not p["Coleção (detectada)"]:
            p["Coleção (detectada)"] = normalizar_colecao(cats_p)
        if not p["Metal (detectado)"]:
            p["Metal (detectado)"] = "Ouro" if "Ouro" in cats_p else ("Prata" if "Prata" in cats_p else "")
        if p["Tipo (detectado)"] == "Outros":
            for k, t in mapa_tipo.items():
                if k in cats_p:
                    p["Tipo (detectado)"] = t

    for p in produtos:
        p["Visível na loja"] = "Sim" if p["Categorias no site atual"] else "Não (fora das vitrines)"

    artigos = []
    for u in arts:
        print("artigo:", u)
        try:
            artigos.append(artigo(u))
        except Exception as e:
            erros.append({"URL": u, "Erro": str(e)})

    paginas = [{"Página": u.replace(BASE, "") or "/", "URL atual": u} for u in outras]

    wb = Workbook()
    wb.remove(wb.active)
    gravar_aba(wb, "Produtos", produtos)
    gravar_aba(wb, "Categorias", categorias)
    gravar_aba(wb, "Blog", artigos)
    gravar_aba(wb, "Outras páginas", paginas)
    gravar_aba(wb, "Erros", erros)
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    wb.save(SAIDA)
    print(f"\nOK: {len(produtos)} produtos, {len(categorias)} categorias, {len(artigos)} artigos, "
          f"{len(paginas)} outras páginas, {len(erros)} erros -> {SAIDA}")


if __name__ == "__main__":
    main()
