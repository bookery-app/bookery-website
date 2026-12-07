// Früh im <head>: Ohne JavaScript bleiben Inhalte sichtbar, die sonst eingeblendet werden (Klasse js).
document.documentElement.classList.add('js');
// Erstbesuch der Startseite (noch keine Farbe gemerkt) oder Link auf #farben: erst eine Farbe wählen.
(() => {
  let gemerkt = null;
  try { gemerkt = localStorage.getItem('bookery.palette'); } catch (e) {}
  if (location.hash === '#farben' || (!gemerkt && !location.hash)) document.documentElement.classList.add('farbwahl');
})();
