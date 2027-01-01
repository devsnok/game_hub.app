// Fundo animado leve: poucas partículas, 30 quadros por segundo, parado na biblioteca e em segundo plano
(()=>{
const c=document.createElement("canvas"),x=c.getContext("2d");
c.style.cssText="position:absolute;inset:0;width:100%;height:100%";
document.querySelector(".ambient").append(c);
const parado=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ponto=document.createElement("canvas");ponto.width=ponto.height=32;
const px=ponto.getContext("2d"),g=px.createRadialGradient(16,16,0,16,16,16);
g.addColorStop(0,"rgba(255,215,130,1)");g.addColorStop(.4,"rgba(255,206,112,.5)");g.addColorStop(1,"rgba(255,206,112,0)");
px.fillStyle=g;px.fillRect(0,0,32,32);
const pontos=Array.from({length:45},()=>({x:Math.random(),y:.66+Math.random()*.36,r:3+Math.random()**3*12,v:.004+Math.random()*.014}));
let w,h,antes=0;
function desenha(dt){
 x.clearRect(0,0,w,h);
 for(const p of pontos){
  p.y-=p.v*dt;if(p.y<.64)p.y=1.03;
  x.globalAlpha=Math.min(1,(p.y-.64)/.2)*.8;x.drawImage(ponto,p.x*w-p.r,p.y*h-p.r,p.r*2,p.r*2);
 }
}
function tamanho(){w=c.width=innerWidth;h=c.height=innerHeight;desenha(0)}
function quadro(t){
 requestAnimationFrame(quadro);
 if(t-antes<33||!$("libraryScreen").classList.contains("hidden"))return;
 desenha(Math.min((t-antes)/1000,.05));antes=t;
}
addEventListener("resize",tamanho);tamanho();if(!parado)requestAnimationFrame(quadro);
})();
