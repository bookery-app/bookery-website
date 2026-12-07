// Farbwechsel als Welle: Eine weiche, wabernde Front läuft vom angetippten Punkt über die
// Seite, dahinter ist schon alles in der neuen Farbe (View Transition mit clip-path).
// Ohne Unterstützung oder bei „Bewegung reduzieren“ wird nur umgefärbt.
(() => {
  const DAUER = 1300, ECKEN = 72, SCHRITTE = 48;
  let laeuft = false;
  const sanft = t => t * t * (3 - 2 * t);
  const klemm = t => Math.max(0, Math.min(1, t));

  const css = document.createElement('style');
  css.textContent = '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}' +
    '::view-transition-old(welle){display:none}::view-transition-new(welle){animation:none}' +
    '::view-transition-group(welle){z-index:100;animation:none}';
  document.head.append(css);

  window.bookeryWelle = (x, y, farbe, wechseln) => {
    if (laeuft) return;
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return wechseln();
    laeuft = true;
    const b = innerWidth, h = innerHeight, weit = Math.hypot(Math.max(x, b - x), Math.max(y, h - y));
    const phase = Math.random() * 6;
    const front = t => {
      const r = weit * 1.12 * sanft(t);
      return Array.from({ length: ECKEN }, (_, i) => {
        const w = i / ECKEN * Math.PI * 2, beule = 1 + .07 * Math.sin(w * 5 + phase + t * 9) + .05 * Math.sin(w * 9 - t * 13);
        return [x + Math.cos(w) * r * beule, y + Math.sin(w) * r * beule];
      });
    };
    const form = t => 'path(\'M' + front(t).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'z\')';

    // Leuchtender Rand der Welle, liegt über beiden Farbständen
    const c = document.createElement('canvas'), dpr = Math.min(devicePixelRatio || 1, 2), ctx = c.getContext('2d');
    c.width = b * dpr; c.height = h * dpr;
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;left:0;top:0;z-index:1000;pointer-events:none;view-transition-name:welle;width:' + b + 'px;height:' + h + 'px';
    document.body.appendChild(c);
    ctx.scale(dpr, dpr);
    const male = t => {
      ctx.clearRect(0, 0, b, h);
      if (t >= 1) return;
      const punkte = front(t);
      ctx.strokeStyle = farbe; ctx.lineJoin = 'round';
      for (const [breite, alpha] of [[34, .16], [14, .35], [4, 1]]) {
        ctx.lineWidth = breite; ctx.globalAlpha = alpha * (1 - t * t);
        ctx.beginPath(); punkte.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const uebergang = document.startViewTransition(wechseln);
    const ende = () => { c.remove(); laeuft = false; };
    uebergang.ready.then(() => {
      const bilder = Array.from({ length: SCHRITTE + 1 }, (_, i) => ({ clipPath: form(i / SCHRITTE), offset: i / SCHRITTE }));
      const lauf = document.documentElement.animate(bilder, { duration: DAUER, fill: 'both', pseudoElement: '::view-transition-new(root)' });
      const bild = () => {
        const t = klemm((lauf.currentTime || 0) / DAUER);
        male(t);
        if (t < 1 && c.isConnected) requestAnimationFrame(bild);
      };
      bild();
    }, () => {});
    uebergang.finished.then(ende, ende);
  };
})();
