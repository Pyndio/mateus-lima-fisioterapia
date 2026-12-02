/**
 * qa-mensagens.js  |  Responsável: Tester 2
 * COMO USAR: abra o site (de preferência no celular com depuração, ou redimensione a janela),
 * F12 > Console, cole TODO este arquivo e tecle Enter. Repita em 320, 375, 768, 1024 e 1440 px.
 */
(function () {
  var R = [];
  function t(id, desc, status, extra) {
    R.push({ ID: id, Teste: desc, Resultado: status === 'ok' ? '✅ OK' : status === 'aviso' ? '⚠️ AVISO' : '❌ FALHOU', Detalhe: extra || '' });
  }

  // M1: mensagens pré-preenchidas do WhatsApp
  var msgs = [].slice.call(document.querySelectorAll('a[data-msg]')).map(function (a) { return a.getAttribute('data-msg') || ''; });
  var badMsg = msgs.filter(function (m) { return m.length < 15 || m.length > 220 || /undefined|null|\[|\]|\{|\}/.test(m); });
  t('M1', 'Mensagens do WhatsApp com 15 a 220 caracteres e sem "undefined"/"null"', badMsg.length ? 'falhou' : 'ok', badMsg.join(' || '));

  // M2: título e descrição
  var title = document.title, desc = (document.querySelector('meta[name="description"]') || {}).content || '';
  t('M2', 'Título tem até 70 caracteres e cita o profissional', title.length <= 70 && /Mateus/.test(title) ? 'ok' : 'aviso', title.length + ' car.: ' + title);
  t('M3', 'Meta description entre 70 e 170 caracteres', desc.length >= 70 && desc.length <= 170 ? 'ok' : 'aviso', desc.length + ' car.');

  // M4: textos obrigatórios
  var txt = document.body.innerText;
  t('M4', 'Registro profissional visível (CREFITO 355970-F)', /CREFITO\s*355970-?F/.test(txt) ? 'ok' : 'falhou');
  t('M5', 'Aviso de emergência (192/SAMU) presente', /192|SAMU|emerg/i.test(txt) ? 'ok' : 'aviso', 'recomendado em saúde');
  t('M6', 'Nenhuma promessa de cura ("cura garantida", "100%")', /cura garantida|100\s?%|garantimos|resultado garantido/i.test(txt) ? 'falhou' : 'ok');

  // M7: acessibilidade de imagens
  var noAlt = [].slice.call(document.images).filter(function (i) { return !i.hasAttribute('alt'); });
  t('M7', 'Toda imagem tem atributo alt', noAlt.length ? 'falhou' : 'ok', noAlt.length + ' sem alt');

  // M8: responsividade
  var overflow = document.documentElement.scrollWidth - window.innerWidth;
  t('M8', 'Sem rolagem horizontal em ' + window.innerWidth + ' px', overflow <= 1 ? 'ok' : 'falhou', 'excesso: ' + overflow + ' px');
  var small = [].slice.call(document.querySelectorAll('a, button')).filter(function (e) {
    var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 32 || r.width < 32);
  });
  t('M9', 'Alvos de toque com pelo menos 32 px', small.length ? 'aviso' : 'ok', small.length + ' pequenos');

  // M10: estado de erro (imagem que falha deve exibir o plano B, sem quebrar)
  var img = document.querySelector('img[data-asset]'), original = img && img.src;
  if (img) img.dispatchEvent(new Event('error'));
  // M11: estado sem JavaScript
  t('M11', 'Existe aviso <noscript> para quem desativou o JavaScript', document.querySelector('noscript') ? 'ok' : 'aviso');

  setTimeout(function () {
    if (img) {
      t('M10', 'Imagem com erro mostra ilustração de reserva (não ícone quebrado)', img.naturalWidth > 0 || /^data:image\/svg/.test(img.src) ? 'ok' : 'falhou');
      img.src = original;
    }
    console.table(R);
    console.log('Largura da janela: ' + window.innerWidth + ' px | Movimento reduzido: ' + matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, 700);
})();
