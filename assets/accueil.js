/* Mon petit cahier — accueil : choix de la matière, puis du pseudo */
(function () {
  'use strict';

  // La matière choisie reste en mémoire le temps de la visite (onglet ouvert)
  var CLE = 'mon-petit-cahier-matiere';
  function lire() { try { return sessionStorage.getItem(CLE); } catch (e) { return null; } }
  function ecrire(v) { try { if (v) sessionStorage.setItem(CLE, v); else sessionStorage.removeItem(CLE); } catch (e) { /* on ignore */ } }
  var NOMS = { maths: 'Mathématiques', physique: 'Physique-chimie' };
  var choix = null;
  function $(i) { return document.getElementById(i); }

  function entrer(m) {
    ecrire(m);
    if (m === 'physique') location.href = 'physique/index.html';
    else location.reload();
  }
  function montrerMaths() {
    document.body.classList.remove('porte-ouverte');
    $('porte').classList.add('cache');
    $('espace-maths').classList.remove('cache');
  }
  function montrerPorte() {
    document.body.classList.add('porte-ouverte');
    $('espace-maths').classList.add('cache');
    $('porte').classList.remove('cache');
    etape(1);
  }
  function etape(n) {
    $('etape-1').classList.toggle('cache', n !== 1);
    $('etape-2').classList.toggle('cache', n !== 2);
    if (n === 2) {
      $('porte-matiere').textContent = NOMS[choix];
      var liste = $('porte-liste'), noms = Profils.liste();
      liste.innerHTML = '';
      $('porte-pseudos').classList.toggle('cache', !noms.length);
      noms.forEach(function (nom) {
        var b = el('button', { type: 'button', 'class': 'btn clair', texte: nom });
        b.addEventListener('click', function () { Profils.choisir(nom); entrer(choix); });
        liste.appendChild(b);
      });
      $('porte-pseudo').focus();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var m = lire();
    if (m && NOMS[m] && Profils.actif()) {
      if (m === 'physique') { location.replace('physique/index.html'); return; }
      montrerMaths();
    } else {
      montrerPorte();
    }
    document.querySelectorAll('[data-matiere]').forEach(function (b) {
      b.addEventListener('click', function () { choix = b.getAttribute('data-matiere'); etape(2); });
    });
    $('porte-retour').addEventListener('click', function () { etape(1); });
    $('porte-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var nom = $('porte-pseudo').value.trim();
      if (!Profils.valide(nom)) { $('porte-alerte').textContent = 'Entre 2 et 20 caractères : lettres, chiffres, espace, tiret.'; return; }
      $('porte-alerte').textContent = '';
      Profils.choisir(nom);
      entrer(choix);
    });
    document.querySelectorAll('[data-changer]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); ecrire(null); montrerPorte(); window.scrollTo(0, 0); });
    });
  });
})();
