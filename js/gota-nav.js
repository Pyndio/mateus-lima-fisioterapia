/**
 * gota-nav.js  |  Responsável: Dev 2   (versão 2)
 * Mostra a pílula SOMENTE pela posição da rolagem (nunca pelo mouse):
 *   - passou de ~90 px para baixo  -> pílula surge ("plim")
 *   - voltou para perto do topo    -> pílula se funde à barra
 * Usa dois limites diferentes (90 e 30) para não ficar piscando perto da borda.
 */
(function () {
  'use strict';

  var nav = document.getElementById('mainNav');
  if (!nav) return;

  var LIGA = 90;     // rolou além disso: pílula surge
  var DESLIGA = 30;  // voltou para menos que isso: pílula some
  var ligada = false;
  var agendado = false;

  function posicao() {
    return window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  function definir(proximo, animar) {
    if (proximo === ligada) return;
    ligada = proximo;
    nav.classList.remove('pill-merging', 'pill-static');
    if (proximo) {
      if (!animar) nav.classList.add('pill-static');
      nav.classList.add('pill-on');
    } else {
      nav.classList.remove('pill-on');
      if (animar) nav.classList.add('pill-merging');
    }
  }

  function atualizar() {
    agendado = false;
    var y = posicao();
    if (!ligada && y > LIGA) definir(true, true);
    else if (ligada && y <= DESLIGA) definir(false, true);
  }

  nav.addEventListener('animationend', function (e) {
    if (e.animationName === 'pillMerge') nav.classList.remove('pill-merging');
  });

  window.addEventListener('scroll', function () {
    if (!agendado) {
      agendado = true;
      window.requestAnimationFrame(atualizar);
    }
  }, { passive: true });

  // Página aberta já rolada (ex.: F5 no meio do site): mostra a pílula sem animação
  if (posicao() > LIGA) definir(true, false);
})();
