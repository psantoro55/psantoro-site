"""Gera os dados dos protótipos (Fase 1) a partir da planilha do levantamento.

Saída: site/src/data/produtos.json  (somente peças à venda no site atual)
Fotos novas que existirem em "Fotos para o site" são copiadas para
site/public/prototipo e passam a ser a primeira imagem da peça.

Uso:  python ferramentas/exportar_prototipo.py
"""
import json
import re
import shutil
import subprocess
import tempfile
import unicodedata
from pathlib import Path

from openpyxl import load_workbook
from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
PLANILHA = RAIZ / "levantamento" / "levantamento_site_atual.xlsx"
PLANILHA_NOVAS = RAIZ / "levantamento" / "Peças novas.xlsx"  # peças que não existiam no site antigo
PLANILHA_PEDRAS = RAIZ / "levantamento" / "Pedras.xlsx"  # opções de pedra de cada peça
FOTOS = RAIZ / "Fotos para o site"
PUBLICO = RAIZ / "site" / "public" / "prototipo"
SAIDA = RAIZ / "site" / "src" / "data" / "produtos.json"
SAIDA_ASTORYA = RAIZ / "site" / "src" / "data" / "astorya.json"

# Astorya: pastas que só têm desenho (sem foto de peça pronta). Qualquer arquivo com
# "esboço" ou "desenho" no nome também conta como desenho.
PASTAS_DE_DESENHO = {"Anel (nome...)", "Anel Astorya", "Anel Cargueiro Estelar", "Anel Zodi-Aros"}
TITULOS = {"Anel (nome...)": "Anel, nome a definir", "Anel Zodi-Aros": "Anel Zodí-Aros"}
# Arquivos em public/prototipo que não vêm das pastas de fotos e nunca devem ser apagados
PRESERVAR: set[str] = set()
EXT_FOTO = {".jpg", ".jpeg", ".png", ".webp"}
EXT_VIDEO = {".mp4", ".mov", ".m4v"}
CLIPE_MAX_SEG = 30  # clipes da galeria: sem som, em repetição; mais que isso cansa
# Segundos a pular no começo de um clipe (introdução antes de a peça aparecer). Chave: nome do arquivo.
# Ao mudar um valor aqui, apague o clipe gerado em site/public/prototipo para ele ser refeito.
CORTE_INICIO = {"2 Saturno 15s.mp4": 2.0}


def slug(texto):
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def resumo(desc, nome):
    """Primeiras frases da descrição, sem o bloco técnico ("Detalhes:")."""
    texto = re.split(r"\bDetalhes\b:?", desc)[0]
    # Alguns textos não têm "Detalhes", e o bloco técnico começa direto numa linha com "Metal:" (Anel Cruzado)
    texto = re.split(r"\n[^\n]*\bMetal:", texto)[0]
    linhas = [l.strip() for l in texto.split("\n") if l.strip()]
    linhas = [l for l in linhas if l.replace("\xa0", " ").strip().lower() != nome.lower()]
    return " ".join(linhas)[:400]


LADO_MAXIMO = 1600  # px no lado maior: nítido em tela grande, leve para o site


# Fotos com lado maior abaixo disso ficam borradas na galeria grande: a ferramenta avisa.
LADO_MINIMO = 700
PEQUENAS = []


def preparar_foto(origem, destino_sem_ext):
    """Grava uma cópia reduzida da foto (o original fica intacto na pasta do Paulo).
    PNG com transparência continua PNG; o resto vira JPG. Só refaz se o original mudou."""
    with Image.open(origem) as im:
        transparente = im.mode in ("RGBA", "LA") or "transparency" in im.info
        destino = destino_sem_ext.with_suffix(".png" if transparente else ".jpg")
        if destino.exists() and destino.stat().st_mtime >= origem.stat().st_mtime:
            # Foto trocada mas com data antiga (copiada de outro lugar): a data não acusa,
            # então confere também o tamanho que a cópia deveria ter
            with Image.open(destino) as feita:
                if abs(max(feita.size) - min(max(im.size), LADO_MAXIMO)) <= 2:
                    return destino
        im = ImageOps.exif_transpose(im)
        im.thumbnail((LADO_MAXIMO, LADO_MAXIMO), Image.LANCZOS)
        if transparente:
            im.save(destino, optimize=True)
        else:
            im.convert("RGB").save(destino, quality=85, optimize=True, progressive=True)
    return destino


def achar_ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    base = Path.home() / "AppData" / "Local" / "Microsoft" / "WinGet" / "Packages"
    achados = sorted(base.glob("Gyan.FFmpeg*/*/bin/ffmpeg.exe")) if base.exists() else []
    return str(achados[-1]) if achados else None


FFMPEG = achar_ffmpeg()


def preparar_clipe(origem, destino_sem_ext):
    """Clipe leve para a galeria: sem som, até 720 px de largura, no máximo CLIPE_MAX_SEG
    segundos, e um quadro .jpg ao lado (capa da miniatura). O original não é tocado."""
    destino = destino_sem_ext.with_suffix(".mp4")
    capa = destino.with_suffix(".jpg")
    if destino.exists() and capa.exists() and destino.stat().st_mtime >= origem.stat().st_mtime:
        return destino
    if not FFMPEG:
        print(f"  (sem ffmpeg: vídeo ignorado) {origem.name}")
        return None
    inicio = str(CORTE_INICIO.get(origem.name, 0))
    subprocess.run([FFMPEG, "-v", "error", "-y", "-ss", inicio, "-i", str(origem), "-t", str(CLIPE_MAX_SEG), "-an",
                    "-vf", "scale='min(720,iw)':-2", "-c:v", "libx264", "-preset", "slow", "-crf", "28",
                    "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(destino)], check=True)
    subprocess.run([FFMPEG, "-v", "error", "-y", "-ss", "1", "-i", str(destino), "-frames:v", "1",
                    "-q:v", "4", str(capa)], check=True)
    return destino


COLECOES = {"CinétiKa", "SOLAR", "Línea_Leve", "Astorya"}


def colecao_das_pastas():
    """Mapa 'pasta da peça' -> coleção, pela pasta-mãe em 'Fotos para o site'.
    A organização das pastas feita pelo Paulo vale mais que a coleção detectada na planilha."""
    mapa = {}
    for c in COLECOES:
        base = FOTOS / c
        if base.exists():
            for pasta in base.iterdir():
                if pasta.is_dir():
                    mapa[pasta.name] = c
    return mapa


def fotos_locais():
    """Mapa 'pasta da peça' -> lista de fotos encontradas em 'Fotos para o site'."""
    mapa = {}
    if not FOTOS.exists():
        return mapa
    for arq in FOTOS.rglob("*"):
        # Fora do site: pastas com "_" na frente e a subpasta "Pequenas", onde o Paulo guarda as
        # fotos pequenas/borradas para não perder a referência
        guardada = arq.parent.name.startswith("_") or arq.parent.name.strip().lower() == "pequenas"
        if arq.suffix.lower() in EXT_FOTO | EXT_VIDEO and not guardada:
            mapa.setdefault(arq.parent.name, []).append(arq)
    return mapa


# Nomes trocados por decisão do Paulo (25/11/2026). Vale para nome, texto e endereço da peça.
RENOMEAR = [("Buraco Negro (Black Hole)", "Black Hole"), ("Buraco Negro", "Black Hole")]
SLUGS = {"anel-buraco-negro-black-hole": "anel-black-hole"}


def renomear(texto):
    for velho, novo in RENOMEAR:
        texto = texto.replace(velho, novo)
    return texto


def abrir_planilha(caminho):
    """Lê uma cópia da planilha: funciona mesmo com o arquivo aberto no Excel.
    Vale o que estiver SALVO; alterações ainda não salvas no Excel não entram."""
    copia = Path(tempfile.gettempdir()) / f"ps-{caminho.name}"
    shutil.copyfile(caminho, copia)
    return load_workbook(copia, read_only=True, data_only=True)


def midia_da_pasta(s, arquivos):
    """Fotos reduzidas e clipes de uma pasta de peça, na ordem dos nomes dos arquivos.
    Devolve (fotos, clipes); posicao do clipe = lugar dele na galeria, contando fotos e clipes."""
    novas, clipes, bases = [], [], set()
    for arq in sorted(arquivos):
        # "Foto.jpg" e "Foto.jpeg" na mesma pasta: a segunda ganha "-2"
        base = f"{s}-{slug(arq.stem)}"
        n = 2
        while base in bases:
            base, n = f"{s}-{slug(arq.stem)}-{n}", n + 1
        bases.add(base)
        if arq.suffix.lower() in EXT_VIDEO:
            destino = preparar_clipe(arq, PUBLICO / base)
            if destino:
                clipes.append({"arquivo": f"/prototipo/{destino.name}", "posicao": len(novas) + len(clipes)})
            continue
        destino = preparar_foto(arq, PUBLICO / base)
        # Só avisa das que aparecem: a galeria mostra no máximo 7 quadros
        with Image.open(destino) as im:
            if max(im.size) < LADO_MINIMO and len(novas) + len(clipes) < 7:
                PEQUENAS.append(f"{arq.parent.parent.name} / {arq.parent.name} / {arq.name}   ({im.size[0]} x {im.size[1]} px)")
        novas.append(f"/prototipo/{destino.name}")
    return novas, clipes


def pecas_novas(locais, colecoes, usadas, slugs_existentes):
    """Peças que não existiam no site antigo, da planilha 'Peças novas.xlsx' (o Paulo preenche)."""
    if not PLANILHA_NOVAS.exists():
        return []
    ws = abrir_planilha(PLANILHA_NOVAS)["Peças novas"]
    linhas = ws.iter_rows(values_only=True)
    cab = next(linhas)
    saida = []
    for l in linhas:
        p = dict(zip(cab, l))
        nome = str(p.get("Nome") or "").strip()
        if not nome or not p.get("Preço (R$)"):
            continue
        s = slug(nome)
        if s in slugs_existentes:
            print(f"  (já existe no site antigo, ignorada na aba Peças novas) {nome}")
            continue
        usadas.add(nome)
        novas, clipes = midia_da_pasta(s, locais.get(nome, []))
        if not novas:
            print(f"  (sem foto na pasta '{nome}': a peça nova fica de fora até ter foto)")
            continue
        saida.append({
            "id": f"nova-{s}",
            "slug": s,
            "nome": nome,
            "preco": float(p["Preço (R$)"]),
            "metal": p.get("Metal") or "",
            "metalTexto": p.get("Metal (texto)") or "",
            "tipo": p.get("Tipo") or "Outros",
            "colecao": p.get("Coleção") or colecoes.get(nome) or "",
            "pedra": p.get("Pedra") or "",
            "prazo": p.get("Prazo de entrega") or "",
            "resumo": str(p.get("Descrição") or "").strip(),
            "fotoNova": True,
            "imagens": novas,
            "clipes": clipes,
        })
    print(f"Peças novas: {len(saida)} -> {[x['nome'] for x in saida]}")
    return saida


GRAFIA_PEDRA = {"onix": "Ônix", "ônix": "Ônix", "lapis-lazuli": "Lápis-lazúli", "lápis lazúli": "Lápis-lazúli", "lapis lazuli": "Lápis-lazúli", "perola": "Pérola", "madreperola": "Madrepérola"}


def sem_ano(nome):
    """Nome para casar as planilhas, sem ano solto (o Paulo tirou o "2023" do Anel Tocha em 01/12/2026)."""
    return re.sub(r"\s+(?:19|20)\d\d(?!\d)", "", str(nome)).strip()


def aplicar_pedras(saida):
    """Opções de pedra de cada peça, da planilha 'Pedras.xlsx' (o Paulo mantém).
    Peça que não está na planilha fica com o texto do site antigo, sem opções para escolher."""
    pedras = {}
    if PLANILHA_PEDRAS.exists():
        linhas = abrir_planilha(PLANILHA_PEDRAS)["Pedras"].iter_rows(values_only=True)
        cab = next(linhas)
        for l in linhas:
            r = dict(zip(cab, l))
            if r.get("Peça"):
                # Separadas por ";" ou "," (as duas formas aparecem na planilha); grafia padronizada
                brutas = re.split(r"[;,]", str(r.get("Pedras (opções)") or ""))
                opcoes = [GRAFIA_PEDRA.get(o.strip().lower(), o.strip()) for o in brutas if o.strip()]
                pedras[sem_ano(r["Peça"])] = (opcoes, str(r.get("Detalhe") or "").strip())
    for p in saida:
        if sem_ano(p["nome"]) in pedras:
            opcoes, detalhe = pedras[sem_ano(p["nome"])]
            p["pedras"] = opcoes
            p["pedra"] = (" ou ".join(opcoes) + (f", {detalhe}" if detalhe and opcoes else "")) if opcoes else ""
        else:
            p["pedras"] = []
    print(f"Pedras: {sum(1 for p in saida if len(p['pedras']) > 1)} peças com escolha de pedra")


def main():
    ws = abrir_planilha(PLANILHA)["Produtos"]
    linhas = ws.iter_rows(values_only=True)
    cab = next(linhas)
    produtos = [dict(zip(cab, l)) for l in linhas]
    locais = fotos_locais()
    colecoes = colecao_das_pastas()
    PUBLICO.mkdir(parents=True, exist_ok=True)

    saida = []
    usadas = set()
    for p in produtos:
        pasta = re.sub(r"\s*:\s*", " - ", p["Nome"]).strip(" .")
        # Peça escondida no site antigo entra se o Paulo pôs a pasta dela numa coleção, com fotos
        resgatada = bool(colecoes.get(pasta) and locais.get(pasta))
        if (p.get("Visível na loja") != "Sim" and not resgatada) or not p.get("Preço (R$)"):
            continue
        s = p["URL atual"].rstrip("/").split("/")[-1]
        s = SLUGS.get(s, s)
        imagens = [i for i in (p.get("Imagens") or "").split("\n") if i]
        usadas.add(pasta)
        usadas.add(renomear(pasta))
        # A pasta pode ter o nome da planilha ou o nome novo (ex.: "Anel Black Hole")
        novas, clipes = midia_da_pasta(s, {a for nome in (pasta, renomear(pasta)) for a in locais.get(nome, [])})
        desc = (p.get("Descrição") or "").replace("\xa0", " ")
        saida.append({
            "id": str(p["ID"]),
            "slug": s,
            "nome": renomear(p["Nome"].replace("\xa0", " ").strip()),
            "preco": p["Preço (R$)"],
            # O texto do metal manda: "Prata 925 ... também em ouro" ou "Prata com detalhe em ouro"
            # é peça de prata (a detecção antiga marcava como ouro e o site mostrava preço 14k)
            "metal": "Prata" if str(p.get("Metal (texto)") or "").strip().lower().startswith("prata") else (p.get("Metal (detectado)") or ""),
            "metalTexto": p.get("Metal (texto)") or "",
            "tipo": p.get("Tipo (detectado)") or "Outros",
            "colecao": colecoes.get(pasta) or colecoes.get(renomear(pasta)) or p.get("Coleção (detectada)") or "",
            "pedra": p.get("Pedra") or "",
            "prazo": p.get("Prazo de entrega") or "",
            "resumo": renomear(resumo(desc, p["Nome"])),
            "fotoNova": bool(novas),
            # Decisão do Paulo (29/11/2026): pasta com fotos manda sozinha. As do site antigo só entram
            # quando a pasta não tem foto, para não repetir a mesma imagem em resolução pior.
            "imagens": novas or imagens,
            # posicao: lugar do clipe na galeria, contando fotos e clipes da pasta na ordem dos nomes
            "clipes": clipes,
        })

    saida += pecas_novas(locais, colecoes, usadas, {p["slug"] for p in saida})
    aplicar_pedras(saida)

    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding="utf-8")
    # Lista para o Paulo trocar ou tirar da pasta (ou tirar o número, para irem para o fim da fila)
    aviso = RAIZ / "levantamento" / "Fotos pequenas.txt"
    linhas_aviso = [
        f"Fotos que aparecem na galeria mas são pequenas (lado maior abaixo de {LADO_MINIMO} px).",
        "Na moldura grande elas ficam borradas. Troque por uma maior ou tire da pasta.",
        "Lista refeita a cada vez que a ferramenta roda.",
        "",
        *sorted(PEQUENAS),
    ]
    aviso.write_text("\n".join(linhas_aviso) + "\n", encoding="utf-8")
    print(f"Fotos pequenas na galeria: {len(PEQUENAS)} (lista em {aviso.name})")
    print(f"OK: {len(saida)} peças, {sum(1 for x in saida if x['fotoNova'])} com foto nova -> {SAIDA}")

    astorya = exportar_astorya(usadas)
    limpar_sobras(saida, astorya)


def e_desenho(pasta, arq):
    n = slug(arq.stem)
    return pasta in PASTAS_DE_DESENHO or "esboco" in n or "desenho" in n


def exportar_astorya(usadas):
    """Pastas da Astorya que não são peças da planilha: desenhos (todos numa fileira)
    e peças já feitas, mostradas sem preço na página Nova Coleção."""
    desenhos, pecas = [], []
    base = FOTOS / "Astorya"
    for pasta in sorted(base.iterdir()) if base.exists() else []:
        if not pasta.is_dir():
            continue
        fotos = sorted(a for a in pasta.iterdir() if a.suffix.lower() in EXT_FOTO)
        nome = TITULOS.get(pasta.name, pasta.name)
        s = slug(nome)
        for arq in fotos:
            if e_desenho(pasta.name, arq):
                d = preparar_foto(arq, PUBLICO / f"astorya-desenho-{s}-{slug(arq.stem)}")
                desenhos.append({"titulo": nome, "arquivo": f"/prototipo/{d.name}"})
        reais = [a for a in fotos if not e_desenho(pasta.name, a)]
        if reais and pasta.name not in usadas:
            imgs = [preparar_foto(a, PUBLICO / f"astorya-{s}-{slug(a.stem)}") for a in reais]
            pecas.append({"nome": nome, "slug": s, "imagens": [f"/prototipo/{i.name}" for i in imgs]})
    # Zodí-Aros primeiro: é o desenho que tem vídeo ao lado
    desenhos.sort(key=lambda d: d["titulo"] != "Anel Zodí-Aros")
    dados = {"desenhos": desenhos, "pecas": pecas}
    SAIDA_ASTORYA.write_text(json.dumps(dados, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Astorya: {len(desenhos)} desenhos, {len(pecas)} peças fora da planilha -> {SAIDA_ASTORYA}")
    return dados


def limpar_sobras(saida, astorya):
    """Apaga cópias reduzidas que nenhuma peça usa mais (foto renomeada ou retirada da pasta).
    Só mexe em arquivos gerados por esta ferramenta; os originais do Paulo não são tocados."""
    em_uso = {i.rsplit("/", 1)[-1] for p in saida for i in p["imagens"] if i.startswith("/prototipo/")}
    em_uso |= {d["arquivo"].rsplit("/", 1)[-1] for d in astorya["desenhos"]}
    em_uso |= {i.rsplit("/", 1)[-1] for p in astorya["pecas"] for i in p["imagens"]}
    for p in saida:  # clipe e a capa .jpg gravada ao lado
        for c in p["clipes"]:
            nome = c["arquivo"].rsplit("/", 1)[-1]
            em_uso |= {nome, nome.rsplit(".", 1)[0] + ".jpg"}
    prefixos = tuple(f"{p['slug']}-" for p in saida) + ("astorya-",)
    apagadas = 0
    for arq in PUBLICO.iterdir():
        if (arq.is_file() and arq.suffix.lower() in EXT_FOTO | {".mp4"} and arq.name.startswith(prefixos)
                and arq.name not in em_uso and arq.name not in PRESERVAR):
            arq.unlink()
            apagadas += 1
    print(f"Limpeza: {apagadas} cópias sem uso apagadas")


if __name__ == "__main__":
    main()
