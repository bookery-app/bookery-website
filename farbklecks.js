// Farbwechsel mit Klecksen: erst spritzt die neue Farbe über den Bildschirm, dann wird
// die Farbwelt gewechselt und die Kleckse geben die umgefärbte Seite wieder frei.
// Bei „Bewegung reduzieren“ wird nur umgefärbt.
(() => {
  const DECKEN = 520, ZEIGEN = 420;
  let laeuft = false;
  const raus = t => 1 - Math.pow(1 - t, 3);
  const zwischen = (a, b) => a + Math.random() * (b - a);

  // Ein Klecks: unrunder Umriss mit ein paar Spritzern drumherum.
  function klecks(x, y, r, start, farbe) {
    const rand = Array.from({ length: 11 }, () => zwischen(.78, 1.22));
    const spritzer = Array.from({ length: 9 }, () => ({ w: zwischen(0, Math.PI * 2), d: zwischen(1.15, 1.75), r: zwischen(.04, .13) }));
    return { x, y, r, start, farbe, rand, spritzer };
  }

  function male(ctx, k, groesse) {
    if (groesse <= 0) return;
    const n = k.rand.length, p = i => {
      const w = (i % n) / n * Math.PI * 2, r = k.r * groesse * k.rand[i % n];
      return [k.x + Math.cos(w) * r, k.y + Math.sin(w) * r];
    };
    const mitte = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    ctx.beginPath();
    ctx.moveTo(...mitte(p(0), p(1)));
    for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(...p(i), ...mitte(p(i), p(i + 1)));
    ctx.fill();
    for (const s of k.spritzer) {
      const d = k.r * groesse * s.d;
      ctx.beginPath();
      ctx.arc(k.x + Math.cos(s.w) * d, k.y + Math.sin(s.w) * d, k.r * groesse * s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  window.bookeryKlecks = (x, y, farben, wechseln) => {
    if (laeuft) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return wechseln();
    const c = document.createElement('canvas'), ctx = c.getContext && c.getContext('2d');
    if (!ctx) return wechseln();
    laeuft = true;
    const b = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = b * dpr; c.height = h * dpr;
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:' + h + 'px;z-index:1000;pointer-events:none';
    ctx.scale(dpr, dpr);
    document.body.appendChild(c);

    // Kleckse in einem lockeren Raster, damit der ganze Bildschirm voll wird.
    const spalten = b > 700 ? 5 : 3, zeilen = b > 700 ? 3 : 5;
    const zb = b / spalten, zh = h / zeilen, reich = Math.hypot(zb, zh) * .82, weit = Math.hypot(b, h);
    const alle = [klecks(x, y, reich * 1.2, 0, farben[0])];
    for (let i = 0; i < spalten; i++) for (let j = 0; j < zeilen; j++) {
      const kx = (i + zwischen(.3, .7)) * zb, ky = (j + zwischen(.3, .7)) * zh;
      const start = Math.hypot(kx - x, ky - y) / weit * .45 + zwischen(0, .08);
      alle.push(klecks(kx, ky, reich * zwischen(.95, 1.15), start, farben[(i + j * 2) % farben.length]));
    }

    // Vorneweg tupft es überall: viele kleine Punkte in beiden Tönen.
    for (let i = 0, n = b > 700 ? 70 : 40; i < n; i++) {
      alle.push(klecks(zwischen(0, b), zwischen(0, h), zwischen(5, 30), zwischen(0, .3), farben[i % farben.length]));
    }

    let gewechselt = false, fertig = false;
    const wechsle = () => { if (!gewechselt) { gewechselt = true; wechseln(); } };
    const ende = () => { if (fertig) return; fertig = true; wechsle(); c.remove(); laeuft = false; };
    const t0 = performance.now();
    const bild = () => {
      if (fertig) return;
      const t = performance.now() - t0;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, b, h);
      if (t < DECKEN) {
        const f = t / DECKEN;
        for (const k of alle) { ctx.fillStyle = k.farbe; male(ctx, k, raus(Math.min(1, Math.max(0, (f - k.start) / .45)))); }
        // Letzte Lücken schließen
        if (f > .85) { ctx.globalAlpha = (f - .85) / .15; ctx.fillStyle = farben[0]; ctx.fillRect(0, 0, b, h); ctx.globalAlpha = 1; }
      } else {
        wechsle();
        const f = Math.min(1, (t - DECKEN) / ZEIGEN);
        ctx.fillStyle = farben[0];
        ctx.globalAlpha = 1 - Math.max(0, (f - .7) / .3);
        ctx.fillRect(0, 0, b, h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'destination-out';
        for (const k of alle) male(ctx, k, 1.35 * raus(Math.min(1, Math.max(0, (f - k.start * .7) / .6))));
        if (f >= 1) return ende();
      }
      requestAnimationFrame(bild);
    };
    requestAnimationFrame(bild);
    // Falls der Browser nicht zeichnet (Tab im Hintergrund): trotzdem wechseln und aufräumen.
    setTimeout(ende, DECKEN + ZEIGEN + 600);
  };
})();
