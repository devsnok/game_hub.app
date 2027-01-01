// Aviso para os jogos que ainda não têm link
function playVideo(){
 const g=platforms[platformIndex].games[gameIndex],box=$("videoBox");
 box.innerHTML='<div class="screen"><h2></h2><p role="status">Jogo sendo desenvolvido</p></div>';
 box.querySelector("h2").textContent=g.title;
 $("video").showModal();
}
$("video").onclose=()=>$("videoBox").replaceChildren();
