/* © 2026 Securis. Tema claro u oscuro elegido en el pie. Se carga en <head> sin defer para aplicarse antes de pintar.
   Sin elección guardada rige el oscuro de Securis. El almacenamiento puede fallar (navegación privada): se ignora. */
(function () {
  try { var m = localStorage.getItem('securis-mode'); if (m === 'light' || m === 'dark') document.documentElement.setAttribute('data-mode', m); } catch (e) {}
})();
