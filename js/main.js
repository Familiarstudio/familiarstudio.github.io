/* ===== All external contact links — edit here only ===== */
const LINKS = {
  telegram: 'https://t.me/familiar_studio',        // public channel «Familiar Studio»
  order:    'https://t.me/familiarstudiobot?start=order', // order bot: forwards requests to the owner (bot/order_bot.py)
  tiktokRu: 'https://www.tiktok.com/@roflotekafamiliar',
  tiktokEn: 'https://www.tiktok.com/@familiarstudio',
};
const FAM = window.FAM || { top: [], more: [], views: {} };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches && !/[?&]motion=1/.test(location.search); // ?motion=1 = test the JS motion anyway

/* ===== EN texts (RU lives in the HTML) ===== */
const EN = {
  'skip': 'Skip to content',
  'gauge': 'depth', 'm': 'm',
  'nav.top': 'Best', 'nav.formats': 'Formats', 'nav.tiktok': 'New & TikTok', 'nav.order': 'Order a video',
  'hero.title': 'History and science, drawn in&nbsp;a&nbsp;minute',
  'hero.lead': 'We dive from the top of Everest to the ocean floor, set legions out on a map and stand rockets in one row. One-minute vertical videos where the hard part is clear from the first frame.',
  'hero.watch': 'Watch the videos', 'hero.order': 'Order a video',
  'hero.cap': 'Down We Go: how deep before it crushes you',
  'stat.1': 'views on our Russian channels',
  'stat.2': 'on the most-watched video',
  'stat.3': 'YouTube channels, RU and EN',
  'stat.note': 'YouTube, 30 Nov 2026',
  'sea': '0 m · sea level',
  'top.title': 'The Kola Borehole video has', 'top.title2': 'views',
  'top.lead': 'The rest in descending order: the twelve most-watched videos, one or two per channel, all on our Russian channels. Drag the strip; a frame opens the video on YouTube.',
  'top.note': 'the bar under each frame is views, all on one scale',
  'formats.lead': 'Seven formats, each with two channels, Russian and English:',
  'chan': 'channel:', 'chan.en': 'English channel:',
  'c.descent.t': 'Down We Go',
  'c.descent.d': 'Dives with a depth gauge on screen: from the top of Everest to the bottom of the Mariana Trench, metre by metre, and what we meet on the way. The studio’s most-watched format, over a million views.',
  'd.1': 'From the top of Everest to the ocean floor',
  'd.2': 'The Titanic lies here',
  'd.3n': '4 km', 'd.3': 'The deepest mine in the world',
  'd.4': 'Bottom of the Mariana Trench. How deep before it crushes you',
  'd.5n': '12 km', 'd.5': 'The Kola Borehole. The rock fought back',
  'c.descent.w': 'Watch: 12&nbsp;km into the Earth',
  'c.epic.t': 'Battle Traps',
  'c.epic.q': '“Seven thousand horsemen charged at Caesar. He had hidden the answer in advance.”',
  'c.epic.d': 'Famous battles where one side walked into a trap. Pharsalus, Leuctra: first on the map, then on the field.',
  'c.epic.w': 'Watch Pharsalus', 'c.epic.cap': 'the hidden line, drawn by hand',
  'c.lineup.t': 'Size Lineup',
  'c.lineup.d': 'We line up things you can’t compare by eye: rockets from the V-2 to the Saturn V, birds taller than a person.',
  'c.lineup.w': 'Watch: the bird with no wings', 'c.lineup.note': 'and this is you',
  'c.oneday.t': 'A Day Back Then',
  'c.oneday.d': 'One day from the past. A London knocker-up with a long pole goes out before dawn: she was paid to get workers up on time. And for a Roman legionary the hardest part of the day is not the battle but the shovel.',
  'c.oneday.w': 'Watch a legionary’s day', 'c.oneday.c1': 'London, before dawn', 'c.oneday.c2': 'Rome, dawn and 20&nbsp;kg of kit',
  'c.roundhead.t': 'Myth Doodles',
  'm.1': 'Summer comes when the Earth is closer to the Sun.', 'm.2': 'Vikings wore horned helmets.',
  'c.roundhead.d': 'Myths everybody believes, taken apart and drawn the way it really was. For example, where the horned Viking helmets came from.',
  'c.roundhead.w': 'Watch where summer comes from', 'stamp': 'NOPE,<br>NOT SO',
  'c.shelf.t': 'Top Shelf',
  'c.shelf.d': 'Icebergs and tier lists: from what everyone knows to the facts at the bottom. Titanic, Chernobyl, WWII tanks.',
  'c.shelf.self': 'We put ourselves on the shelves too: the studio’s formats by views on the Russian channels. Top Shelf itself landed near the bottom. We left it there.',
  'c.shelf.w': 'Watch the Bermuda Triangle iceberg',
  'c.museum.t': 'Familiar Museum',
  'c.museum.d': 'Absurd formats built on old paintings and photos. On display:',
  'c.museum.l1': '<b>A podcast</b> of two marble busts', 'c.museum.l2': '<b>A guided tour</b> for aliens', 'c.museum.l3': '<b>History on Tinder</b>',
  'c.museum.w': 'Enter the museum',
  'more.title': 'Eighteen more formats. The quietest one so far has',
  'more.lead': 'The studio’s newer formats. The links go to the English channels; each one has a Russian twin.',
  'tg.title': 'Just out on our channels',
  'tg.text': 'The studio’s latest videos on YouTube; a frame opens the video.',
  'tg.btn': 'Open the channel', 'o.kicker': 'Order a video',
  'otg.text': 'Studio news, new formats and every new video (the channel is in Russian). Follow it to see how we work before you order.',
  'tt.title': 'Three accounts on TikTok:',
  'tt.rofl.d': 'Rofloteka, humour in Russian',
  'tt.edits.d': 'Familiar Edits, edits in English',
  'tt.soon.d': 'Down We Go, the dives, now on TikTok (Russian)',
  'o.bottom': 'the bottom',
  'o.title': 'Give us your topic in two sentences. We’ll draw a 30–60 second video out of it',
  'o.lead': 'History, science, a product explainer or a brand story. We draw and animate it ourselves; there are no AI-generated images in the frame.',
  'o.flow': 'First we send the script and how we plan to show it. We start drawing once you say yes. Then animation, voice and sound, and you tell us what to change. We name the price once we have discussed the task.',
  'f.name': 'Name', 'f.name.ph': 'What should we call you',
  'f.contact': 'Contact', 'f.contact.ph': 'Telegram, email or phone',
  'f.about': 'What the video is about', 'f.about.ph': 'Topic, audience, where it will be shown',
  'f.deadline': 'Deadline, if any', 'f.deadline.ph': 'e.g. by December 20',
  'f.budget': 'Budget, if any', 'f.budget.ph': 'a rough figure',
  'f.err': 'Please fill in your name, contact and the topic.',
  'f.submit': 'Copy the request and open Telegram',
  'f.hint': 'The form sends nothing by itself: it copies the request text and opens our Telegram bot. Then just paste the text into the chat.',
  'f.ok': 'Request text copied. In the chat that opens, press Start and paste it; we reply right there.',
  'f.fallback': 'Couldn’t copy automatically. Select the text below and copy it by hand.',
  'f.open': 'Open Telegram again',
  'foot.yt': 'YouTube channels', 'foot.privacy': 'Privacy Policy',
};

const META = {
  ru: { title: 'Familiar — студия анимированных шортсов', views: 'просм.',
        req: ['Заявка на ролик — Familiar', 'Имя', 'Контакт', 'О чём ролик', 'Срок', 'Бюджет'] },
  en: { title: 'Familiar — animated shorts studio', views: 'views',
        req: ['Video request — Familiar', 'Name', 'Contact', 'What the video is about', 'Deadline', 'Budget'] },
};
const nf = n => n.toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU');
const ruViews = n => { const a = n % 100, b = n % 10; return (a > 10 && a < 20) ? 'просмотров' : b === 1 ? 'просмотр' : (b > 1 && b < 5) ? 'просмотра' : 'просмотров'; };

/* ===== links ===== */
document.querySelectorAll('[data-link]').forEach(a => { const url = LINKS[a.dataset.link]; if (url) a.href = url; });

/* ===== i18n ===== */
const RU = {};
document.querySelectorAll('[data-i18n]').forEach(el => { RU[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll('[data-i18n-ph]').forEach(el => { RU[el.dataset.i18nPh] = el.placeholder; });

let lang = 'ru';
function setLang(l) {
  lang = l;
  const dict = l === 'en' ? EN : RU;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
  document.title = META[l].title;
  document.querySelector('.gauge__tick').dataset.label = l === 'en' ? 'Titanic · 3,800' : 'Титаник · 3 800';
  try { localStorage.setItem('familiar-lang', l); } catch (e) {}
  splitTitle(true); fillViews(); fillMore(); buildStrip(); buildTier(); fillFresh();
  if (io) document.querySelectorAll('.tier').forEach(t => t.classList.add('in'));
}
document.querySelector('.lang').addEventListener('click', () => setLang(lang === 'ru' ? 'en' : 'ru'));

/* ===== hero title: words arrive one by one, on twos ===== */
const title = document.querySelector('.hero__title');
function splitTitle(instant) {
  let i = 0;
  const wrap = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/([ \t\n]+)/); // a no-break space keeps its two words in one piece
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^[ \t\n]+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = p; frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) wrap(n);
    });
  };
  wrap(title);
  if (instant) title.querySelectorAll('.w').forEach(w => w.style.animationDelay = '0s');
  title.classList.add('go');
}

/* ===== reveal on scroll ===== */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* ===== odometers: digits roll into place when the readout comes into view ===== */
function odometer(el) {
  const to = +el.dataset.to, txt = (el.dataset.pre || '') + to.toLocaleString('ru-RU') + (el.dataset.plus || '');
  el.setAttribute('aria-label', txt);
  el.innerHTML = '';
  let k = 0;
  [...txt].forEach(ch => {
    if (/\d/.test(ch)) {
      const d = document.createElement('span'); d.className = 'd'; d.setAttribute('aria-hidden', 'true');
      const col = document.createElement('span'); col.style.setProperty('--dl', (k++ * 0.07) + 's');
      col.innerHTML = '0123456789'.split('').map(x => `<b>${x}</b>`).join('');
      col.dataset.n = ch; d.appendChild(col); el.appendChild(d);
    } else {
      const s = document.createElement('span'); s.className = /\s/.test(ch) ? 'sp' : ''; s.setAttribute('aria-hidden', 'true');
      s.textContent = /\s/.test(ch) ? '' : ch; el.appendChild(s);
    }
  });
}
const odos = [...document.querySelectorAll('.odo')];
odos.forEach(odometer);
function spin(el) { el.querySelectorAll('.d > span').forEach(c => c.style.transform = `translateY(-${+c.dataset.n * 10}%)`); }
if (reduce || !io) odos.forEach(spin);
else {
  const oio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => spin(e.target), 500); oio.unobserve(e.target); } }), { threshold: .2 });
  odos.forEach(o => oio.observe(o));
}

/* ===== real channel views wherever a block asks for them ===== */
function fillViews() {
  document.querySelectorAll('[data-views]').forEach(el => {
    const v = FAM.views[el.dataset.views];
    if (v != null) el.textContent = `RU · ${nf(v)} ${META[lang].views}`;
  });
  const top = Math.max(0, ...FAM.top.map(v => v.v));
  document.querySelectorAll('[data-views-top]').forEach(el => el.textContent = nf(top));
  const tt = document.querySelector('[data-i18n="top.title2"]');
  if (tt && lang === 'ru') { const b = top % 10, a = top % 100; tt.textContent = (b > 1 && b < 5 && !(a > 10 && a < 20)) ? 'раза' : 'раз'; }
}

/* ===== the 18 newer formats, with the honest small numbers ===== */
function fillMore() {
  const ul = document.querySelector('.more__list'); if (!ul) return;
  const vals = FAM.more.map(m => FAM.views[m.f] || 0);
  const max = Math.max(1, ...vals);
  ul.innerHTML = FAM.more.map(m => {
    const id = lang === 'en' ? m.iden : m.idru, name = lang === 'en' ? m.en : m.ru, v = FAM.views[m.f] || 0;
    const label = !v ? (lang === 'en' ? 'just started' : 'только начал') : `<i style="--w:${(v / max * 60).toFixed(1)}px"></i>${nf(v)}`;
    return `<li><a href="https://www.youtube.com/channel/${id}" target="_blank" rel="noopener"><span class="n">${name}</span><span class="v">${label}</span></a></li>`;
  }).join('');
  const nonzero = vals.filter(v => v > 0), min = nonzero.length ? Math.min(...nonzero) : 0;
  const out = document.querySelector('[data-min-views]');
  if (out && min) out.textContent = lang === 'en' ? `${nf(min)} views` : `${nf(min)} ${ruViews(min)}`;
}

/* ===== the studio's own tier list (По полочкам): formats ranked by real RU views ===== */
const TIER_ITEMS = [
  { f: 'descent', ru: 'Спускаемся', en: 'Down We Go', img: 'img/descent.webp', href: '#f-descent' },
  { f: 'epic', ru: 'Битва-ловушка', en: 'Battle Traps', img: 'img/epic.webp', href: '#f-epic' },
  { f: 'map', img: 'img/top/Qubxnyu_YyM.webp' },
  { f: 'roundhead', ru: 'Нет, не так', en: 'Myth Doodles', img: 'img/roundhead.webp', href: '#f-myth' },
  { f: 'warmap', img: 'img/top/tT3ku6wTBWA.webp' },
  { f: 'inside', img: 'img/top/-tPkOeP3DUA.webp' },
  { f: 'lineup', ru: 'Размеры в ряд', en: 'Size Lineup', img: 'img/lineup.webp', href: '#f-lineup' },
  { f: 'oneday', ru: 'Один день тогда', en: 'A Day Back Then', img: 'img/oneday.webp', href: '#f-oneday' },
  { f: 'shelf', ru: 'По полочкам', en: 'Top Shelf', img: 'img/top/DJN2UfRhCW0.webp', href: '#f-shelf', me: true },
  { f: 'museum', ru: 'Familiar Музей', en: 'Familiar Museum', img: 'img/top/9Tdhx2j3Hic.webp', href: '#f-museum' },
  { f: 'body', img: 'img/top/b7WMXhLvzD8.webp' },
  { f: 'table', img: 'img/top/XDyo0cS4zak.webp' },
  { f: 'scale', img: 'img/top/yrM1OgxAcbs.webp' },
];
const TIERS = [
  { t: 'S', min: 1e6, c: '#ff7f7f', ru: 'от 1 млн', en: '1M+' },
  { t: 'A', min: 5e4, c: '#ffbf7f', ru: 'от 50 тыс.', en: '50K+' },
  { t: 'B', min: 25e3, c: '#ffdf7f', ru: 'от 25 тыс.', en: '25K+' },
  { t: 'C', min: 1e4, c: '#ffff7f', ru: 'от 10 тыс.', en: '10K+' },
  { t: 'D', min: 0, c: '#bfff7f', ru: 'меньше', en: 'less' },
];
function buildTier() {
  const box = document.querySelector('.tier'); if (!box) return;
  const items = TIER_ITEMS.map(it => {
    const m = FAM.more.find(x => x.f === it.f);
    return { ...it, v: FAM.views[it.f] || 0,
      name: lang === 'en' ? (it.en || (m && m.en)) : (it.ru || (m && m.ru)),
      href: it.href || (m ? `https://www.youtube.com/channel/${lang === 'en' ? m.iden : m.idru}` : '#formats'), ext: !it.href && m };
  }).sort((a, b) => b.v - a.v);
  let k = 0;
  box.innerHTML = TIERS.map((T, i) => {
    const hi = i ? TIERS[i - 1].min : Infinity;
    const row = items.filter(x => x.v >= T.min && x.v < hi);
    return `<div class="tier__row" role="row"><div class="tier__lbl" role="rowheader" style="background:${T.c}">${T.t}<small>${lang === 'en' ? T.en : T.ru}</small></div>
      <div class="tier__cells" role="cell">${row.map(x => `<a class="tier__it${x.me ? ' me' : ''}" style="--k:${k++}" href="${x.href}"${x.ext ? ' target="_blank" rel="noopener"' : ''}>
        <img src="${x.img}" alt="" loading="lazy" width="74" height="100"><span class="nm">${x.name}</span><span class="vw">${nf(x.v)}</span></a>`).join('')}</div></div>`;
  }).join('');
}

/* ===== film strip of the most-watched videos: drifts by itself, scroll speeds it up, drag to scrub ===== */
const strip = document.querySelector('.strip'), track = document.querySelector('.strip__track');
let stripW = 0;
function frameHTML(v, i, max, ghost) {
  const t = lang === 'en' ? v.en : v.t, ch = lang === 'en' ? v.en : v.ch;
  return `<a class="frame" href="https://youtube.com/shorts/${v.id}" target="_blank" rel="noopener"${ghost ? ' tabindex="-1" aria-hidden="true"' : ''}>
    <div class="frame__img"><img src="img/top/${v.id}.webp" alt="" loading="lazy" width="405" height="720"><span class="frame__rank">${String(i + 1).padStart(2, '0')}</span></div>
    <div class="frame__bar"><i style="--w:${(v.v / max * 100).toFixed(2)}%"></i></div>
    <p class="frame__code"><span>${ch}</span><b>${nf(v.v)}</b></p>
    ${lang === 'en' ? '' : `<p class="frame__t">${t}</p>`}</a>`;
}
function buildStrip() {
  if (!track || !FAM.top.length) return;
  const max = Math.max(...FAM.top.map(v => v.v));
  const list = [...FAM.top].sort((a, b) => b.v - a.v);
  track.innerHTML = list.map((v, i) => frameHTML(v, i, max)).join('') + list.map((v, i) => frameHTML(v, i, max, true)).join('');
  requestAnimationFrame(() => { stripW = track.scrollWidth / 2; });
}
let pos = 0, vel = 0, hover = false, drag = null, lastY = scrollY;
if (strip) {
  strip.addEventListener('pointerenter', () => hover = true);
  strip.addEventListener('pointerleave', () => { hover = false; });
  strip.addEventListener('pointerdown', e => { drag = { x: e.clientX, p: pos, moved: 0 }; strip.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx)); pos = drag.p - dx; });
  addEventListener('pointerup', () => { if (drag) strip.classList.remove('drag'); setTimeout(() => drag = null, 0); });
  strip.addEventListener('click', e => { if (drag && drag.moved > 6) e.preventDefault(); }, true);
  strip.addEventListener('dragstart', e => e.preventDefault());
}
function tickStrip() {
  if (stripW) {
    const dy = scrollY - lastY; lastY = scrollY;
    vel = vel * 0.9 + Math.abs(dy) * 0.12;
    if (!drag) pos += (hover ? 0.08 : 0.45) + vel;
    pos = ((pos % stripW) + stripW) % stripW;
    track.style.transform = `translate3d(${-pos}px,0,0)`;
  }
  requestAnimationFrame(tickStrip);
}

/* ===== fresh videos (data/fresh.json is written by the announce bot every 30 min) ===== */
let fresh = null;
function fillFresh() {
  const box = document.querySelector('.fresh'); if (!box || !fresh || !fresh.length) return;
  box.querySelector('.fresh__row').innerHTML = fresh.slice(0, 10).map(v =>
    `<a href="https://youtube.com/${v.short ? 'shorts/' : 'watch?v='}${v.id}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${v.id}/${v.short ? 'oar2' : 'mqdefault'}.jpg" alt="" loading="lazy"><span>${v.title.replace(/[<>&]/g, '')}</span></a>`).join('');
  box.hidden = false;
}
fetch('data/fresh.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { fresh = j && j.videos; fillFresh(); }).catch(() => {});

/* ===== depth gauge: 0 m at the hero's waterline, 10 916 m at the bottom of the page; the sun over "A Day Back Then" ===== */
const gauge = document.querySelector('.gauge'), fill = document.querySelector('.gauge__fill'), num = document.querySelector('.gauge__num');
const sea = document.querySelector('.sea'), day = document.querySelector('.fx--oneday');
const MAX_DEPTH = 10916;
let ticking = false;
function onScroll() {
  const surface = sea ? sea.getBoundingClientRect().bottom + scrollY - innerHeight * 0.5 : 0;
  const h = document.documentElement.scrollHeight - innerHeight - surface;
  const p = h > 0 ? Math.min(1, Math.max(0, (scrollY - surface) / h)) : 0;
  fill.style.height = (p * 100) + '%';
  const m = Math.round(p * MAX_DEPTH);
  num.textContent = m.toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU');
  gauge.classList.toggle('past-titanic', m >= 3800);
  gauge.classList.toggle('above', scrollY < surface);
  if (day && !reduce) {
    const r = day.getBoundingClientRect();
    const s = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    day.style.setProperty('--sun', (Math.round(s * 24) / 24).toFixed(3)); // the sun moves in steps, like a drawn one
  }
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
if (reduce && day) day.style.setProperty('--sun', '.5');

/* ===== hero video: pause off screen; timecode follows the real playback ===== */
const vid = document.querySelector('.screen__video'), tc = document.querySelector('.tc');
if (reduce) { vid.removeAttribute('autoplay'); vid.pause(); }
else if (io) new IntersectionObserver(([e]) => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); }).observe(vid);
const p2 = n => String(n).padStart(2, '0');
function tcTick() {
  const t = vid.currentTime || 0;
  tc.textContent = `00:00:${p2(Math.floor(t))}:${p2(Math.floor((t % 1) * 24))}`;
  requestAnimationFrame(tcTick);
}

/* ===== order form: compose text -> clipboard -> open Telegram ===== */
const form = document.getElementById('order-form');
form.addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = form.elements;
  let ok = true;
  ['name', 'contact', 'about'].forEach(n => {
    const fld = f[n].closest('.field'), bad = !f[n].value.trim();
    fld.classList.remove('bad'); if (bad) { void fld.offsetWidth; fld.classList.add('bad'); ok = false; }
  });
  form.querySelector('.form__err').hidden = ok;
  if (!ok) { form.querySelector('.field.bad input, .field.bad textarea').focus(); return; }

  const L = META[lang].req;
  const lines = [L[0], '', `${L[1]}: ${f.name.value.trim()}`, `${L[2]}: ${f.contact.value.trim()}`, `${L[3]}: ${f.about.value.trim()}`];
  if (f.deadline.value.trim()) lines.push(`${L[4]}: ${f.deadline.value.trim()}`);
  if (f.budget.value.trim()) lines.push(`${L[5]}: ${f.budget.value.trim()}`);
  const text = lines.join('\n');

  // start the copy while the page still has focus, then open Telegram in the same click
  let copied = false;
  const out = form.querySelector('.form__out');
  out.value = text;
  const copyP = (navigator.clipboard && window.isSecureContext)
    ? navigator.clipboard.writeText(text).then(() => true, () => false)
    : Promise.resolve(false);
  window.open(LINKS.order, '_blank', 'noopener');
  copied = await copyP;
  const done = form.querySelector('.form__done');
  done.hidden = false;
  if (!copied) { out.focus(); out.select(); try { copied = document.execCommand('copy'); } catch (e) {} }
  form.querySelector('.form__ok').hidden = !copied;
  form.querySelector('.form__fallback').hidden = copied;
  if (!copied) { out.focus(); out.select(); }
  done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
form.addEventListener('input', e => { const fld = e.target.closest('.field'); if (fld && e.target.value.trim()) fld.classList.remove('bad'); });

/* ===== start ===== */
(function init() {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('familiar-lang'); } catch (e) {}
  if ((q || saved) === 'en') { setLang('en'); }
  else { splitTitle(false); fillViews(); fillMore(); buildStrip(); buildTier(); }
  onScroll();
  if (!reduce) { requestAnimationFrame(tickStrip); requestAnimationFrame(tcTick); }
  else { tc.textContent = '00:00:00:00'; }
  addEventListener('resize', () => { stripW = track ? track.scrollWidth / 2 : 0; onScroll(); });
})();
