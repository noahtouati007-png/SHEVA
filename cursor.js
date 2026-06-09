/* ============================================================
   SHEVA — cursor.js
   Curseur custom : tête de Nomi (desktop uniquement)
   Activé seulement si le pointeur est fin et supporte le hover.
   ============================================================ */

(function () {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function apply() {
    if (fine.matches && !reduced.matches) {
      document.body.classList.add('nomi-cursor');
    } else {
      document.body.classList.remove('nomi-cursor');
    }
  }

  apply();
  // réagit aux changements (ex: branchement souris, redimensionnement)
  if (fine.addEventListener) fine.addEventListener('change', apply);
})();
