import json,os,re,shutil,subprocess,sys,glob,webbrowser
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
os.chdir(Path(__file__).parent)
CFG=Path("config.json"); HOSTS=("127.0.0.1:8777","localhost:8777")
NOMES={"PS1":"duckstation*","PS2":"pcsx2*","PS3":"rpcs3*","PS4":"shadps4*","XBOX":"xemu*","XBOX 360":"xenia*","STEAM":"steam"}
def cfg():
    try: return json.loads(CFG.read_text("utf-8"))
    except (OSError,ValueError): return {}
def detectar(c):
    p=NOMES.get(c)
    if not p: return ""
    w=shutil.which(p.rstrip("*"))
    if w: return w
    roots=[os.getenv(v) for v in ("ProgramFiles","ProgramFiles(x86)","LOCALAPPDATA")]+[str(Path.home()/d) for d in ("Downloads","Desktop","Documents","Applications")]+["/Applications"]
    for r in filter(None,roots):
        for sub in ("","*/"):
            for f in glob.glob(f"{r}/{sub}{p}"+(".exe" if os.name=="nt" else "")):
                if os.path.isfile(f) and os.access(f,os.X_OK): return f
    return ""
def abrir(exe,args=()):
    if not os.path.isfile(exe): raise ValueError("Executável não encontrado. Configure o emulador.")
    pr=subprocess.Popen([exe,*args],cwd=os.path.dirname(exe) or None)
    try: code=pr.wait(2)
    except subprocess.TimeoutExpired: return pr
    if code: raise ValueError(f"O programa fechou com erro (código {code}).")
    return pr
def pasta_steam():
    if os.name=="nt":
        try:
            import winreg
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER,r"Software\Valve\Steam") as k: return Path(winreg.QueryValueEx(k,"SteamPath")[0])
        except OSError: return None
    for d in (".steam/steam",".local/share/Steam","Library/Application Support/Steam"):
        if (Path.home()/d).is_dir(): return Path.home()/d
def contas():
    s=pasta_steam()
    if not s: raise ValueError("Steam não encontrada neste computador.")
    try: txt=(s/"config"/"loginusers.vdf").read_text("utf-8",errors="ignore")
    except OSError: raise ValueError("Nenhuma conta salva. Entre uma vez no app da Steam.")
    r=[]
    for bloco in re.findall(r'"\d{17}"\s*\{(.*?)\}',txt,re.S):
        v={k.lower():x for k,x in re.findall(r'"(\w+)"\s+"((?:\\.|[^"\\])*)"',bloco)}
        r.append({"nome":v.get("personaname",""),"login":v.get("accountname",""),"recente":v.get("mostrecent")=="1"})
    return r
def steam(url):
    if not pasta_steam(): raise ValueError("Steam não encontrada neste computador.")
    if os.name=="nt": os.startfile(url)
    else: subprocess.Popen(["open" if sys.platform=="darwin" else "xdg-open",url])
def api(rota,d):
    if rota=="minhas":
        f=Path("contas_jogos.json")
        if "contas" in d: f.write_text(json.dumps(d["contas"],ensure_ascii=False,indent=1),"utf-8")
        return {"contas":json.loads(f.read_text("utf-8")) if f.exists() else []}
    if rota=="contas": return {"contas":contas()}
    if rota=="steam":
        app=int(d.get("app") or 0)
        steam(f"steam://rungameid/{app}" if app else "steam://open/games")
        return {"msg":"Pedido enviado ao app da Steam."}
    c=cfg()
    if rota=="config":
        if "consoles" in d: CFG.write_text(json.dumps(d,ensure_ascii=False,indent=1),"utf-8"); return d
        return c
    if rota=="detect": return {"exe":detectar(d["console"])}
    if rota=="browse":
        code="import tkinter as t,tkinter.filedialog as f;r=t.Tk();r.withdraw();r.attributes('-topmost',1);print(f.askopenfilename())"
        return {"path":subprocess.run([sys.executable,"-c",code],capture_output=True,text=True).stdout.strip()}
    j=c.get("jogos",{}).get(d.get("key"),{}); co=c.get("consoles",{}).get(d.get("console"),{})
    e=c.get("emus",{}).get(d.get("emu") or j.get("emu") or co.get("emu"),{}); exe=e.get("exe","")
    if rota=="disco":
        r=[]
        for n,v in c.get("consoles",{}).items():
            p=v.get("pasta")
            if p and os.path.isdir(p):
                u=shutil.disk_usage(p); r.append(f"{n}: {u.free/1e9:.1f} GB livres de {u.total/1e9:.1f} GB")
        return {"linhas":r}
    if rota=="test":
        pr=abrir(exe)
        if pr.poll() is None: pr.terminate()
        return {"msg":"O programa abriu. Isso não testa BIOS, firmware nem jogos."}
    if rota=="launch":
        arq=j.get("arquivo","")
        if arq and not os.path.isabs(arq): arq=os.path.join(co.get("pasta",""),arq)
        app=str(int(d.get("app") or 0))
        if d["console"]=="STEAM" and not arq and app!="0": abrir(exe,["-applaunch",app]); return {"msg":"Pedido enviado à Steam."}
        if not os.path.exists(arq): raise ValueError("Arquivo do jogo não encontrado. Configure o jogo (•••).")
        t=[x.strip('"') for x in re.findall(r'"[^"]*"|\S+',j.get("args") or e.get("args") or "{jogo}")]
        if not any("{jogo}" in x for x in t): raise ValueError("Os argumentos precisam conter {jogo}.")
        abrir(exe,[x.replace("{jogo}",arq) for x in t]); return {"msg":"Jogo enviado ao emulador."}
    raise ValueError("Rota desconhecida.")
class H(SimpleHTTPRequestHandler):
    def send_head(self):
        if self.headers.get("Host") not in HOSTS or ".json" in self.path.lower(): return self.send_error(403)
        return super().send_head()
    def do_POST(self):
        if self.headers.get("Host") not in HOSTS or self.headers.get("X-GameHub")!="1": return self.send_error(403)
        try: s,r=200,api(self.path.removeprefix("/api/"),json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        except Exception as x: s,r=400,{"erro":str(x)}
        self.send_response(s); self.send_header("Content-Type","application/json"); self.end_headers(); self.wfile.write(json.dumps(r).encode())
srv=ThreadingHTTPServer(("127.0.0.1",8777),H)
if "--sem-navegador" not in sys.argv: webbrowser.open("http://127.0.0.1:8777")
srv.serve_forever()
