"""Baixa fundos e logos do SteamGridDB para as pastas fundos/ e logos/.
Uso: python baixar_imagens.py SUA_CHAVE"""
import json, re, sys, unicodedata, urllib.parse, urllib.request
from pathlib import Path

if len(sys.argv) != 2:
    sys.exit(__doc__)
BASE = Path(__file__).parent

def baixar(url, chave=None):
    h = {"User-Agent": "GameHub/1.0"}
    if chave:
        h["Authorization"] = "Bearer " + chave
    with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=30) as r:
        return r.read()

def api(caminho):
    return json.loads(baixar("https://www.steamgriddb.com/api/v2/" + caminho, sys.argv[1]))["data"]

def slug(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t) if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")

def chave_nome(t):
    return slug(re.sub(r"\(\d{4}\)", "", t)).replace("-", "")

js = (BASE / "script.js").read_text(encoding="utf-8")
plataformas, _ = json.JSONDecoder().raw_decode(js, js.index("const platforms=") + len("const platforms="))
falhas = []
for p in plataformas:
    for g in p["games"]:
        nome = f"{slug(p['short'])}-{slug(g['title'])}"
        alvos = [(t, BASE / pasta / f"{nome}.{ext}") for t, pasta, ext in (("heroes", "fundos", "jpg"), ("logos", "logos", "png"))]
        if all(a.exists() for _, a in alvos):
            continue
        try:
            achados = api("search/autocomplete/" + urllib.parse.quote(g["title"], safe=""))
            jogo = next((j for j in achados if chave_nome(j["name"]) == chave_nome(g["title"])), None)
            if not jogo:
                falhas.append(f"{g['title']}: nome exato não encontrado")
                continue
            for tipo, arquivo in alvos:
                itens = api(f"{tipo}/game/{jogo['id']}")
                if arquivo.exists() or not itens:
                    continue
                arquivo.parent.mkdir(exist_ok=True)
                arquivo.write_bytes(baixar(itens[0]["url"]))
                print("ok", arquivo.name)
        except Exception as e:
            falhas.append(f"{g['title']}: {e}")
print("\nNão baixados:", *falhas, sep="\n")
