// Biblioteca do Xbox em formato de painel: fileira de jogos quadrados e blocos grandes embaixo
(()=>{
const acoes=document.querySelector(".hero-actions");
for(const [texto,classe,aoClicar] of [["⌂ Consoles","bloco-consoles",()=>$("back").click()],["⚙ Configurações","bloco-config",()=>painel()]]){
 const b=document.createElement("button");b.type="button";b.className="so-xbox "+classe;b.textContent=texto;b.onclick=aoClicar;acoes.append(b);
}
const abrir=openLibrary;openLibrary=()=>{abrir();document.body.classList.toggle("xbox-lib",platforms[platformIndex].style==="xbox")};
const voltar=$("back").onclick;$("back").onclick=()=>{document.body.classList.remove("xbox-lib");voltar()};
})();
