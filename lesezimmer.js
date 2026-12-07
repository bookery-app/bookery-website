// „Bau dir dein Lesezimmer“ auf der Startseite. Läuft abgekapselt (Shadow DOM), damit
// seine Stile den Rest der Seite nicht berühren. Alles bleibt im Browser, nichts wird gesendet.
(() => {
const host = document.getElementById('lesezimmer');
if (!host || !host.attachShadow) return;
const B = {"store":"https://apps.apple.com/app/id6819163618","appleLogo":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701\"/></svg>","features":[{"h":"Fortschritt im Blick","p":"Du weißt immer, wo du stehst und wie viel noch vor dir liegt – ohne selbst zu rechnen, auch bei E‑Books und Hörbüchern."},{"h":"Dein Treppchen","p":"Deine drei Lieblingsbücher stehen ganz oben – und du hast sie immer im Blick."},{"h":"Regale wie zu Hause","p":"Du stellst jedes Buch an seinen Platz – in bis zu zehn Regalen, so sortiert, wie du willst. Ein Wisch, und du stehst vor dem nächsten."},{"h":"Lesesitzungen","p":"Du merkst, wie viel Zeit du dir wirklich zum Lesen nimmst – und bleibst leichter dran."},{"h":"Dein Lesejahr","p":"Du erlebst dein Lesejahr noch einmal wie einen kleinen Film und hast am Ende ein Bild, das du mit anderen teilen kannst."},{"h":"Deine Lesehistorie","p":"Du findest jedes gelesene Buch wieder und weißt noch nach Jahren, wann du es gelesen hast und wie es dir gefiel."},{"h":"Notizen zum Buch","p":"Gedanken, Zitate und Figuren gehen dir nicht verloren – sie warten beim Buch, wenn du später zurückblickst."},{"h":"Reihen als Ordner","p":"Suchst du eine Buchreihe, liegen alle Bände in einem Ordner – in der richtigen Reihenfolge, deutsche Ausgaben zuerst."},{"h":"Kosten im Blick","p":"Du siehst, was du im Jahr für Bücher ausgibst und was deine Bibliothek wert ist. Für gedruckte Bücher schlägt bookery den Preis gleich vor."},{"h":"Empfehlungen für dich","p":"Du entdeckst dein nächstes Buch, ohne lange zu suchen – und niemand wertet dafür dein Leseverhalten aus."},{"h":"Widget, auch im Auto","p":"Dein aktuelles Buch ist immer nur einen Blick entfernt: auf dem Home-Bildschirm und ab iOS 26 auch in CarPlay."},{"h":"Wunschliste","p":"Du vergisst keinen Buchtipp mehr und weißt im Buchladen sofort, was du lesen wolltest."},{"h":"Abbrechen erlaubt","p":"Du musst dich durch kein Buch quälen: Leg es ohne schlechtes Gewissen weg und lies weiter, wenn dir danach ist."},{"h":"Schnell aufgenommen","p":"Ein neues Buch steht in Sekunden im Regal – ohne Titel, Cover oder Seitenzahl abzutippen. Strichcode scannen oder suchen, auf Wunsch nur in deiner Sprache."},{"h":"Bücher an Freunde schicken","p":"Du gibst einen Buchtipp in Sekunden weiter, und deine Freunde finden das Buch sofort."},{"h":"Umzug aus Bookie, Goodreads oder Kindle","p":"Du fängst nicht bei null an: Deine bisherige Bibliothek zieht mit um – aus Bookie und Goodreads samt Sternen, Lesedaten und Notizen, aus Kindle mit deinem Lesestand."},{"h":"Backup als Datei","p":"Deine Bibliothek bleibt dir erhalten, auch wenn du das iPhone wechselst oder es verloren geht. bookery erinnert dich ab und zu daran."}],"palettes":[{"id":"sage","name":"Salbei","accent":"#47785B","paper":"#E6F6E8","soft":"#A4BC9C","ink":"#283C34","dark":"#16241B"},{"id":"rose","name":"Rosé","accent":"#B0405F","paper":"#F9E4E9","soft":"#E2A5B4","ink":"#4A2B33","dark":"#241619"},{"id":"lavender","name":"Lavendel","accent":"#634EA8","paper":"#EAE4F9","soft":"#B2A4DD","ink":"#342E48","dark":"#191625"},{"id":"sky","name":"Himmel","accent":"#336A98","paper":"#E4EFF9","soft":"#99BCD8","ink":"#24384A","dark":"#151D25"},{"id":"peach","name":"Pfirsich","accent":"#B8511B","paper":"#F9EBE1","soft":"#E6B18E","ink":"#4A3226","dark":"#241A14"},{"id":"graphite","name":"Graphit","accent":"#4B5B6B","paper":"#EAEDEF","soft":"#B4BEC7","ink":"#2B2B2E","dark":"#191A1C"}]};
const CSS = "*{box-sizing:border-box;margin:0}\n\n\nimg{display:block;max-width:100%;height:auto}\na{color:inherit;text-underline-offset:3px}\nbutton{font:inherit;color:inherit}\np{max-width:58ch}\nh1,h2,h3,.serif{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}\nh1{font-size:clamp(2.3rem,4.2vw,3.5rem);line-height:1.06}\nh2{font-size:clamp(1.8rem,3vw,2.4rem);line-height:1.1}\nh3{font-size:1.18rem;line-height:1.25}\n\n:focus-visible{outline:3px solid var(--accent,#47785B);outline-offset:3px;border-radius:6px}\n.asb{display:inline-flex;align-items:center;gap:9px;background:#000;color:#fff;border-radius:12px;padding:8px 16px 8px 12px;text-decoration:none}\n.asb svg{width:22px;height:22px}.asb small{display:block;font-size:.64rem;line-height:1}.asb b{font-size:1.08rem;line-height:1.15;font-weight:600}\n@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition-duration:0s!important;animation:none!important}}\n:host{display:block;color:var(--ink);font:16px/1.55 var(--sans);text-align:left}\n[hidden]{display:none!important}\nbutton{cursor:pointer;border:0;background:none}\n.cv{display:block;aspect-ratio:2/3;object-fit:cover;border-radius:3px 7px 7px 3px;box-shadow:0 14px 26px -12px rgba(0,0,0,.55)}\n.head{width:min(1180px,100% - 32px);margin:auto;padding:70px 0 36px;text-align:center}\n.head h2{font-size:clamp(2.7rem,7.4vw,6rem);line-height:.98;letter-spacing:-.035em;text-wrap:balance}\n.head p{margin:18px auto 0;font:400 1.22rem/1.5 var(--serif);max-width:34em}\n.stage{width:min(1180px,100% - 32px);margin:auto;display:grid;grid-template-columns:360px minmax(0,1fr);gap:28px;align-items:start}\n.stage.done{grid-template-columns:minmax(0,1fr)}\n.stage.done .chooser{display:none}\n\n/* Auswahl: der Kartenstapel */\n.chooser{position:sticky;top:80px;text-align:center;overflow:clip;overflow-clip-margin:30px}\n.deck{position:relative;height:500px}\n.card{position:absolute;inset:0 0 34px;border-radius:30px;background:var(--bg);color:#fff;display:flex;flex-direction:column;padding:22px;text-align:left;box-shadow:0 30px 50px -28px rgba(0,0,0,.55);touch-action:pan-y;user-select:none;cursor:grab;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .32s}\n.card.drag{transition:none;cursor:grabbing}\n.card .vis{flex:1;min-height:0;pointer-events:none}\n.card h3{font-size:1.75rem;line-height:1.05;margin-bottom:8px}.card p{font-size:.93rem;line-height:1.5}\n.verd{position:absolute;top:20px;padding:7px 16px;border-radius:12px;background:#fff;font:700 1.1rem var(--sans);opacity:0}\n.verd.yes{left:20px;color:#2f7d4f;rotate:-10deg}.verd.no{right:20px;color:#777;rotate:10deg}\n.choose{display:flex;gap:10px;justify-content:center}\n.choose button{flex:1;padding:14px 10px;border-radius:99px;font-weight:600;background:var(--surface);border:1.5px solid var(--rule);color:var(--ink)}\n.choose .y{background:var(--ink);color:var(--page);border-color:var(--ink)}\n.skip{display:flex;gap:18px;justify-content:center;margin-top:14px;font-size:.92rem}.skip button{text-decoration:underline;color:var(--ink)}\n.tally{margin:12px auto 0;font:italic 1rem var(--serif)}\n\n/* Das Zimmer */\n.room{background:var(--wall);border-radius:34px;padding:22px;min-height:560px;transition:background-color .5s}\n.roomhead{display:flex;flex-wrap:wrap;gap:14px 24px;align-items:center;justify-content:space-between;margin-bottom:18px}\n.roomhead h3{font-size:clamp(1.7rem,3.4vw,2.8rem);line-height:1.05}\n.tools{display:flex;flex-wrap:wrap;gap:14px;align-items:center}\n.tools input{font:400 1rem var(--sans);color:var(--ink);background:var(--surface);border:1.5px solid transparent;border-radius:99px;padding:10px 16px;width:170px}\n.dots{display:flex;gap:7px}.dots button{width:30px;height:30px;border-radius:50%;background:var(--c);transition:transform .25s cubic-bezier(.2,.9,.3,1.8)}\n.dots button[aria-pressed=true]{transform:scale(1.2);box-shadow:0 0 0 3px var(--surface),0 0 0 5px var(--ink)}\n.empty{display:grid;place-items:center;text-align:center;min-height:430px;font:400 1.5rem/1.4 var(--serif);opacity:.6;padding:20px}\n.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));grid-auto-flow:dense;gap:12px}\n.tile{border-radius:22px;padding:18px;background:var(--bg);color:#fff;display:flex;flex-direction:column;gap:12px;min-width:0;min-height:250px;animation:land .55s cubic-bezier(.2,.9,.3,1.4) both;transition:background-color .5s}\n@keyframes land{from{opacity:0;transform:translateY(-40px) scale(.8) rotate(-4deg)}}\n.tile h4{margin:0;font:400 1.3rem/1.15 var(--serif)}\n.tile .vis{flex:1}\n.wide{grid-column:span 2}.full{grid-column:1/-1}\n@media (max-width:520px){.wide{grid-column:1/-1}}\n.prog{display:flex;gap:16px;align-items:flex-end}.prog .cv{width:80px;flex:none}.prog>div{flex:1;min-width:0}\n.num{font:400 4rem/.9 var(--serif);font-variant-numeric:tabular-nums;letter-spacing:-.04em}\ninput[type=range]{width:100%;accent-color:#fff;height:32px}\n.time{font:400 3.4rem/1 var(--serif);font-variant-numeric:tabular-nums;text-align:center;margin:auto 0}\n.go{align-self:center;background:#fff;color:#1C1F26;font-weight:600;border-radius:99px;padding:11px 26px}\n.go.on{background:#ff5d52;color:#fff}\n.stars{display:flex;justify-content:center;margin:auto 0}.stars button{font-size:2.1rem;line-height:1;color:rgba(255,255,255,.35);padding:2px}\n.stars button.on{color:#FFD866}\n.verdict{text-align:center;font:400 1.15rem var(--serif);margin-bottom:auto}\n.pod{display:flex;gap:10px;justify-content:center;align-items:flex-end;margin-top:auto}\n.pod div{width:72px;display:grid;justify-items:center;gap:5px}.pod .cv{width:100%}\n.pod em{width:100%;font-style:normal;font:400 1.4rem var(--serif);text-align:center;background:rgba(255,255,255,.18);border-radius:8px 8px 0 0}\n.pod .slot{width:100%;aspect-ratio:2/3;border:2px dashed rgba(255,255,255,.5);border-radius:6px}\n.pick{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.pick button{padding:0;width:38px}.pick button:disabled{opacity:.25}\n.rack{display:grid;grid-template-columns:repeat(8,1fr);gap:4px 8px;background:#8a5a34;padding:8px;border-radius:12px}\n.rack button{background:#4d2f19;border-bottom:8px solid #b27a4a;padding:8px 4px 0;display:flex;align-items:flex-end;justify-content:center;aspect-ratio:2/3.3}\n.rack .cv{width:100%;transition:transform .25s}.rack button.sel .cv{transform:translateY(-8px);outline:3px solid #FFD866}\n@media (max-width:700px){.rack{grid-template-columns:repeat(4,1fr)}}\n.hint{font-size:.85rem;opacity:.85}\n\n/* Abschluss */\n.outro{width:min(760px,100% - 32px);margin:auto;text-align:center;padding:56px 0 40px}\n.outro h3{font-size:clamp(2.2rem,5vw,3.8rem);line-height:1.02;letter-spacing:-.03em}\n.outro p{margin:18px auto 0;font:400 1.2rem/1.55 var(--serif)}\n.outro .asb{margin-top:26px}\n.outro .again{display:block;margin:18px auto 0;text-decoration:underline;color:var(--ink)}\n\n/* Bilder zu den Funktionen  */\n.vis{display:grid;place-items:center;align-content:center;gap:14px;width:100%;text-align:center;container-type:inline-size}\n.vis .huge{font:400 22cqw/1 var(--serif);letter-spacing:-.03em;font-variant-numeric:tabular-nums}\n.vis .mid{font:400 11cqw/1.1 var(--serif)}\n.vis .sm{font:600 4.6cqw var(--sans);opacity:.85}\n.fan{display:flex;justify-content:center;align-items:flex-end}\n.fan .cv{width:27cqw;margin-inline:-2cqw;rotate:calc(var(--n)*9deg);translate:0 calc(var(--a)*2cqw)}\n.line{width:70cqw;height:3.4cqw;border-radius:9px;background:rgba(255,255,255,.3)}.line i{display:block;height:100%;width:65%;background:#fff;border-radius:9px}\n.shelfv{width:80cqw;display:grid;gap:3cqw}.shelfv div{display:flex;justify-content:center;gap:2cqw;border-bottom:2.4cqw solid #8a5a34;padding-bottom:0}.shelfv .cv{width:16cqw;border-radius:2px;box-shadow:none}\n.bars{display:flex;align-items:flex-end;gap:2cqw;height:24cqw}.bars i{width:5cqw;background:#fff;border-radius:3px}\n.note{background:#fff;color:#2b2b2e;border-radius:4cqw;padding:6cqw;width:70cqw;font:italic 6.4cqw/1.4 var(--serif);text-align:left;rotate:-3deg}\n.widget{background:#fff;color:#2b2b2e;border-radius:9cqw;width:54cqw;aspect-ratio:1;padding:6cqw;display:grid;place-items:center;gap:2cqw;font:600 6cqw var(--sans)}.widget .cv{width:19cqw}\n.scan{position:relative;width:62cqw;height:34cqw;background:#fff;border-radius:3cqw;overflow:hidden}\n.scan::before{content:\"\";position:absolute;inset:5cqw 6cqw;background:repeating-linear-gradient(90deg,#111 0 .9cqw,transparent .9cqw 1.8cqw,#111 1.8cqw 2.3cqw,transparent 2.3cqw 4cqw)}\n.scan::after{content:\"\";position:absolute;left:0;right:0;height:.9cqw;background:#ff3b30;animation:scan 1.8s ease-in-out infinite alternate}\n@keyframes scan{from{top:12%}to{top:86%}}\n.bubble{background:#fff;color:#2b2b2e;border-radius:6cqw 6cqw 6cqw 1cqw;padding:4cqw;display:flex;gap:3cqw;align-items:center;font:600 5cqw var(--sans);text-align:left}.bubble .cv{width:15cqw}\n.file{background:#fff;color:#2b2b2e;width:32cqw;height:41cqw;border-radius:3cqw;clip-path:polygon(0 0,70% 0,100% 23%,100% 100%,0 100%);display:grid;place-items:center;font:600 4.4cqw var(--sans)}.file img{width:17cqw;border-radius:4cqw}\n.gone{filter:grayscale(1) brightness(.8);rotate:8deg;width:34cqw}\n\n.bars{display:flex}@keyframes pop{from{opacity:0;transform:scale(.4)}}\n\n@media (max-width:860px){\n  .head{padding-top:44px}\n  .stage{grid-template-columns:minmax(0,1fr)}\n  .chooser{position:static;width:min(380px,100%);margin:auto}\n  .deck{height:min(520px,70svh)}\n  .stage:not(.done) .room{min-height:0;padding:16px}\n  .stage:not(.done) .roomhead .tools,.stage:not(.done) .empty{display:none}\n  .stage:not(.done) .roomhead{margin:0}.stage:not(.done) .roomhead h3{font-size:1.15rem}\n  .stage:not(.done) .tiles{display:none}\n  .room{padding:16px}.tools input{width:150px}\n}\n.intro{margin:0 auto 34px;text-align:center;font:400 1.22rem/1.5 var(--serif);max-width:34em;padding:0 16px}";
const HTML = "<p class=\"intro\">Hol dir, was du beim Lesen brauchst, und probier es gleich aus. Nach rechts wischen heißt: kommt rein.</p>\n<div class=\"stage\" id=\"stage\">\n  <div class=\"chooser\">\n    <div class=\"deck\" id=\"deck\"></div>\n    <div class=\"choose\"><button type=\"button\" id=\"no\">Brauch ich nicht</button><button type=\"button\" class=\"y\" id=\"yes\">Rein damit</button></div>\n    <p class=\"tally\" id=\"tally\" aria-live=\"polite\"></p>\n    <div class=\"skip\"><button type=\"button\" id=\"all\">Alles rein</button><button type=\"button\" id=\"fin\">Fertig</button></div>\n  </div>\n  <section class=\"room\" id=\"room\" aria-label=\"Dein Lesezimmer\">\n    <div class=\"roomhead\">\n      <h3 id=\"roomname\">Dein Lesezimmer</h3>\n      <div class=\"tools\"><input id=\"name\" maxlength=\"18\" placeholder=\"Dein Vorname\" aria-label=\"Dein Vorname, freiwillig\" autocomplete=\"off\"><div class=\"dots\" id=\"dots\" role=\"group\" aria-label=\"Wandfarbe\"></div></div>\n    </div>\n    <div class=\"empty\" id=\"empty\">Noch leer.<br>Such dir links etwas aus.</div>\n    <div class=\"tiles\" id=\"tiles\"></div>\n  </section>\n</div>\n\n<div class=\"outro\" id=\"outro\" hidden></div>";
const root = host.attachShadow({ mode: 'open' });
const build = () => {
root.innerHTML = '<style>' + CSS + '</style>' + HTML;
const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
const fill = (s, fn) => { $(s).innerHTML = fn(); };
const F = B.features, pal = B.palettes;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const src = n => `covers/${String(n).padStart(2, '0')}.jpg`;
const cv = (n, extra = '') => `<img class="cv" src="${src(n)}" alt="" draggable="false" ${extra}>`;
const fan = ns => `<div class="fan">${ns.map((n, i) => { const d = i - (ns.length - 1) / 2; return cv(n, `style="--n:${d};--a:${Math.abs(d)}"`); }).join('')}</div>`;

// Ein Bild je Funktion
const art = [
  () => fan([1]) + '<div class="mid">Seite 268</div><div class="line"><i></i></div><div class="sm">noch 144 Seiten</div>',
  () => fan([11, 3, 15]) + '<div class="mid">🥈 🥇 🥉</div>',
  () => `<div class="shelfv">${[[1,2,3,4],[5,6,7,8],[10,11,12,13]].map(r => `<div>${r.map(n => cv(n)).join('')}</div>`).join('')}</div>`,
  () => '<div class="huge">24:13</div><div class="sm">Lesesitzung läuft</div>',
  () => '<div class="huge">2026</div><div class="sm">Ab 12. Dezember</div>',
  () => fan([15]) + '<div class="mid">★★★★☆</div>',
  () => '<div class="note">„Diese Stelle am Leuchtturm. Unbedingt nochmal lesen.“</div>',
  () => fan([10, 11, 12]) + '<div class="sm">Band 1, 2, 3</div>',
  () => '<div class="mid">86,40 €</div><div class="bars">' + [30,55,20,45,70,40,95].map(h => `<i style="height:${h}%"></i>`).join('') + '</div>',
  () => fan([5, 17, 22]) + '<div class="sm">Für dich</div>',
  () => `<div class="widget">${cv(1)}<span>65 %</span></div>`,
  () => fan([18, 19, 24]) + '<div class="mid">♡</div>',
  () => `<img class="cv gone" src="${src(9)}" alt=""><div class="sm">Abgebrochen, und das ist okay</div>`,
  () => '<div class="scan"></div><div class="sm">Strichcode scannen</div>',
  () => `<div class="bubble">${cv(6)}<span>Das musst<br>du lesen!</span></div>`,
  () => '<div class="mid">Goodreads<br>↓<br>bookery</div>',
  () => '<div class="file"><img src="logo.png" alt=""><span>.bookery</span></div>'
];

const vis = i => `<div class="vis">${art[i]()}</div>`;

// Farbwelten: Wand und Kacheln
let palette = 0;
try { palette = Math.max(0, pal.findIndex(p => p.id === localStorage.getItem('bookery.palette'))); } catch (e) {}
const dark = matchMedia('(prefers-color-scheme: dark)');
const shade = i => `color-mix(in srgb, ${pal[palette].accent} ${[100, 78, 60][i % 3]}%, ${[pal[palette].ink, '#000', '#111'][i % 3]})`;
const paint = () => {
  const p = pal[palette];
  $('#room').style.setProperty('--wall', dark.matches ? p.dark : p.paper);
  $$('.tile').forEach(t => t.style.setProperty('--bg', shade(+t.dataset.n)));
  $$('#dots button').forEach((b, k) => b.setAttribute('aria-pressed', k === palette));
};

// Kacheln zum Ausprobieren
const live = {
  0: ['wide', t => { t.insertAdjacentHTML('beforeend', `<div class="prog"><img class="cv" src="${src(1)}" alt=""><div><div class="num">268</div><p class="hint"></p></div></div><input type="range" min="0" max="412" value="268" aria-label="Gelesene Seiten">`);
    const r = t.querySelector('input'), f = () => { t.querySelector('.num').textContent = r.value; t.querySelector('.hint').textContent = +r.value >= 412 ? 'Geschafft!' : `von 412, noch ${412 - r.value} Seiten`; }; r.oninput = f; f(); }],
  3: ['', t => { t.insertAdjacentHTML('beforeend', '<div class="time">00:00</div><button class="go" type="button">Lesen starten</button>');
    const b = t.querySelector('.go'); let s = 0, h = null;
    b.onclick = () => { if (h) { clearInterval(h); h = null; } else { s = 0; t.querySelector('.time').textContent = '00:00'; h = setInterval(() => { if (!t.isConnected) return clearInterval(h); s++; t.querySelector('.time').textContent = `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000); }
      b.textContent = h ? 'Stoppen' : 'Lesen starten'; b.classList.toggle('on', !!h); }; }],
  5: ['', t => { t.insertAdjacentHTML('beforeend', `<div class="stars" role="group" aria-label="Bewertung">${[1,2,3,4,5].map(n => `<button type="button" aria-label="${n} Sterne">★</button>`).join('')}</div><p class="verdict">Wie war’s?</p>`);
    const bs = [...t.querySelectorAll('.stars button')];
    bs.forEach((b, i) => b.onclick = () => { bs.forEach((x, k) => x.classList.toggle('on', k <= i)); t.querySelector('.verdict').textContent = ['Nicht meins.', 'Ging so.', 'Gut.', 'Richtig gut.', 'Lieblingsbuch!'][i]; }); }],
  1: ['wide', t => { t.insertAdjacentHTML('beforeend', '<div class="pod"></div><div class="pick"></div>');
    let top = [];
    const draw = () => {
      t.querySelector('.pod').innerHTML = [[1,'2',34],[0,'1',52],[2,'3',22]].map(([k, n, h]) => `<div>${top[k] ? cv(top[k]) : '<span class="slot"></span>'}<em style="height:${h}px">${n}</em></div>`).join('');
      t.querySelectorAll('.pick button').forEach(b => b.disabled = top.includes(+b.dataset.b));
    };
    t.querySelector('.pick').innerHTML = [3,11,15,5,17,21].map(n => `<button type="button" data-b="${n}" aria-label="Buch aufs Treppchen">${cv(n)}</button>`).join('');
    t.querySelectorAll('.pick button').forEach(b => b.onclick = () => { if (top.length >= 3) top = []; top.push(+b.dataset.b); draw(); });
    draw(); }],
  2: ['full', t => { t.insertAdjacentHTML('beforeend', '<div class="rack"></div><p class="hint">Tipp ein Buch an und dann seinen neuen Platz.</p>');
    let r = [1,2,3,4,5,6,7,8,10,11,12,13,14,15,0,0], sel = null;
    const draw = () => {
      t.querySelector('.rack').innerHTML = r.map((n, i) => `<button type="button" class="${i === sel ? 'sel' : ''}" aria-label="Platz ${i + 1}">${n ? cv(n) : ''}</button>`).join('');
      t.querySelectorAll('.rack button').forEach((b, i) => b.onclick = () => { if (sel === null) { if (r[i]) sel = i; } else { [r[sel], r[i]] = [r[i], r[sel]]; sel = null; } draw(); });
    };
    draw(); }]
};

let i = 0, mine = [], busy = false, done = false;
const add = k => {
  mine.push(k);
  const [size, play] = live[k] || ['', null];
  const t = document.createElement('article');
  t.className = 'tile ' + size; t.dataset.n = mine.length - 1;
  t.innerHTML = `<h4>${F[k].h}</h4>`;
  if (play) play(t); else t.insertAdjacentHTML('beforeend', vis(k));
  $('#tiles').append(t); $('#empty').hidden = true; paint(); name();
};
const name = () => {
  const n = $('#name').value.trim(), count = mine.length === 1 ? '1 Sache' : `${mine.length} Sachen`;
  $('#roomname').textContent = (n ? `${n}${/[sßxz]$/i.test(n) ? '’' : 's'} Lesezimmer` : 'Dein Lesezimmer') + (!done && mine.length ? ` (${count})` : '');
};
const finish = () => {
  done = true; $('#stage').classList.add('done'); name();
  if (!mine.length) $('#empty').innerHTML = 'Ein leeres Zimmer ist auch ein Anfang.';
  const n = $('#name').value.trim();
  $('#outro').hidden = false;
  $('#outro').innerHTML = `<h3>${n ? `Schön hast du’s, ${n.replace(/[<>&]/g, '')}.` : 'Schön hast du’s.'}</h3>
    <p>In der App richtest du dich genauso ein: deine Farbe, dein E-Reader, Hörbücher, Lesetimer und Empfehlungen. Und alles aus diesem Zimmer ist schon dabei, auch das, was du weggewischt hast.</p>
    <p>14 Tage gratis, dann einmalig 2,99 €. Viel Spaß beim Lesen.</p>
    <a class="asb" href="${B.store}">${B.appleLogo}<span><small>Laden im</small><b>App Store</b></span></a>
    <button type="button" class="again">Neu einrichten</button>`;
  $('.again').onclick = () => { build(); host.scrollIntoView({ block: 'start' }); };
  $('#stage').scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
};

const draw = () => {
  $('#deck').innerHTML = [2, 1, 0].filter(d => i + d < F.length).map(d => { const k = i + d;
    return `<article class="card" style="--bg:${pal[k % 6].accent};transform:translateY(${d * 14}px) scale(${1 - d * .05});z-index:${3 - d}"${d ? ' inert' : ''}>${vis(k)}<h3>${F[k].h}</h3><p>${F[k].p}</p><span class="verd yes">Rein damit</span><span class="verd no">Lieber nicht</span></article>`; }).join('');
  $('#tally').textContent = `Karte ${Math.min(i + 1, F.length)} von ${F.length}`;
  const top = $('#deck .card:not([inert])'); if (top) drag(top);
};
const decide = yes => {
  const top = $('#deck .card:not([inert])'); if (!top || busy || done) return;
  busy = true; top.classList.remove('drag');
  top.querySelector(yes ? '.verd.yes' : '.verd.no').style.opacity = 1;
  top.style.transform = `translate(${yes ? 130 : -130}%, 30px) rotate(${yes ? 18 : -18}deg)`; top.style.opacity = 0;
  setTimeout(() => { if (yes) add(i); i++; busy = false; if (i >= F.length) finish(); else draw(); }, reduce ? 0 : 280);
};
function drag(card) {
  let x0 = null, dx = 0;
  card.onpointerdown = e => { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.classList.add('drag'); };
  card.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    card.querySelector('.verd.yes').style.opacity = Math.max(0, dx / 90); card.querySelector('.verd.no').style.opacity = Math.max(0, -dx / 90); };
  card.onpointerup = card.onpointercancel = () => { if (x0 === null) return; x0 = null; card.classList.remove('drag');
    if (Math.abs(dx) > 90) decide(dx > 0); else { card.style.transform = ''; card.querySelectorAll('.verd').forEach(v => v.style.opacity = 0); } };
}
$('#yes').onclick = () => decide(true);
$('#no').onclick = () => decide(false);
$('#all').onclick = () => { if (busy) return; for (; i < F.length; i++) add(i); finish(); };
$('#fin').onclick = () => { if (!busy) finish(); };
$('#name').oninput = () => { name(); if (done) { const n = $('#name').value.trim().replace(/[<>&]/g, ''); $('#outro h3').textContent = n ? `Schön hast du’s, ${n}.` : 'Schön hast du’s.'; } };
dark.addEventListener('change', paint);
host.addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.composedPath()[0].tagName)) return; if (e.key === 'ArrowRight') decide(true); if (e.key === 'ArrowLeft') decide(false); });
fill('#dots', () => pal.map(p => `<button type="button" style="--c:${p.accent}" aria-label="${p.name}"></button>`).join(''));
$$('#dots button').forEach((b, k) => b.onclick = () => { palette = k; paint(); });
draw(); paint();
};
build();
})();
