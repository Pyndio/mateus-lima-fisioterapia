/* paginas.js: injeta cabeçalho, menu de celular (o mesmo painel da página inicial), rodapé e botão do WhatsApp.
   Cada página declara: <body data-base="../" data-pagina="contato"> */
(function () {
  var NUMERO = "5581984259513"; // 55 + DDD + número
  window.WA = function (t) { return "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(t); };
  var b = document.body, base = b.dataset.base || "./", ativo = b.dataset.pagina;
  var ZAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z"/></svg>';
  var BURGER = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
  var CLOSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  var L = [["inicio", "Início", ""], ["sobre", "Sobre", "#sobre"], ["especialidades", "Especialidades", "especialidades/"], ["atendimento", "Atendimento", "area-de-atendimento/"], ["central", "Central do Paciente", "central-do-paciente/"], ["contato", "Contato", "contato/"]];
  // Mesma lista do painel de celular da página inicial
  var D = [["Sobre mim", "#sobre"], ["Abordagem", "#abordagem"], ["Áreas de atuação", "#atuacao"], ["Formação &amp; Pulmocardio", "#formacao"], ["Perguntas frequentes", "#faq"],
    ["Especialidades", "especialidades/", "especialidades"], ["Área de atendimento", "area-de-atendimento/", "atendimento"], ["Central do Paciente", "central-do-paciente/", "central"],
    ["Solicitar atendimento", "agendamento/", "agendamento"], ["Contato", "contato/", "contato"]];
  var brand = '<span class="brand__monogram">M</span><span><span class="brand__name">Mateus Lima</span><span class="brand__crefito">CREFITO 355970-F</span></span>';
  var links = L.map(function (l) { return '<a href="' + base + l[2] + '"' + (l[0] === ativo ? ' aria-current="page"' : "") + ">" + l[1] + "</a>"; }).join("");
  b.insertAdjacentHTML("afterbegin",
    '<header class="site-header"><nav class="pill" id="mainNav" aria-label="Navegação principal"><a class="brand" href="' + base + '" aria-label="Mateus Lima, início">' + brand + "</a>" +
    '<div class="nav-links" id="navLinks">' + links + "</div>" +
    '<div class="nav-actions"><a class="nav-cta" href="' + base + 'agendamento/">Agendar</a><button type="button" class="menu-toggle" id="menuToggle" aria-label="Abrir menu" aria-expanded="false">' + BURGER + "</button></div></nav></header>");
  var msg = "Olá, Mateus! Vim pelo seu site e gostaria de conversar.";
  b.insertAdjacentHTML("beforeend",
    '<div class="mobile-drawer" id="mobileDrawer" aria-hidden="true"><div class="mobile-drawer__backdrop" id="drawerBackdrop"></div>' +
    '<div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Menu mobile"><div><div class="mobile-drawer__header"><a class="brand" href="' + base + '">' + brand + '</a>' +
    '<button type="button" class="mobile-drawer__close" id="drawerClose" aria-label="Fechar menu">' + CLOSE + "</button></div>" +
    '<nav class="mobile-drawer__nav" aria-label="Links mobile">' + D.map(function (d) { return '<a href="' + (d[1].charAt(0) === "#" ? base + d[1] : base + d[1]) + '" class="drawer-link"' + (d[2] === ativo ? ' aria-current="true"' : "") + ">" + d[0] + "</a>"; }).join("") + "</nav></div>" +
    '<div><a class="drawer-cta" target="_blank" rel="noopener" href="' + window.WA("Olá, Mateus! Vim pelo seu site e gostaria de agendar uma avaliação de fisioterapia domiciliar.") + '">Agendar pelo WhatsApp</a></div></div></div>' +
    '<footer class="rod"><p>Mateus Lima, Fisioterapeuta. CREFITO 355970-F. Fisioterapia domiciliar em Recife, Olinda, Paulista e Jaboatão. Em emergência, ligue 192 (SAMU).</p>' +
    '<p><a href="' + base + 'agendamento/">Solicitar atendimento</a> &nbsp; <a href="' + base + 'area-de-atendimento/">Área de atendimento</a> &nbsp; <a href="' + base + 'contato/">Contato</a><br>Projeto acadêmico. Não é o site oficial do profissional. © ' + new Date().getFullYear() + "</p></footer>" +
    '<a class="float" aria-label="Chamar no WhatsApp" target="_blank" rel="noopener" href="' + window.WA(msg) + '">' + ZAP + "</a>");
  var dr = document.getElementById("mobileDrawer"), tg = document.getElementById("menuToggle");
  function abrir(o) { dr.classList.toggle("is-open", o); dr.setAttribute("aria-hidden", !o); tg.setAttribute("aria-expanded", o); document.documentElement.style.overflow = o ? "hidden" : ""; if (o) document.getElementById("drawerClose").focus(); else tg.focus(); }
  tg.onclick = function () { abrir(true); };
  document.getElementById("drawerClose").onclick = function () { abrir(false); };
  document.getElementById("drawerBackdrop").onclick = function () { abrir(false); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dr.classList.contains("is-open")) abrir(false); });
  [].forEach.call(dr.querySelectorAll(".drawer-link,.drawer-cta"), function (a) { a.addEventListener("click", function () { abrir(false); }); });
  var cs = document.createElement("link"); cs.rel = "stylesheet"; cs.href = base + "css/gota-nav.css"; document.head.appendChild(cs);
  var js = document.createElement("script"); js.src = base + "js/gota-nav.js"; b.appendChild(js);
})();
