/**
 * Anti-spam (toutes les pages) :
 * 1. adresses e-mail : assemblées ici, pour que les robots ne les lisent pas dans le code source ;
 * 2. formulaires form.request : jeton signé demandé à la première interaction, ajouté à l'envoi (champ « _t »),
 *    plus un champ piège. Vérifié par api/_guard.mjs.
 */
(function () {
  document.querySelectorAll('a.js-mail').forEach(function (a) {
    var m = a.getAttribute('data-u') + String.fromCharCode(64) + a.getAttribute('data-d');
    a.href = 'mailto:' + m;
    (a.querySelector('[data-mail-text]') || a).textContent = m;
  });

  var MAX = 2 * 60 * 60 * 1000;
  document.querySelectorAll('form.request').forEach(function (form) {
    var t = document.createElement('input');
    t.type = 'hidden';
    t.name = '_t';
    form.appendChild(t);
    var trap = document.createElement('input');
    trap.type = 'text';
    trap.name = 'subject';
    trap.tabIndex = -1;
    trap.autocomplete = 'off';
    trap.setAttribute('aria-hidden', 'true');
    trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0;';
    form.appendChild(trap);

    var at = 0, pending = null, replay = false;
    function fresh() { return t.value && Date.now() - at < MAX; }
    function load() {
      if (fresh()) return Promise.resolve();
      if (!pending) {
        pending = fetch('/api/form-token', { cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (d) { t.value = d.t || ''; at = Date.now(); })
          .catch(function () {})
          .then(function () { pending = null; });
      }
      return pending;
    }
    form.addEventListener('focusin', load);
    form.addEventListener('pointerdown', load);

    // Envoi sans jeton : on l'attend, puis on relance. En cas d'échec, le serveur refuse et la page montre l'e-mail.
    document.addEventListener('submit', function (ev) {
      if (ev.target !== form) return;
      if (replay) { replay = false; return; }
      if (fresh()) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      load().then(function () { replay = true; form.requestSubmit(); });
    }, true);
  });
})();
