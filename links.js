// Links externos do botão Jogar. Para mudar um endereço, edite aqui.
const GTA="https://fiveplay.lol/";
const LINKS={
 "STEAM|Counter-Strike 2":"https://play-cs.com/pt/servers",
 "PS2|Grand Theft Auto III":GTA,
 "PS2|Grand Theft Auto: Vice City":GTA,
 "PS2|Grand Theft Auto: San Andreas":GTA,
 "PS3|Grand Theft Auto IV":GTA,
 "XBOX 360|Grand Theft Auto IV":GTA,
 "PS3|Grand Theft Auto V":GTA,
 "PS4|Grand Theft Auto V":GTA,
 "PS5|Grand Theft Auto V":GTA,
 "STEAM|Grand Theft Auto V":GTA, // PC
 "SWITCH|Super Mario Odyssey":"https://ubg365.github.io/super-mario-64/"
};
const linkDe=(p,g)=>g.title==="Minecraft"?"https://eaglercraft.com/login":LINKS[`${p.short}|${g.title}`];
// Adiciona os jogos que ainda não existem em cada console
const ANOS={"Grand Theft Auto III":[null,"Grand Theft Auto III"],"Grand Theft Auto: Vice City":[1546990,"Grand Theft Auto: Vice City"],"Grand Theft Auto IV":[12210,"Grand Theft Auto IV"],"Grand Theft Auto V":[271590,"Grand Theft Auto V"]};
for(const chave of Object.keys(LINKS)){
 const [short,title]=chave.split("|"),p=platforms.find(p=>p.short===short);
 if(!p||!ANOS[title]||p.games.some(g=>g.title===title))continue;
 const [app,wiki]=ANOS[title];
 p.games.push({title,genre:"Ação",mark:title.toUpperCase(),app,wiki});
}
// Outros jogos: [link, consoles, título, gênero, artigo da Wikipédia, app da Steam]
const C="https://classicgamezone.com/pt/games/",R=".gamingretro.online/";
const EXTRAS=[
["https://dragonballbt3.online/","PS2","Dragon Ball Z: Budokai Tenkaichi 3","Luta"],
["https://budokai2onlline.cc/","PS2","Dragon Ball Z: Budokai 2","Luta"],
["https://budokai1online.win/","PS2","Dragon Ball Z: Budokai","Luta","Dragon Ball Z: Budokai (video game)"],
["https://pes6.optijuegos.net/","PS2","PES 6","Esporte","Pro Evolution Soccer 6"],
["https://joncodeofficial.github.io/gta-vice-city-wasm/","PS2","Grand Theft Auto: Vice City","Ação"],
["https://srb2web.gvbvdxx.me/","STEAM","Sonic Robo Blast 2","Plataforma"],
["https://recompiledgames.com/skate-3-recompiled/",["PS3","XBOX 360"],"Skate 3","Esporte"],
["https://shar-wasm.cjoseph.workers.dev/?skipmovie","PS2","The Simpsons: Hit & Run","Ação"],
["https://defjam.lauta.site/","PS1","Def Jam: Fight for NY — The Takeover","Luta","Def Jam Fight for NY: The Takeover"],
["https://tekken.lauta.site/","PS1","Tekken: Dark Resurrection","Luta","Tekken 5: Dark Resurrection"],
[C+"crash-bandicoot","PS1","Crash Bandicoot","Plataforma","Crash Bandicoot (video game)"],
[C+"crash-bandicoot-2-cortex-strikes-back","PS1","Crash Bandicoot 2: Cortex Strikes Back","Plataforma"],
[C+"tekken","PS1","Tekken","Luta","Tekken (video game)"],
[C+"tekken-2","PS1","Tekken 2","Luta"],
[C+"tekken-3","PS1","Tekken 3","Luta"],
[C+"gran-turismo","PS1","Gran Turismo","Corrida","Gran Turismo (1997 video game)"],
[C+"gran-turismo-2","PS1","Gran Turismo 2","Corrida"],
[C+"gran-turismo-2-plus","PS1","Gran Turismo 2 Plus","Corrida","Gran Turismo 2"],
[C+"spider-man-ps","PS1","Spider-Man","Ação","Spider-Man (2000 video game)"],
[C+"spiderman-2-enter-electro-ps","PS1","Homem-Aranha 2: Enter Electro","Ação","Spider-Man 2: Enter Electro"],
["https://degloved.net/games/public/gms/cuphead/index.html",["PS4","XBOX ONE","SWITCH","STEAM"],"Cuphead","Ação","Cuphead",268910],
["https://godofwarchains"+R,"PS1","God of War: Chains of Olympus","Ação"],
["https://godofwarsparta"+R,"PS1","God of War: Ghost of Sparta","Ação"],
["https://residentevil4"+R,"PS2","Resident Evil 4","Terror"],
["https://outbreakweb.com/","PS2","Resident Evil Outbreak","Terror"],
["https://fifa16"+R,"XBOX 360","FIFA 16","Esporte"],
["https://granturismo4"+R,"PS2","Gran Turismo 4","Corrida"],
["https://narutoshippuden5"+R,"PS2","Naruto Shippuden: Ultimate Ninja 5","Luta","Naruto Shippuden: Ultimate Ninja 5"],
["https://spiderman2.gamingretro.online/?ref=playgamesinbrowser","PS2","Spider-Man 2","Ação","Spider-Man 2 (2004 video game)"],
["https://fifa14wc"+R,["PS3","XBOX 360"],"2014 FIFA World Cup Brazil","Esporte","2014 FIFA World Cup Brazil (video game)"],
["https://mortalkombatsm"+R,"PS2","Mortal Kombat: Shaolin Monks","Luta"],
["https://def-jam.gamingretro.online/", "PS2", "Def Jam: Fight for NY Online", "Luta", "Def Jam: Fight for NY"],
["https://tabplaygames.com/games/def-jam-fight-for-ny-online/", "PS2", "Def Jam: Fight for NY Online (Servidor 2)", "Luta", "Def Jam: Fight for NY"],
["https://playtab.st/pt/game/fifa-street", "PS2", "FIFA Street", "Esporte", "FIFA Street (2005 video game)"],
["https://playtab.st/game/naruto-shippuden-ultimate-ninja-4", "PS2", "Naruto Shippuden: Ultimate Ninja 4", "Luta"],
["https://github.com/OAleex/OpenShao", "XBOX", "Mortal Kombat: Shaolin Monks", "Luta"],
["https://recomp.gg/play/mario-kart-64", "SWITCH", "Mario Kart 64", "Corrida"],
["https://github.com/FelipePrado0/SpartanPort", "PS4", "God of War III Remastered", "Ação", "God of War III"],
["https://github.com/arnaldolima1/gow-ghost-of-sparta-pc", "PS1", "God of War: Ghost of Sparta (PC)", "Ação", "God of War: Ghost of Sparta"],
["https://tabplaygames.com/games/resident-evil-outbreak/", "PS2", "Resident Evil Outbreak (Servidor 2)", "Terror", "Resident Evil Outbreak"],
["https://github.com/arcanite24/pinyon-shift", "XBOX 360", "Forza Horizon", "Corrida", "Forza Horizon (video game)"],
["https://github.com/jorjbarbosa/naruto-rise-recomp", "XBOX 360", "Naruto: Rise of a Ninja", "Ação"],
["https://pes12.gamingretro.online/?ref=playgamesinbrowser", "PS2", "PES 2012", "Esporte", "Pro Evolution Soccer 2012"],
["https://dos.zone/diablo-2/?ref=playgamesinbrowser", "STEAM", "Diablo II", "RPG"],
["https://dos.zone/mortal-kombat-1993/?ref=playgamesinbrowser", "STEAM", "Mortal Kombat", "Luta", "Mortal Kombat (1992 video game)"],
["https://dos.zone/mortal-kombat4/?ref=playgamesinbrowser", "STEAM", "Mortal Kombat 4", "Luta"],
["https://poki.com/en/g/the-last-elevator?ref=playgamesinbrowser", "STEAM", "The Last Elevator", "Terror"],
["https://nivermark.itch.io/tosha?ref=playgamesinbrowser", "STEAM", "TOSHA", "Terror"],
["https://fnaffree.io/five-nights-at-freddy-s-sister-location?ref=playgamesinbrowser", "STEAM", "Five Nights at Freddy's: Sister Location", "Terror", "Five Nights at Freddy's: Sister Location"],
["https://fnaffree.io/five-nights-at-spongebob", "STEAM", "Five Nights at SpongeBob", "Terror"],
["https://fnaffree.io/fnaf-ultimate-custom-night?ref=playgamesinbrowser", "STEAM", "Ultimate Custom Night", "Terror"],
["https://fnaffree.io/five-nights-at-freddy-s-2?ref=playgamesinbrowser", "STEAM", "Five Nights at Freddy's 2", "Terror"],
["https://fnaffree.io/five-nights-at-freddy-s-3?ref=playgamesinbrowser", "STEAM", "Five Nights at Freddy's 3", "Terror"],
["https://fnaffree.io/five-nights-at-freddy-s-4?ref=playgamesinbrowser", "STEAM", "Five Nights at Freddy's 4", "Terror"],
["https://wasm.continuation-labs.com/d3demo/?ref=playgamesinbrowser", "STEAM", "Doom 3", "Tiro"],
["https://fnaffree.io/baby-in-yellow-save-christmas", "STEAM", "Baby in Yellow: Save Christmas", "Terror"],
["https://fnaffree.io/fears-to-fathom", "STEAM", "Fears to Fathom", "Terror"]
];
for(const [url,consoles,title,genre,wiki,app] of EXTRAS)for(const short of [consoles].flat()){
 LINKS[`${short}|${title}`]=url;
 const p=platforms.find(p=>p.short===short);
 if(!p.games.some(g=>g.title===title))p.games.push({title,genre,mark:title.toUpperCase(),app:app||null,wiki:wiki||title});
}
const jogarOriginal=$("playButton").onclick;
$("playButton").onclick=()=>{
 const p=platforms[platformIndex],g=p.games[gameIndex],url=linkDe(p,g);
 // Sem link: usa o arquivo que você configurou no •••; se não houver, mostra o aviso
 if(!url)return conf.jogos[`${p.short}|${g.title}`]?.arquivo?jogarOriginal():playVideo();
 const aba=window.open(url,"_blank");
 if(aba){aba.opener=null;beep(880)}else toast("O navegador bloqueou a nova página. Permita pop-ups para o GameHub.");
};
