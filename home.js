// Tela inicial: 11 plataformas, bloqueio por senha, menu de energia e controles virtuais
const el=(html)=>{document.body.insertAdjacentHTML("beforeend",html);return document.body.lastElementChild};
const ler=()=>{try{return JSON.parse(localStorage.getItem("gh-travas"))||{}}catch{return {}}};
const gravar=t=>{try{localStorage.setItem("gh-travas",JSON.stringify(t))}catch{}};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("");
renderConsoles=function(){
 const t=ler(),row=$("consoleRow"),gen={"XBOX 360":"360","XBOX ONE":"ONE","XBOX SERIES":"X|S"};
 const botao=(data,style,texto,nome,p)=>`<button class="console-choice" type="button" ${data} style="--n:${row.n++}"><span class="disc ${style}"><b>${texto}</b><img src="icons/${style}.png" alt="" onload="this.parentElement.classList.add('has-icon')" onerror="this.remove()">${p&&gen[p.short]?`<i>${gen[p.short]}</i>`:""}</span><small>${nome}</small>${p&&t[p.short]?'<u>🔒</u>':""}</button>`;
 const um=i=>botao(`data-i="${i}"`,platforms[i].style,platforms[i].short,platforms[i].name,platforms[i]);
 row.n=0;
 row.innerHTML=xboxGenMode?xboxIndices.map(um).join("")+botao("data-sair",'back-disc',"←","Voltar")
  :[0,1,2,3,4].map(um).join("")+botao("data-xbox","xbox","XBOX","Xbox")+[9,10].map(um).join("");
 const bs=[...row.children],marca=b=>bs.forEach(x=>x.classList.toggle("selected",x===b));
 bs.forEach(b=>{b.onmouseenter=b.onfocus=()=>marca(b);b.onclick=()=>{
  marca(b);beep(720);
  if("xbox" in b.dataset||"sair" in b.dataset){xboxGenMode="xbox" in b.dataset;renderConsoles();return}
  const i=+b.dataset.i,abrir=()=>{platformIndex=i;platforms[i].style==="steam"?loadAccount():openLibrary()};
  const s=ler()[platforms[i].short];s?pedirSenha(platforms[i].name,s,abrir,platforms[i].short):abrir();
 }});
 marca(bs[0]);
};
const teclas=[1,2,3,4,5,6,7,8,9,"Limpar",0,"⌫"].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("");
const cadeado=el(`<dialog id="cadeado" class="senha"><span class="selo"></span><h2></h2><select></select><div class="bolas"><i></i><i></i><i></i><i></i></div><p role="alert"></p><div class="teclado">${teclas}</div><button type="button" class="volta">○ Voltar</button></dialog>`);
const [icone,titulo,lista,aviso]=[".selo","h2","select","p"].map(q=>cadeado.querySelector(q));
let digitos="",enviar;
const bolas=()=>cadeado.querySelectorAll(".bolas i").forEach((b,i)=>b.classList.toggle("cheia",i<digitos.length));
async function digitar(k){
 if(k==="Limpar")digitos="";else if(k==="⌫")digitos=digitos.slice(0,-1);else if(digitos.length<4)digitos+=k;
 aviso.textContent="";bolas();beep(600);
 if(digitos.length===4){const h=await hash(digitos);digitos="";await enviar(h);bolas()}
}
cadeado.onclick=e=>{const k=e.target.dataset.k;if(k)digitar(k);else if(e.target.classList.contains("volta"))cadeado.close()};
cadeado.onkeydown=e=>{if(/^\d$/.test(e.key))digitar(e.key);else if(e.key==="Backspace")digitar("⌫")};
const retrato=()=>{const p=platforms.find(p=>p.short===lista.value),u=`icons/${p.style}.png`,im=new Image();icone.className="selo disc "+p.style;icone.style.backgroundImage="";icone.textContent=p.short;im.onload=()=>{icone.textContent="";icone.style.backgroundImage=`url(${u})`};im.src=u};
lista.onchange=retrato;
function abrirPainel(nome,plataforma,escolher,acaoSenha){
 lista.innerHTML=platforms.map(p=>`<option value="${p.short}">${p.name}${ler()[p.short]?" 🔒":""}</option>`).join("");
 lista.value=plataforma;lista.hidden=!escolher;titulo.textContent=nome;digitos="";aviso.textContent="";bolas();retrato();
 enviar=acaoSenha;cadeado.showModal();cadeado.querySelector("[data-k]").focus();
}
const pedirSenha=(nome,certo,abrir,plataforma)=>abrirPainel("Digite a senha",plataforma,false,h=>{if(h!==certo){aviso.textContent="Senha incorreta.";return}cadeado.close();abrir()});
function gerirTravas(){
 abrirPainel("Bloquear ou desbloquear","PS1",true,h=>{
  const t=ler(),k=lista.value;
  if(!t[k])t[k]=h;else if(t[k]===h)delete t[k];else{aviso.textContent="Senha incorreta.";return}
  gravar(t);cadeado.close();renderConsoles();toast(t[k]?"Plataforma bloqueada":"Bloqueio removido");
 });
}
const menu=el('<dialog id="menu" class="painel"><button>Voltar à tela inicial</button><button>Reiniciar interface</button><button>Desligar interface</button><button>Cancelar</button></dialog>');
const inicio=()=>{if(!$("libraryScreen").classList.contains("hidden"))$("back").click()};
[inicio,()=>location.reload(),()=>{inicio();$("off").classList.remove("hidden");$("off").focus()},()=>{}].forEach((f,i)=>menu.children[i].onclick=()=>{menu.close();f()});
$("power").onclick=()=>menu.showModal();
$("consoleScreen").insertAdjacentHTML("afterbegin",'<div class="canto"><button id="travas" aria-label="Bloqueios">🔒</button><time id="hora"></time></div><p class="marca">GAMEHUB</p>');
$("travas").onclick=gerirTravas;
const hora=()=>$("hora").textContent=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});hora();setInterval(hora,1000);
const naBiblioteca=()=>!$("libraryScreen").classList.contains("hidden");
function acao(a){
 if($("loading").open||!$("off").classList.contains("hidden")){if(a==="ok")$("off").click();return}
 const d=document.querySelector("dialog[open]"),tecla=key=>document.dispatchEvent(new KeyboardEvent("keydown",{key}));
 if(d){
  const f=[...d.querySelectorAll("button,select,input")].filter(x=>!x.hidden),i=f.indexOf(document.activeElement);
  if(a==="voltar")d.close();else if(a==="ok")(f[i]||f[0])?.click();else f[(i+(a==="ant"?-1:1)+f.length)%f.length]?.focus();
  return;
 }
 if(a==="ant")tecla("ArrowLeft");else if(a==="prox")tecla("ArrowRight");else if(a==="voltar")tecla("Escape");
 else if(a==="ok")(naBiblioteca()?$("playButton"):$("consoleRow").querySelector(".selected"))?.click();
 else if(a==="inicio")inicio();else if(a==="menu")menu.showModal();else if(a==="som")$("soundToggle").click();else if(a==="opcoes"&&naBiblioteca())$("moreButton").click();
}
document.addEventListener("keydown",e=>{if(document.querySelector("#cadeado[open],#menu[open]"))e.stopImmediatePropagation()},true);
renderConsoles();

// Tela cheia, no estilo do modo Big Picture: botão ou tecla F
const botoesTela=[];
function telaCheia(){
 const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
 if(p)p.catch(()=>toast("O navegador não permitiu a tela cheia."));else toast("Este navegador não tem tela cheia.");
}
[[document.querySelector(".canto"),"afterbegin"],[$("soundToggle"),"beforebegin"]].forEach(([onde,pos])=>{
 const b=document.createElement("button");b.type="button";b.className="botao-tela";b.onclick=()=>{beep(700);telaCheia()};
 onde.insertAdjacentElement(pos,b);botoesTela.push(b);
});
const rotulo=()=>botoesTela.forEach(b=>b.textContent=document.fullscreenElement?"✕ Sair da tela cheia":"⛶ Tela cheia");
document.addEventListener("fullscreenchange",rotulo);rotulo();
document.addEventListener("keydown",e=>{if(e.key.toLowerCase()==="f"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.querySelector("dialog[open]"))telaCheia()});
