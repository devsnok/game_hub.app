// Abertura de cada console: toca telas/<nome>.mp4 (ps1 a ps5); se não houver vídeo, usa telas/<nome>.jpg.
// Clique, qualquer tecla ou o botão A pulam a abertura.
(()=>{
const d=el('<dialog id="tela" aria-label="Carregando"></dialog>');
const videos=["ps1","ps2","ps3","ps4","ps5"];
let abrindo=false,terminar=null,inicio=0;
const pular=()=>{if(performance.now()-inicio>600)terminar?.()};
d.oncancel=e=>{e.preventDefault();pular()};
d.onclick=pular;
addEventListener("keydown",e=>{if(!d.open)return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pular()},true);
const acaoAntes=acao;acao=a=>d.open?pular():acaoAntes(a);
const abrirBiblioteca=openLibrary;
const fim=()=>{clearTimeout(d.prazo);terminar=null;d.querySelector("video")?.pause();d.close();d.replaceChildren();abrindo=false;abrirBiblioteca();$("back").focus()};
const mostrar=nome=>{d.className=nome;inicio=performance.now();terminar=fim;if(!d.open)d.showModal()};
async function imagem(p){
 const img=await loads(`telas/${p.style}.jpg`);
 if(!img){if(d.open)return fim();abrindo=false;return abrirBiblioteca()}
 d.innerHTML=`<img src="${img.url}" alt="${p.name}"><span class="giro" role="status" aria-label="Carregando"></span>`;
 mostrar(p.style);d.prazo=setTimeout(fim,3000);
}
openLibrary=()=>{
 const p=platforms[platformIndex];
 if(abrindo)return;
 if(["switch","steam"].includes(p.style))return abrirBiblioteca();
 abrindo=true;
 if(!videos.includes(p.style))return imagem(p);
 const v=document.createElement("video");
 v.playsInline=true;v.preload="auto";v.muted=!soundOn;v.volume=.8;v.src=`telas/${p.style}.mp4`;
 let falhou=false;
 const falha=()=>{if(falhou||terminar===null)return;falhou=true;clearTimeout(d.prazo);imagem(p)};
 v.onended=fim;v.onerror=falha;
 d.replaceChildren(v);mostrar(p.style);
 d.prazo=setTimeout(fim,9000); // segurança, caso o vídeo trave
 v.play().catch(()=>{v.muted=true;v.play().catch(falha)});
};
})();
