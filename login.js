// Tela de login com KeyAuth (usuário e senha).
// Copie os 3 valores do painel do KeyAuth. NUNCA coloque aqui o "secret" nem a seller key.
const KEYAUTH = {
  name: "Bn.santtos14's Application",
  ownerid: "swxAYGmkeh",
  ver: "1.0"
};

(() => {
  const API = "https://keyauth.win/api/1.3/";

  document.body.insertAdjacentHTML("beforeend", `
    <dialog id="login" aria-labelledby="loginTitulo">
      <form id="loginForm">
        <div class="brand" id="loginTitulo">GAME<span>HUB</span></div>
        <label for="loginUser">Usuário</label>
        <input id="loginUser" autocomplete="username" required>
        <label for="loginPass">Senha</label>
        <input id="loginPass" type="password" autocomplete="current-password" required>
        <button id="loginBotao">Entrar</button>
        <a id="loginComprar" href="https://discord.gg/6fMxTyJY7h" target="_blank" rel="noopener noreferrer">Adquirir por R$0,99</a>
        <p id="loginAviso" role="alert"></p>
      </form>
    </dialog>`);
  const tela = document.getElementById("login");
  const form = document.getElementById("loginForm");
  const botao = document.getElementById("loginBotao");
  const aviso = document.getElementById("loginAviso");
  let logado = false;
  try { logado = sessionStorage.getItem("gh-logado") === "1"; } catch {}

  async function chamar(dados) {
    const r = await fetch(API, { method: "POST", body: new URLSearchParams(dados) });
    const texto = await r.text();
    try { return JSON.parse(texto); }
    catch { return { success: false, message: texto || "Resposta inválida do KeyAuth." }; }
  }

  // O navegador não tem HWID real: guarda um identificador aleatório
  function hwid() {
    let id;
    try { id = localStorage.getItem("gh-hwid"); } catch {}
    if (!id) {
      id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
      try { localStorage.setItem("gh-hwid", id); } catch {}
    }
    return id;
  }

  form.onsubmit = async e => {
    e.preventDefault();
    botao.disabled = true;
    aviso.textContent = "Entrando…";
    try {
      const app = { name: KEYAUTH.name, ownerid: KEYAUTH.ownerid };
      const ini = await chamar({ type: "init", ver: KEYAUTH.ver, ...app });
      if (!ini.success) throw new Error(ini.message);
      const res = await chamar({
        type: "login",
        username: document.getElementById("loginUser").value.trim(),
        pass: document.getElementById("loginPass").value,
        hwid: hwid(),
        sessionid: ini.sessionid,
        ...app
      });
      if (!res.success) throw new Error(res.message);
      logado = true;
      try { sessionStorage.setItem("gh-logado", "1"); } catch {}
      form.reset();
      aviso.textContent = "";
      tela.close();
    } catch (erro) {
      aviso.textContent = erro instanceof TypeError ? "Sem conexão com o KeyAuth." : erro.message;
    } finally {
      botao.disabled = false;
    }
  };

  // Impede fechar com Esc e impede os atalhos do site enquanto o login está aberto
  tela.addEventListener("cancel", e => e.preventDefault());
  tela.addEventListener("close", () => { if (!logado) tela.showModal(); });
  addEventListener("keydown", e => { if (tela.open) e.stopImmediatePropagation(); }, true);

  if (!logado) tela.showModal();
})();
