// Configurações, sons e inicialização real (requer gamehub.py)
const api=async(r,d={})=>{const x=await fetch("/api/"+r,{method:"POST",headers:{"X-GameHub":"1"},body:JSON.stringify(d)}),j=await x.json();if(!x.ok)throw Error(j.erro);return j};
const padrao=()=>({som:true,vol:60,tela:false,consoles:{},jogos:{}});
let conf=padrao(),servidor=false;
try{conf={...conf,...JSON.parse(localStorage.getItem("gh-config"))}}catch{}
const argsPadrao={PS1:"-batch -fullscreen -- {jogo}",PS2:"-batch -fullscreen -- {jogo}",PS3:"--no-gui {jogo}",XBOX:"-dvd_path {jogo}"};
const aplicar=()=>{soundOn=conf.som;$("soundToggle").textContent=soundOn?"♫ Som ligado":"♫ Som desligado"};
async function salvar(){try{localStorage.setItem("gh-config",JSON.stringify(conf))}catch{}if(servidor)await api("config",conf);aplicar()}
beep=(f=650,dur=.09)=>{if(!soundOn||!conf.vol)return;ctx??=new AudioContext();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=f;g.gain.setValueAtTime(conf.vol/1000,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+dur)};
const acorde=fs=>fs.forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90));
const alternar=$("soundToggle").onclick;$("soundToggle").onclick=()=>{alternar();conf.som=soundOn;salvar().catch(e=>toast(e.message))};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const gh=el('<dialog id="gh" class="painel"></dialog>');
const q=n=>gh.querySelector(`[name=${n}]`);
const campo=(t,n,v,extra="")=>`<label>${t}<input name="${n}" value="${esc(v)}" ${extra}></label>`;
const modos=(v,herdar)=>`<label>Modo<select name="modo">${(herdar?[["","Padrão do console"]]:[]).concat([["emu","Jogar pelo emulador"],["console","Jogar pelo console"]]).map(([k,t])=>`<option value="${k}" ${k===(v||"")?"selected":""}>${t}</option>`).join("")}</select></label>`;
const rodape='<p role="status"></p><button data-a="salvar">Salvar</button><button data-a="fechar">Voltar</button>';
let alvo;
function painel(jogo,sel){
 const p=platforms[platformIndex],g=jogo?p.games[gameIndex]:null,c=g?p.short:sel||p.short,e=conf.consoles[c]||{};
 alvo={c,g,key:g&&`${c}|${g.title}`};const j=g&&conf.jogos[alvo.key]||{};
 gh.innerHTML=(g?`<h2>${esc(g.title)}</h2>${campo("Arquivo do jogo","arquivo",j.arquivo)}<button data-a="arquivo">Procurar arquivo</button>${modos(j.modo,true)}<button data-a="emulador">Configurar emulador</button>`
 :`<h2>Configurações</h2><label>Console<select name="console">${platforms.map(x=>`<option value="${x.short}" ${x.short===c?"selected":""}>${x.name}</option>`).join("")}</select></label>${campo("Nome do emulador","nome",e.nome)}${campo("Executável","exe",e.exe)}<button data-a="exe">Procurar executável</button><button data-a="detect">Detectar</button>${campo("Argumentos","args",e.args??argsPadrao[c]??"{jogo}")}<button data-a="test">Testar</button>${modos(e.modo||"emu")}${campo("Volume dos efeitos","vol",conf.vol,'type="range" min="0" max="100" step="10"')}<label><input type="checkbox" name="som" ${conf.som?"checked":""}> Efeitos sonoros</label><label><input type="checkbox" name="tela" ${conf.tela?"checked":""}> Tela cheia no primeiro clique</label><p>Controle: direcional navega (←/→ ajusta listas), A confirma, B volta, Y opções do jogo, Start menu. Os botões dentro do jogo são configurados no próprio emulador.</p><button data-a="padrao">Restaurar padrões</button>`)+rodape+(servidor?"":"<p>Sem o servidor local: abra com <b>python gamehub.py</b> para detectar, testar e iniciar jogos.</p>");
 if(!gh.open){gh.showModal();acorde([520,780])}
}
function ler_(){
 if(alvo.g)conf.jogos[alvo.key]={arquivo:q("arquivo").value.trim().replace(/^"|"$/g,""),modo:q("modo").value};
 else{conf.consoles[alvo.c]={nome:q("nome").value,exe:q("exe").value.trim().replace(/^"|"$/g,""),args:q("args").value,modo:q("modo").value};conf.vol=+q("vol").value;conf.som=q("som").checked;conf.tela=q("tela").checked}
}
gh.onclick=async ev=>{const a=ev.target.dataset.a;if(!a)return;const diz=t=>gh.querySelector("[role=status]").textContent=t;beep(700);
 try{
  if(a==="fechar")return gh.close();
  if(a==="padrao"){if(ev.target.dataset.ok){conf=padrao();await salvar();painel(false,alvo.c)}else{ev.target.dataset.ok=1;ev.target.textContent="Confirmar: apagar tudo"}return}
  if(a==="arquivo"||a==="exe"){const r=await api("browse");if(r.path)q(a).value=r.path;return}
  if(a==="detect"){const r=await api("detect",{console:alvo.c});if(r.exe)q("exe").value=r.exe;return diz(r.exe?"Encontrado. Clique em Salvar.":"Não encontrado. Informe o caminho manualmente.")}
  ler_();await salvar();
  if(a==="emulador")return painel(false,alvo.c);
  if(a==="test")return diz((await api("test",{console:alvo.c})).msg);
  diz(servidor?"Salvo.":"Salvo neste navegador.");
 }catch(err){diz(err.message)}
};
gh.onchange=e=>{if(e.target.name==="console")painel(false,e.target.value)};
gh.onclose=()=>acorde([620,420]);
document.addEventListener("keydown",e=>{if(gh.open)e.stopImmediatePropagation()},true);
$("playButton").onclick=async()=>{
 const p=platforms[platformIndex],g=p.games[gameIndex],key=`${p.short}|${g.title}`,modo=conf.jogos[key]?.modo||conf.consoles[p.short]?.modo||"emu";
 if(modo==="console"){toast("Não há integração com o console físico. Inicie o jogo no aparelho.");return tocar()}
 if(!servidor){toast("Nada foi iniciado: abra com python gamehub.py. Mostrando a demonstração.");return playVideo()}
 try{const r=await api("launch",{console:p.short,key,app:g.app});acorde([440,660,880]);toast(r.msg)}catch(e){toast(e.message);painel(true);gh.querySelector("[role=status]").textContent=e.message;tocar()}
};
$("moreButton").onclick=()=>painel(true);
const engrenagem=document.querySelector('[aria-label="Configurações"]');engrenagem.onclick=()=>painel();
const item=document.createElement("button");item.textContent="Configurações";item.onclick=()=>{menu.close();painel()};menu.prepend(item);
const acaoBase=acao;acao=a=>{if(!document.hasFocus())return;const f=document.activeElement;
 if(gh.open&&(a==="ant"||a==="prox")&&f.type==="range"){f[a==="ant"?"stepDown":"stepUp"]();conf.vol=+f.value;return beep(600)}
 if(gh.open&&(a==="ant"||a==="prox")&&f.tagName==="SELECT"&&gamepadLateral()){f.selectedIndex=(f.selectedIndex+(a==="ant"?-1:1)+f.length)%f.length;f.dispatchEvent(new Event("change",{bubbles:true}));return q(f.name).focus()}
 beep(560,.04);acaoBase(a)};
const gamepadLateral=()=>{const b=[...navigator.getGamepads()].find(Boolean)?.buttons;return b?.[14].pressed||b?.[15].pressed};
addEventListener("pointerdown",()=>{if(conf.tela&&!document.fullscreenElement)telaCheia()},{once:true});
addEventListener("focus",()=>{if(naBiblioteca())tocar()});
api("config").then(c=>{servidor=true;if(c.consoles)conf={...padrao(),...c};aplicar();if(window.migrar){migrar();salvar()}}).catch(()=>aplicar());
// Steam: contas salvas neste computador e jogo pelo app oficial
const naSteam=()=>platforms[platformIndex].style==="steam";
const btContas=document.createElement("button");btContas.id="btGeradorConta";btContas.type="button";btContas.className="more";btContas.textContent="Contas Steam";btContas.hidden=true;$("retry").after(btContas);
const abrirAntes=openLibrary;openLibrary=()=>{abrirAntes();btContas.hidden=!naSteam()};
async function abrirSteam(app){
 if(servidor)return toast((await api("steam",{app})).msg);
 location.href=app?`steam://rungameid/${app}`:"steam://open/games";toast("Tentando abrir a Steam…");
}
btContas.onclick=async()=>{
 gh.innerHTML='<h2>Contas Steam</h2><div id="listaContas">Procurando…</div><p role="status"></p><button data-s="app">Abrir app da Steam</button><button data-a="fechar">Voltar</button>';
 if(!gh.open){gh.showModal();acorde([520,780])}
 const lista=$("listaContas");
 try{
  if(!servidor)throw Error("Para procurar contas, abra com python gamehub.py.");
  const {contas}=await api("contas");
  lista.innerHTML=contas.length?contas.map(c=>`<p><b>${esc(c.nome)}</b> (${esc(c.login)})${c.recente?" • usada por último":""}</p>`).join("")+"<p>Para trocar de conta, use o menu Steam &gt; Alterar conta no próprio app.</p>":"Nenhuma conta salva encontrada.";
 }catch(e){lista.textContent=e.message}
};
gh.addEventListener("click",e=>{if(e.target.dataset.s==="app"){beep(700);abrirSteam(0).catch(x=>toast(x.message))}});
const jogarAntes=$("playButton").onclick;
$("playButton").onclick=async()=>{
 if(!naSteam())return jogarAntes();
 const app=platforms[platformIndex].games[gameIndex].app;
 if(!app){toast("Este título não tem código da Steam cadastrado.");return tocar()}
 try{await abrirSteam(app);acorde([440,660,880])}catch(e){toast(e.message);tocar()}
};
