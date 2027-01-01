// Configurações em categorias (substitui o painel anterior)
const CATS=["Geral","Meus Consoles","Emuladores","Controles","Vídeo e imagem","Áudio","Armazenamento","Inicialização dos jogos","Avançado"];
const BASE={14:"ant",15:"prox",12:"ant",13:"prox",4:"ant",5:"prox",0:"ok",1:"voltar",9:"menu",16:"inicio",3:"opcoes"};
const NOME={ok:"Confirmar",voltar:"Voltar",opcoes:"Opções do jogo",menu:"Menu",inicio:"Início"};
let pag=[],capturando=false;
function migrar(){conf.emus??={};conf.mapas??={};conf.zona??=.5;
 for(const [c,v] of Object.entries(conf.consoles))if(v.exe){const id="e-"+c;conf.emus[id]={nome:v.nome||c,exe:v.exe,args:v.args};conf.consoles[c]={emu:id,modo:v.modo}}}
const pad=()=>[...navigator.getGamepads()].find(Boolean);
const tipo=g=>/054c|sony|dualsense|dualshock/i.test(g.id)?"PlayStation":/045e|xbox|xinput/i.test(g.id)?"Xbox":"Genérico";
const linha=(t,a,v="")=>`<button class="linha" data-a="${a}" data-v="${esc(v)}">${esc(t)}</button>`;
const escolha=(rot,n,v,ops)=>`<label>${rot}<select name="${n}">${ops.map(([k,t])=>`<option value="${esc(k)}" ${k===(v??"")?"selected":""}>${esc(t)}</option>`).join("")}</select></label>`;
const emus=vazio=>[["",vazio],...Object.entries(conf.emus).map(([k,e])=>[k,e.nome])];
const MODOS=[["emu","Jogar pelo emulador"],["console","Jogar pelo console"]];
function tela(){
 const [t,id]=pag.at(-1)||["raiz"];let h="",titulo=t,form=false;
 if(t==="raiz"){titulo="Configurações";h=CATS.map(c=>linha(c,"ir",c)).join("")}
 else if(t==="Meus Consoles")h=platforms.map(p=>linha(`${p.name} — ${p.style==="steam"?"app oficial":conf.emus[conf.consoles[p.short]?.emu]?.exe?"configurado":"não configurado"}`,"console",p.short)).join("");
 else if(t==="console"){const c=conf.consoles[id]||{};titulo=platforms.find(p=>p.short===id).name;form=true;
  h=escolha("Emulador","emu",c.emu,emus("Nenhum"))+campo("Pasta dos jogos","pasta",c.pasta)+escolha("Modo padrão","modo",c.modo||"emu",MODOS)+linha("Testar emulador","testar",c.emu)}
 else if(t==="Emuladores")h=Object.entries(conf.emus).map(([k,e])=>linha(e.nome,"emu",k)).join("")+linha("+ Adicionar emulador","novo")+platforms.filter(p=>p.style!=="steam").map(p=>linha("Detectar para "+p.name,"detectar",p.short)).join("");
 else if(t==="emu"){const e=conf.emus[id];titulo=e.nome;form=true;
  h=campo("Nome","nome",e.nome)+campo("Executável","exe",e.exe)+linha("Procurar executável","procurar","exe")+campo("Argumentos","args",e.args||"{jogo}")+campo("Pasta da BIOS (anotação; configure também no emulador)","bios",e.bios)+linha("Testar","testar",id)+linha("Remover emulador","remover",id)}
 else if(t==="jogo"){const j=conf.jogos[id]||{};titulo=id.split("|")[1];form=true;
  h=campo("Arquivo do jogo","arquivo",j.arquivo)+linha("Procurar arquivo","procurar","arquivo")+escolha("Modo","modo",j.modo,[["","Padrão do console"],...MODOS])+escolha("Emulador","emu",j.emu,emus("Padrão do console"))+campo("Argumentos próprios (opcional)","args",j.args)}
 else if(t==="Controles"){const g=pad();
  if(!g)h="<p>Nenhum controle detectado. Conecte e aperte um botão.</p>";
  else{const m=conf.mapas[tipo(g)]||BASE;h=`<p>${esc(g.id)} — perfil ${tipo(g)}</p>`+Object.entries(NOME).map(([a,n])=>linha(`${n}: botão ${Object.keys(m).find(k=>m[k]===a)??"—"}`,"mapear",a)).join("")+linha("Restaurar mapeamento","original")}
  form=true;h+=campo("Zona morta do analógico","zona",conf.zona,'type="range" min="0.2" max="0.9" step="0.1"')+"<p>Vale para os menus do GameHub. Dentro do jogo, remapeie no emulador.</p>"}
 else if(t==="Vídeo e imagem")h=`<p>Tela: ${screen.width}×${screen.height}. Resolução e proporção dos jogos são ajustadas no emulador.</p>`+linha("Alternar tela cheia","cheia");
 else if(t==="Áudio"){form=true;h=campo("Volume dos sons da interface","vol",conf.vol,'type="range" min="0" max="100" step="10"')+escolha("Sons","som",conf.som?"1":"0",[["1","Ligados"],["0","Desligados"]])}
 else if(t==="Armazenamento")h='<p id="disco">Consultando…</p>';
 else if(t==="Inicialização dos jogos")h="<p>Prioridade: jogo, depois console. Escolha o modo em cada console ou no botão ••• do jogo.</p>"+linha("Abrir Meus Consoles","ir","Meus Consoles");
 else if(t==="Geral"){form=true;h=escolha("Tela cheia no primeiro clique","tela",conf.tela?"1":"0",[["0","Não"],["1","Sim"]])}
 else h=linha("Restaurar todos os padrões","padrao");
 gh.innerHTML=`<h2>${esc(titulo)}</h2><div class="corpo">${h}<p role="status"></p>${form?linha("Salvar","salvar"):""}<button class="linha" data-a="${pag.length?"volta":"fechar"}">Voltar</button></div>`;
 if(!gh.open){gh.showModal();acorde([520,780])}
 gh.querySelector(".corpo button,.corpo select,.corpo input")?.focus();
 if(t==="Armazenamento")api("disco").then(r=>$("disco").textContent=r.linhas.join(" · ")||"Defina a pasta dos jogos em Meus Consoles.").catch(()=>$("disco").textContent="Abra com python gamehub.py.");
}
painel=(jogo,c)=>{migrar();const p=platforms[platformIndex];pag=jogo?[["jogo",`${p.short}|${p.games[gameIndex].title}`]]:c?[["Meus Consoles"],["console",c]]:[];tela()};
function ler_tela(){const [t,id]=pag.at(-1)||[],v={};gh.querySelectorAll(".corpo [name]").forEach(x=>v[x.name]=x.value.trim().replace(/^"|"$/g,""));
 if(t==="console")conf.consoles[id]=v;else if(t==="emu")conf.emus[id]=v;else if(t==="jogo")conf.jogos[id]=v;
 else{if("zona"in v)conf.zona=+v.zona;if("vol"in v){conf.vol=+v.vol;conf.som=v.som==="1"}if("tela"in v)conf.tela=v.tela==="1"}}
function mapear(a){const g=pad();if(!g)return;const k=tipo(g);capturando=true;let solto=false,novo=null;const fim=Date.now()+6000;
 gh.querySelector("[role=status]").textContent="Aperte o novo botão…";
 (function f(){const i=pad()?.buttons.findIndex(b=>b.pressed)??-1;
  if(i<0){if(novo!==null||Date.now()>fim){capturando=false;if(novo!==null){const m={...(conf.mapas[k]||BASE)},antigo=Object.keys(m).find(x=>m[x]===a),outra=m[novo];if(antigo!==undefined){delete m[antigo];if(outra)m[antigo]=outra}m[novo]=a;conf.mapas[k]=m;salvar()}return tela()}solto=true}
  else if(solto)novo=i;
  requestAnimationFrame(f)})()}
gh.onclick=async ev=>{const {a,v}=ev.target.dataset;if(!a)return;const diz=t=>gh.querySelector("[role=status]").textContent=t;beep(700);
 try{
  if(a==="fechar")return gh.close();
  if(a==="volta"){pag.pop();return tela()}
  if(a==="ir"){pag.push([v]);return tela()}
  if(a==="console"||a==="emu"){pag.push([a,v]);return tela()}
  if(a==="novo"){const id="e"+Date.now();conf.emus[id]={nome:"Novo emulador",exe:"",args:"{jogo}"};pag.push(["emu",id]);return tela()}
  if(a==="remover"){delete conf.emus[v];pag.pop();await salvar();return tela()}
  if(a==="detectar"){const r=await api("detect",{console:v});if(!r.exe)return diz("Não encontrado. Adicione manualmente.");const id="e-"+v;conf.emus[id]={nome:r.exe.split(/[\\/]/).pop(),exe:r.exe,args:argsPadrao[v]||"{jogo}"};conf.consoles[v]={...conf.consoles[v],emu:id};await salvar();return tela()}
  if(a==="procurar"){const r=await api("browse");if(r.path)gh.querySelector(`[name=${v}]`).value=r.path;return}
  if(a==="mapear")return mapear(v);
  if(a==="original"){delete conf.mapas[tipo(pad())];await salvar();return tela()}
  if(a==="cheia")return telaCheia();
  if(a==="padrao"){if(!ev.target.dataset.ok){ev.target.dataset.ok=1;ev.target.textContent="Confirmar: apagar tudo";return}conf=padrao();migrar();await salvar();return tela()}
  ler_tela();await salvar();
  if(a==="testar")return diz((await api("test",{emu:v||gh.querySelector("[name=emu]")?.value})).msg);
  diz(servidor?"Salvo.":"Salvo só neste navegador.");
 }catch(e){diz(e.message)}
};
gh.onchange=null;
const acaoConf=acao;acao=a=>{if(!capturando)acaoConf(a)};
addEventListener("keydown",e=>{if(!gh.open||!["ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();const f=[...gh.querySelectorAll("button,input,select")],i=f.indexOf(document.activeElement);f[(i+(e.key==="ArrowUp"?-1:1)+f.length)%f.length].focus();beep(560,.04)},true);
let eixo=0;(function analogico(){const g=pad();if(g){window.gpMapa=conf.mapas?.[tipo(g)]||BASE;const z=conf.zona||.5,[x,y]=g.axes,d=x>z||y>z?1:x<-z||y<-z?-1:0;if(d&&d!==eixo)acao(d>0?"prox":"ant");eixo=d}requestAnimationFrame(analogico)})();
