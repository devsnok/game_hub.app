// Gerador de contas Steam: mostra somente credenciais cadastradas.
// Para adicionar uma conta, inclua-a no objeto CONTAS_AUTORIZADAS.
(() => {
  const JOGOS_DISPONIVEIS = ["Counter-Strike 2", "Brawlhalla", "Warface: Clutch", "Muck", "Line of Sight", "Adorables", "Jet Racing Extreme", "Unalive", "Yet Another World", "Sandstorm", "Coma: Mortuary", "Project Pulsation", "! That Bastard Is Trying To Steal Our Gold !", "Z.I.O.N.", "Invisible Mind", "Infinitum", "Alchemyland", "Earth 2160", "Bacteria", "Particula", "Shadow Warrior", "Cyber City 2157: The Visual Novel", "Dead Bits", "Snik", "Alpacapaca Dash", "Rogue Port - Blue Nightmare", "Rogue Port - Red Nightmare", "Last Days", "Score a goal", "Asylum Within", "Nash Racing", "Three Digits", "Alien Attack", "Grand Pigeon's Duty", "SAMOLIOTIK", "Magic Quest", "Shard Games", "Unforgiving Trials: The Darkest Crusade", "Lone Leader", "Town of Night", "Steampunk Syndicate", "Escape: VR", "POBEDA", "Cosmic Pioneer", "The Sun Never Sets", "Two Digits", "Flix The Flea", "Island Defense", "Hooligan Vasja", "White Mirror", "Red Risk", "Viscera Cleanup Detail: Shadow Warrior", "hack_me", "Drive Megapolis", "Head Shot", "VERGE:Lost chapter", "The Butterfly Sign: Human Error", "To The Capital", "The Butterfly Sign", "Tribal Pass", "Akin", "A Detective's Novel", "1914: Prelude to Chaos", "Burst", "Dangerous Bullets", "The Tower Of Elements", "Age of Steel: Recharge", "Road Madness", "Unforgiving Trials: The Space Crusade", "Let's Draw", "Star Merchant", "hack_me 2", "Super Space Pug", "Hiiro", "Killbot", "Lex Mortis", "SkyTime", "Daily Chthonicle: Editor's Edition", "Trolley Gold", "Dear RED - Extended", "POPixel", "New kind of adventure", "Rush for gold: Alaska", "Liveza: Death of the Earth", "NeverEnd", "ASSASSINATION BOX", "Tropical Fish Shop 2", "Freebie", "Black Sand Drift", "Slingshot people", "Ropes And Dragons VR", "UltraGoodness", "ShapeShifter", "Survival Driver", "Trouble In The Manor", "Retention", "Garden Rescue", "The Lost Valley", "\"Glow Ball\" - The billiard puzzle game", "Tinboy", "Clergy Splode", "Lup", "Turbo Pug", "Swiftly", "It's Spring Again", "Find Out", "Tenrow", "ZRoll", "Escape This", "Approaching Blocks", "Super Mega Neo Pug", "Candy Blast", "Star Drifter", "Winter Novel", "Milford Heaven - Luken's Chronicles", "The Housewife", "Star Fields", "Drayt Empire", "The Return Home Remastered", "$1 Ride", "Warriors of Vilvatikta", "Merger 3D", "Creature Clicker - Capture, Train, Ascend!", "mr.President Prologue Episode", "Multimirror", "Sleeping Valley", "Final Quest II", "Hover Hazard", "CRACKHEAD", "Dark Egypt", "The Spirit Underneath", "Shot Shot Tactic", "Alien Hostage", "Introvert Quest", "Tomato Way", "Tomb Joe", "ANIMALITY", "FEMINAZI: The Triggering", "Linked", "- Arcane Raise -", "Crazy Buggy Racing", "RiotZ", "Knights and Merchants", "Enclave", "Overcast - Walden and the Werewolf", "Streets of Chaos", "Terra Incognita Chapter One: The Descendant", "Odysseus: Long Way Home", "No Turning Back: The Pixel Art Action-Adventure Roguelike", "Escape Machines", "Star Chronicles: Delta Quadrant", "Flesh Eaters", "The chronicles of Emerland. Solitaire.", "Redemption: Eternal Quest", "Stellar 2D", "It's time to get out from the solar system", "The Deer", "Eaten Alive", "The Growth Journey", "Garden Rescue: Christmas Edition", "Kivi, Toilet and Shotgun", "Elysium: Blood Games", "Magdalena", "Forbidden Planet", "Eight Mini Racers", "Super Mustache", "Calcu-Late", "The Lost Souls", "Envy the Dead", "Neon Hardcorps", "Project RPG Remastered", "Puzzle Galaxies", "Fantasy Kingdom Simulator", "Tales of Destruction", "The Lords of the Earth Flame", "Simple Ball: Extended Edition", "Take Thy Throne", "Monster Puzzle", "Sapper's bad dream", "Ball of Wonder", "Spikit", "Final Quest", "Turbo Pug DX", "Hyper color ball", "Aztecalypse", "Stone Age Wars", "The Last Hope", "Just Hero", "Turbo Pug 3D", "Greenwood the Last Ritual", "Octave", "Crab Dub", "Puzzle Cube", "Tales of the Elements", "Nuclear Contingency", "Project: R.E.B.O.O.T", "The Land of Dasthir", "Dynamic", "Cavern Escape", "Midnight Carnival", "Space Beret", "Dexodonex", "Madness", "PHAT STACKS", "Germ Wars", "Our Wonderful World", "Permute", "Magic Box", "Project: R.E.B.O.O.T 2", "Inner silence", "Brother Wings", "Tears of a Dragon", "Judas", "VITATIO 2", "OR", "CPU Invaders", "RoboMatch", "Keyboard Killer", "Fluffy Creatures VS The World", "Chicken Labyrinth Puzzles", "Beastiarium", "Citalis", "Grimm", "Madrobot X", "Worms Revolution", "Cosmic Dust & Rust", "Rush for gold: California", "The Descendant", "Gone In November", "Vindictive Drive", "Bunker 58", "All Alone: VR", "False Shelter", "Catch a Falling Star", "Smithy", "Laraan", "Clickdraw Clicker", "Felix Jumpman", "Make it indie!", "Despair", "Ampersand", "Deep Space Dash", "Paladins", "R.E.P.O"];
  const CONTAS_AUTORIZADAS = {
    "Counter-Strike 2": { login: "karpas18", senha: "Arkadiusz187" },
    "R.E.P.O": { login: "pottedacquainta", senha: "72ac4f3c387b920f61b36050f179e694" }
  };
  const botao = document.getElementById("btGeradorConta") || document.querySelector("#btContas");
  if (!botao) return;
  botao.id = "btGeradorConta";
  botao.textContent = "Gerador de Conta";
  const abrirGeradorConta = () => {
    const opcoes = JOGOS_DISPONIVEIS.map(nome => `<option value="${esc(nome)}">${esc(nome)}</option>`).join("");
    gh.innerHTML = `
      <div class="gerador-topo"><span class="gerador-kicker">GAMEHUB / STEAM</span><h2>Gerador de Conta</h2><p>Escolha um jogo para verificar se existe uma conta cadastrada.</p></div>
      <section class="gerador-card">
        <label for="geradorJogo">Escolha um jogo</label>
        <input id="geradorBusca" type="search" placeholder="Pesquisar jogo..." autocomplete="off">
        <select id="geradorJogo" size="8">${opcoes}</select>
        <button id="gerarCredencial" class="gerador-primary" type="button">GERAR</button>
        <div id="resultadoCredencial" class="gerador-resultado" aria-live="polite"><span class="gerador-muted">As credenciais aparecerão aqui após selecionar um jogo e clicar em GERAR.</span></div>
      </section>
      <p class="gerador-aviso">Somente contas autorizadas e cadastradas são exibidas. Jogos sem conta disponível não geram credenciais.</p>
      <button class="linha gerador-voltar" data-a="fechar">Voltar</button>`;
    if (!gh.open) gh.showModal();
    const select = document.getElementById("geradorJogo");
    const busca = document.getElementById("geradorBusca");
    busca.addEventListener("input", () => {
      const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
      const filtrados = JOGOS_DISPONIVEIS.filter(nome => nome.toLocaleLowerCase("pt-BR").includes(termo));
      select.innerHTML = filtrados.map(nome => `<option value="${esc(nome)}">${esc(nome)}</option>`).join("");
    });
    document.getElementById("gerarCredencial").onclick = () => {
      const jogo = select.value;
      const conta = CONTAS_AUTORIZADAS[jogo];
      const resultado = document.getElementById("resultadoCredencial");
      if (!jogo) { resultado.innerHTML = '<span class="gerador-muted">Selecione um jogo primeiro.</span>'; return; }
      if (!conta) { resultado.innerHTML = `<strong>${esc(jogo)}</strong><p class="gerador-sem-conta">Nenhuma conta cadastrada para este jogo.</p>`; return; }
      resultado.innerHTML = `<div class="gerador-conta"><div><small>JOGO</small><strong>${esc(jogo)}</strong></div><div><small>LOGIN</small><strong id="credLogin">${esc(conta.login)}</strong></div><div><small>SENHA</small><strong id="credSenha">${esc(conta.senha)}</strong></div><button id="copiarCredenciais" type="button" class="gerador-copy">COPIAR CREDENCIAIS</button><span id="statusCopia" role="status"></span></div>`;
      document.getElementById("copiarCredenciais").onclick = async () => {
        const texto = `LOGIN: ${conta.login}\nSENHA: ${conta.senha}`;
        const status = document.getElementById("statusCopia");
        try { await navigator.clipboard.writeText(texto); status.textContent = "Credenciais copiadas."; }
        catch {
          const area = document.createElement("textarea"); area.value = texto; document.body.appendChild(area); area.select();
          const ok = document.execCommand("copy"); area.remove(); status.textContent = ok ? "Credenciais copiadas." : "Não foi possível copiar automaticamente.";
        }
      };
    };
    select.focus();
  };
  window.abrirGeradorConta = abrirGeradorConta;
  botao.textContent = "Gerador de Conta";
  botao.onclick = abrirGeradorConta;
  // Atualiza também qualquer botão legado que ainda esteja presente na navegação.
  document.querySelectorAll("button").forEach((b) => {
    if (b !== botao && /contas por jogo|procurar contas steam|contas steam/i.test(b.textContent.trim())) {
      b.textContent = "Gerador de Conta";
      b.onclick = abrirGeradorConta;
    }
  });
})();
