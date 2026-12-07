(() => {
  // Farbwelten aus der App (ThemePalette), jeweils [hell, dunkel].
  const P = {
    sage:     { paper:['#E6F6E8','#16241B'], card:['#FAFCF6','#26382D'], border:['#D6EDDA','#3D5744'], chip:['#E7F6E9','#314434'], ink:['#283C34','#FAFBFA'], muted:['#7D8379','#BFC4BD'], accent:['#47785B','#AFD0BB'], soft:['#A4BC9C','#799D72'], 'accent-card':['#D2F2DD','#223E2A'] },
    rose:     { paper:['#F9E4E9','#241619'], card:['#FEF7F8','#3E282F'], border:['#F2D1D9','#65414B'], chip:['#FAE5EA','#4C333A'], ink:['#4A2B33','#FCF9F9'], muted:['#8C7479','#C5B7BA'], accent:['#B0405F','#EEB0C1'], soft:['#E2A5B4','#B77E8C'], 'accent-card':['#F6D1DB','#4A2832'] },
    lavender: { paper:['#EAE4F9','#191625'], card:['#F9F7FE','#2F2A42'], border:['#DAD2F1','#4D456C'], chip:['#EAE5F9','#3B3551'], ink:['#342E48','#F9F9FB'], muted:['#7C7790','#BBB8C5'], accent:['#634EA8','#C3B7EE'], soft:['#B2A4DD','#9185BC'], 'accent-card':['#DBD2F6','#332B50'] },
    sky:      { paper:['#E4EFF9','#151D25'], card:['#F7FBFE','#26313D'], border:['#D1E2F2','#3B4F60'], chip:['#E5F0F9','#2F3D4C'], ink:['#24384A','#FAFBFC'], muted:['#728290','#B6BFC7'], accent:['#336A98','#A4C8E5'], soft:['#99BCD8','#6894B5'], 'accent-card':['#D0E5F6','#233648'] },
    peach:    { paper:['#F9EBE1','#241A14'], card:['#FEFAF5','#3B2E26'], border:['#F2DBCC','#5E4939'], chip:['#FAECE2','#4A382D'], ink:['#4A3226','#FCFBF9'], muted:['#8D7A6E','#C7BCB5'], accent:['#B8511B','#F0B694'], soft:['#E6B18E','#C2825B'], 'accent-card':['#F6DDCE','#442F21'] },
    graphite: { paper:['#EAEDEF','#191A1C'], card:['#FBFCFD','#2D2E31'], border:['#DCE0E2','#484B51'], chip:['#EBEDEF','#393A3E'], ink:['#2B2B2E','#FAFAFB'], muted:['#7A7A7F','#BABABE'], accent:['#4B5B6B','#B5C1CE'], soft:['#B4BEC7','#838F9B'], 'accent-card':['#DEE4EA','#2E3238'] },
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Farbwelt: gemerkt wie auf den anderen Seiten
  let current = 'sage';
  try { current = localStorage.getItem('bookery.palette') || 'sage'; } catch (e) {}
  if (!P[current]) current = 'sage';
  function apply() {
    const pal = P[current], i = dark.matches ? 1 : 0;
    const set = (k, v) => root.style.setProperty('--' + k, v);
    set('accent', pal.accent[i]); set('brand', pal.accent[0]); set('ink', pal.ink[i]); set('soft', pal.soft[i]);
    set('paper', i ? pal.card[1] : pal.paper[0]); set('surface', i ? pal.card[1] : '#FFFFFF');
    set('page', i ? pal.paper[1] : '#FBFCF9'); set('foot', pal.paper[1]); set('rule', i ? pal.border[1] : pal.border[0]);
    $$('meta[name="theme-color"]').forEach(m => m.setAttribute('content', i ? pal.paper[1] : '#FBFCF9'));
    $$('.ic').forEach(img => img.src = 'icons/' + current + '.png');
    dispatchEvent(new CustomEvent('bookery:palette', { detail: current }));
  }
  apply();
  dark.addEventListener('change', apply);
  // Farbwahl: gilt für die ganze Seite und breitet sich als Welle von der Stelle des Antippens aus.
  window.bookeryFarbe = (id, el, danach) => {
    if (!P[id] || (id === current && !danach)) return;
    const wechseln = () => {
      current = id;
      try { localStorage.setItem('bookery.palette', current); } catch (e) {}
      apply();
      if (danach) danach();
    };
    if (!window.bookeryWelle) return wechseln();
    const r = el.getBoundingClientRect();
    window.bookeryWelle(r.left + r.width / 2, r.top + r.height / 2, P[id].accent[0], wechseln);
  };
  // Eingang mit der Farbwahl: solange er offen ist, ruht der Rest der Seite.
  const rest = () => $$('body > .bar, body > main, body > footer');
  const offen = () => root.classList.contains('farbwahl');
  const sperren = an => rest().forEach(e => { e.inert = an; });
  const oeffnen = () => {
    root.classList.add('farbwahl');
    sperren(true);
    $('#icons button').focus({ preventScroll: true });
  };
  const schliessen = () => {
    root.classList.remove('farbwahl');
    sperren(false);
    if (location.hash === '#farben') history.replaceState(null, '', location.pathname + location.search);
    dispatchEvent(new CustomEvent('bookery:los'));
  };
  $$('#icons button').forEach(b => b.addEventListener('click', () => window.bookeryFarbe(b.dataset.p, b, schliessen)));
  $$('a[href="#farben"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); oeffnen(); }));
  addEventListener('hashchange', () => { if (location.hash === '#farben') oeffnen(); });

  // Story im Kopf
  // Alle Bilder der Story in Tönen der gewählten Farbwelt (dunkel genug für weiße Schrift)
  const toene = id => {
    const a = P[id].accent[0], tinte = P[id].ink[0];
    return [a, `color-mix(in srgb, ${a} 62%, ${tinte})`, `color-mix(in srgb, ${a} 84%, #000)`, `color-mix(in srgb, ${a} 42%, ${tinte})`, tinte];
  };
  let colors = toene(current);
  const slides = $$('.slide'), bars = $$('#bars b'), pause = $('.pause'), DUR = 3800;
  let idx = 0, done = 0, last = null, paused = reduce;
  const go = n => {
    idx = (n + slides.length) % slides.length; done = 0;
    slides.forEach((s, k) => s.classList.toggle('on', k === idx));
    bars.forEach((b, k) => { b.style.width = k < idx ? '100%' : '0'; });
    $('#k2').style.setProperty('--s', colors[idx]);
  };
  const tick = t => {
    if (!paused && !offen() && last !== null) {
      done += Math.min(t - last, 100);
      bars[idx].style.width = Math.min(100, done / DUR * 100) + '%';
      if (done >= DUR) go(idx + 1);
    }
    last = t;
    requestAnimationFrame(tick);
  };
  const label = () => { pause.textContent = paused ? '▶' : '❚❚'; pause.setAttribute('aria-label', paused ? 'Abspielen' : 'Anhalten'); };
  $('.tap.next').addEventListener('click', () => go(idx + 1));
  $('.tap.prev').addEventListener('click', () => go(idx - 1));
  pause.addEventListener('click', () => { paused = !paused; label(); });
  label(); go(0); requestAnimationFrame(tick);
  // Die Story beginnt erst, wenn die Farbe gewählt ist.
  addEventListener('bookery:los', () => go(0));
  if (offen()) oeffnen();
  addEventListener('bookery:palette', e => {
    colors = toene(e.detail);
    $('#k2').style.setProperty('--s', colors[idx]);
  });

  // Inhaltsverzeichnis aufklappen
  $$('.toc button').forEach(b => b.addEventListener('click', () => {
    const li = b.parentElement, open = li.classList.toggle('open');
    b.setAttribute('aria-expanded', open); li.lastElementChild.hidden = !open;
  }));

  // Kontaktformular (Server: api/testen.py). Klappt das Senden nicht, geht es per E-Mail.
  const form = $('#cform'), note = $('#cnote'), mail = $('#cmail'), text = $('#ctext'), send = $('.send');
  const noteHTML = note.innerHTML;
  const say = (t, bad) => { note.textContent = t; note.classList.toggle('error', !!bad); };
  [mail, text].forEach(f => f.addEventListener('input', () => {
    f.removeAttribute('aria-invalid'); note.innerHTML = noteHTML; note.classList.remove('error');
  }));
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const badMail = !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(mail.value.trim()), empty = !text.value.trim();
    mail.setAttribute('aria-invalid', badMail); text.setAttribute('aria-invalid', empty);
    if (badMail) { say('Bitte gib deine E-Mail-Adresse an, damit wir antworten können.', true); return mail.focus(); }
    if (empty) { say('Schreib uns kurz, worum es geht.', true); return text.focus(); }
    send.disabled = true; send.textContent = 'Wird gesendet …';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
      if (!res.ok) throw new Error('server');
      form.reset(); say('Danke, ist angekommen. Wir antworten per E-Mail, schau auch im Spam-Ordner nach.');
    } catch (e) {
      say('Das hat gerade nicht geklappt. ', true);
      const link = document.createElement('a');
      link.href = 'mailto:support@bookery-app.de?subject=bookery&body=' + encodeURIComponent(text.value.trim());
      link.textContent = 'Per E-Mail senden';
      note.append(link);
    } finally { send.disabled = false; send.textContent = 'Nachricht senden'; }
  });

  // Lesefortschritt
  const pages = $$('main [data-name]').filter(p => p.dataset.name !== 'Farben');
  $('#of').textContent = pages.length;
  const onScroll = () => {
    $('#prog').style.width = (root.scrollTop / (root.scrollHeight - root.clientHeight) * 100 || 0) + '%';
    let i = 0; pages.forEach((p, k) => { if (p.getBoundingClientRect().top < innerHeight * .4) i = k; });
    $('#pgn').textContent = i + 1; $('#sect').textContent = pages[i].dataset.name;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Kommt man von außen mit #preis o. ä. herein, springt Safari ohne scroll-padding-top
  // und der Abschnitt rutscht unter die Kopfzeile. Nach dem Laden einmal genau hinscrollen,
  // außer man hat schon selbst gescrollt.
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    let moved = false;
    ['wheel', 'touchmove', 'keydown'].forEach(t => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
    const align = () => {
      if (moved) return;
      const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      scrollTo({ top: target.getBoundingClientRect().top + scrollY - pad, behavior: 'instant' });
    };
    requestAnimationFrame(align);
    addEventListener('load', () => requestAnimationFrame(align), { once: true });
  }

})();
