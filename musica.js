// Música de cada console: usa musicas/<console>.mp3 se existir; senão toca uma melodia própria
(()=>{
const temas={PS1:[220,"triangle",420,[0,7,12,15,14,7]],PS2:[147,"sine",700,[0,7,14,19,17,12]],PS3:[175,"sine",620,[0,4,11,14,16,7]],PS4:[196,"sine",520,[0,7,9,16,12,4]],PS5:[165,"sine",560,[0,12,7,19,16,14]],
XBOX:[131,"triangle",480,[0,3,7,10,12,7]],"XBOX 360":[156,"triangle",430,[0,7,10,14,12,3]],"XBOX ONE":[139,"sine",500,[0,5,7,12,17,7]],"XBOX SERIES":[123,"sine",600,[0,7,12,14,19,10]],SWITCH:[262,"triangle",300,[0,4,7,12,9,7]],STEAM:[185,"sine",540,[0,3,10,15,12,7]]};
let relogio,faixa,atual=null;
function parar(){clearInterval(relogio);faixa?.pause();faixa=null}
function sintese([base,onda,ms,notas]){
 if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();let i=0;
 relogio=setInterval(()=>{
  const t=ctx.currentTime,toca=(f,v,d)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=onda;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d)};
  toca(base*2**(notas[i%notas.length]/12)*2,.025,ms/400);
  if(i%notas.length===0)toca(base/2,.04,ms*notas.length/1000);i++;
 },ms);
}
function tocar(){
 parar();if(!atual||!soundOn)return;
 const a=faixa=new Audio(`musicas/${slug(atual)}.mp3`);a.loop=true;a.volume=.35;
 a.onerror=()=>{if(faixa===a)sintese(temas[atual])};a.play().catch(()=>{});
}
const abrir=openLibrary;openLibrary=()=>{abrir();atual=platforms[platformIndex].short;tocar()};
const voltar=$("back").onclick;$("back").onclick=()=>{voltar();atual=null;parar();renderConsoles()};
const som=$("soundToggle").onclick;$("soundToggle").onclick=()=>{som();tocar()};
$("playButton").addEventListener("click",parar);$("video").addEventListener("close",tocar);
})();
