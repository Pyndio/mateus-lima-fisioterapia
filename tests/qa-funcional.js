/**
 * qa-funcional.js  |  Responsável: Tester 1
 * COMO USAR: abra o site, recarregue a página (F5), pressione F12, aba "Console",
 * cole TODO este arquivo e tecle Enter. Aguarde cerca de 3 segundos até a tabela aparecer (a página vai rolar sozinha).
 */
(function () {
  var R = [];
  function t(id, desc, pass, extra) {
    R.push({ ID: id, Teste: desc, Resultado: pass ? '✅ OK' : '❌ FALHOU', Detalhe: extra || '' });
  }

  // F1/F2: botões de WhatsApp
  var wa = [].slice.call(document.querySelectorAll('a[data-msg]'));
  t('F1', 'Todo botão com data-msg abre wa.me com o número correto',
    wa.length > 0 && wa.every(function (a) { return a.href.indexOf('https://wa.me/5581984259513?text=') === 0; }),
    wa.length + ' botões');
  t('F2', 'Botões do WhatsApp abrem em nova aba com rel=noopener',
    wa.every(function (a) { return a.target === '_blank' && /noopener/.test(a.rel); }));

  // F3: links do menu (desktop e mobile)
  var anchors = [].slice.call(document.querySelectorAll('nav a[href^="#"], .mobile-drawer__nav a[href^="#"]'))
    .filter(function (a) { return a.getAttribute('href').length > 1; });
  var missing = anchors.filter(function (a) { return !document.querySelector(a.getAttribute('href')); });
  t('F3', 'Todo link do menu aponta para uma seção que existe', anchors.length > 0 && !missing.length,
    missing.map(function (a) { return a.getAttribute('href'); }).join(', '));

  // F4: abas das áreas de atuação
  var tabs = [].slice.call(document.querySelectorAll('.specialty-tab'));
  var tabsOk = tabs.length === 6;
  tabs.forEach(function (tb) { tb.click(); if (tb.getAttribute('aria-selected') !== 'true') tabsOk = false; });
  if (tabs[0]) tabs[0].click();
  t('F4', '6 abas: cada clique seleciona a aba clicada', tabsOk, tabs.length + ' abas');

  // F5: FAQ
  var faq = [].slice.call(document.querySelectorAll('details.faq-item'));
  var faqOk = faq.length === 7;
  faq.forEach(function (d) { d.open = true; if (!d.open) faqOk = false; d.open = false; });
  t('F5', '7 perguntas do FAQ abrem e fecham', faqOk, faq.length + ' itens');

  // F6: imagens
  var broken = [].slice.call(document.images).filter(function (i) { return i.complete && i.naturalWidth === 0; });
  t('F6', 'Nenhuma imagem quebrada', !broken.length, broken.map(function (i) { return i.currentSrc || i.src; }).join(' | '));

  // F7: foto 1 e 2 com forma orgânica (depois do merge do Dev 1)
  var arch = document.querySelector('.arch'), card = document.querySelector('.sobre__photo-card img');
  var pct = function (el) { return !!el && getComputedStyle(el).borderTopLeftRadius.indexOf('%') > -1; };
  t('F7', 'Fotos 1 e 2 com recorte orgânico (border-radius em %)', pct(arch) && pct(card));

  // F8: textura Monstera aplicada
  var bg = getComputedStyle(document.querySelector('#sobre'), '::before').backgroundImage;
  t('F8', 'Textura de Monstera presente nas seções claras', bg.indexOf('data:image/svg+xml') > -1);

  // F9 a F12: pílula (surge só ao rolar; o mouse não aciona nada)
  var nav = document.getElementById('mainNav');
  var camada = function () { return getComputedStyle(nav, '::before').opacity; };
  var ir = function (y) { window.scrollTo({ top: y, behavior: 'instant' }); window.dispatchEvent(new Event('scroll')); };
  ir(0);
  window.dispatchEvent(new MouseEvent('mousemove', { clientX: 400, clientY: 10, bubbles: true }));
  setTimeout(function () {
    t('F9', 'No topo a pílula está camuflada (sem moldura visível)', camada() === '0' && !nav.classList.contains('pill-on'), 'opacidade da camada: ' + camada());
    t('F10', 'Mexer o mouse no topo NÃO faz a pílula aparecer', !nav.classList.contains('pill-on'));
    ir(700);
    setTimeout(function () {
      t('F11', 'Ao rolar para baixo a pílula surge (plim)', nav.classList.contains('pill-on') && camada() === '1', 'opacidade da camada: ' + camada());
      ir(0);
      setTimeout(function () {
        t('F12', 'Ao voltar ao topo a pílula se funde à barra e some', !nav.classList.contains('pill-on') && camada() === '0', 'opacidade da camada: ' + camada());
        console.table(R);
        var f = R.filter(function (r) { return r.Resultado.indexOf('FALHOU') > -1; }).length;
        console.log(f ? '⚠️ ' + f + ' teste(s) falharam: registre em docs/qa-tester1-funcional.md' : '🎉 Todos os testes automáticos passaram');
      }, 900);
    }, 900);
  }, 300);
})();
