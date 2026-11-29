/* ===== All external contact links — edit here only ===== */
const LINKS = {
  telegram: 'https://t.me/familiar_studio',        // public channel «Familiar Studio»
  order:    'https://t.me/familiarstudiobot?start=order', // order bot: forwards requests to the owner (bot/order_bot.py)
  tiktokRu: 'https://www.tiktok.com/@roflotekafamiliar',
  tiktokEn: 'https://www.tiktok.com/@familiarstudio',
};

/* ===== EN texts (RU lives in the HTML) ===== */
const EN = {
  'skip': 'Skip to content',
  'gauge': 'depth', 'm': 'm',
  'nav.formats': 'Formats', 'nav.tiktok': 'TikTok', 'nav.order': 'Order',
  'hero.kicker': 'Animated shorts studio · YouTube · TikTok',
  'hero.title': 'History and science, <em>drawn</em> in&nbsp;a&nbsp;minute',
  'hero.lead': 'We dive from the top of Everest to the ocean floor, set legions out on a map and stand rockets in one row. Short vertical videos where the hard part is clear from the first frame.',
  'hero.watch': 'Watch', 'hero.order': 'Order a video',
  'hero.cap': 'a frame from Down We Go: how deep before it crushes you',
  'stat.1n': '1,000,000+', 'stat.2n': '~293,000', 'stat.3n': '~67,000',
  'stat.1': 'views on Spuskaemsya, the Russian twin of Down We Go',
  'stat.2': 'on the most-watched Spuskaemsya video',
  'stat.3': 'on the top Battle Traps video',
  'stat.note': 'YouTube, public videos, late November 2026',
  'formats.num': '— formats',
  'formats.title': 'Every channel is <em>its own world</em>',
  'formats.lead': 'Each format runs on two channels, Russian and English. The frames below are from our own videos.',
  'c.descent.badge': '1,000,000+ views',
  'c.descent.t': 'Down We Go',
  'c.descent.d': 'Dives with a depth gauge on screen: from the top of Everest to the bottom of the Mariana Trench, metre by metre, and what we meet on the way.',
  'c.epic.badge': 'top video ~67,000',
  'c.epic.t': 'Battle Traps',
  'c.epic.d': 'Famous battles where one side walked into a trap. Pharsalus, Leuctra — on the map and on the field.',
  'c.lineup.t': 'Size Lineup',
  'c.lineup.d': 'We line up things you can’t compare by eye: rockets from the V-2 to the Saturn V, birds taller than a person.',
  'c.oneday.t': 'A Day Back Then',
  'c.oneday.d': 'One day from the past: say, a London knocker-up, paid to make sure workers got up on time.',
  'c.roundhead.t': 'Myth Doodles',
  'c.roundhead.d': 'Myths everybody believes, taken apart. For example, where the horned Viking helmets came from.',
  'c.shelf.t': 'Top Shelf',
  'c.shelf.d': 'Icebergs and tier lists: from what everyone knows to the facts at the bottom. Titanic, Chernobyl, WWII tanks.',
  'c.museum.badge': 'new',
  'c.museum.t': 'Familiar Museum',
  'c.museum.d': 'Absurd formats built on old paintings and photos: a podcast of two marble busts, a tour for aliens, history on Tinder.',
  'tt.num': '— TikTok and Telegram',
  'tt.title': 'You can also <em>scroll</em> us',
  'tt.rofl.t': 'Rofloteka',
  'tt.rofl.d': 'Humour in Russian',
  'tt.edits.d': 'Edits in English',
  'tt.soon.t': 'Down We Go',
  'tt.soon.d': 'Dives on TikTok',
  'tt.soon.b': 'soon',
  'tg.title': 'Studio news and new videos',
  'tg.text': 'A new video is out or a new format starts — we post it in the channel.',
  'tg.btn': 'Open the channel',
  'o.num': '— made to order',
  'o.title': 'We’ll tell your story <em>the same way</em>',
  'o.lead': 'A short vertical animated video, 30–60 seconds: history, science, a product explainer, a brand story. We draw the animation ourselves — no AI-generated images.',
  's1.t': 'Request', 's1.d': 'Tell us what the video is about and who it’s for. A couple of sentences is enough.',
  's2.t': 'Script for approval', 's2.d': 'We send the text and the idea of how to show it. We start drawing once you say yes.',
  's3.t': 'Video', 's3.d': 'We draw, animate, voice it and mix the sound.',
  's4.t': 'Revisions', 's4.d': 'You watch the finished video and tell us what to change.',
  'price.t': 'Price', 'price.d': 'Price — after we discuss the task.',
  'f.title': 'Request',
  'f.name': 'Name', 'f.name.ph': 'What should we call you',
  'f.contact': 'Contact', 'f.contact.ph': 'Telegram, email or phone',
  'f.about': 'What the video is about', 'f.about.ph': 'Topic, audience, where it will be shown',
  'f.deadline': 'Deadline <i>— if any</i>', 'f.deadline.ph': 'e.g. by December 20',
  'f.budget': 'Budget <i>— if any</i>', 'f.budget.ph': 'a rough figure',
  'f.err': 'Please fill in your name, contact and the topic.',
  'f.submit': 'Copy the request and open Telegram',
  'f.hint': 'The form sends nothing by itself: it copies the request text and opens our Telegram — just paste it into the chat.',
  'f.ok': 'Request text copied. In the chat that opens, press Start and paste it — we reply right there.',
  'f.fallback': 'Couldn’t copy automatically — select the text below and copy it by hand.',
  'f.open': 'Open Telegram again ↗',
  'foot.yt': 'YouTube channels',
};

const META = {
  ru: { title: 'Familiar — студия анимированных шортсов',
        req: ['Заявка на ролик — Familiar', 'Имя', 'Контакт', 'О чём ролик', 'Срок', 'Бюджет'] },
  en: { title: 'Familiar — animated shorts studio',
        req: ['Video request — Familiar', 'Name', 'Contact', 'What the video is about', 'Deadline', 'Budget'] },
};

/* ===== links ===== */
document.querySelectorAll('[data-link]').forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
});

/* ===== i18n ===== */
const RU = {};
document.querySelectorAll('[data-i18n]').forEach(el => { RU[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll('[data-i18n-ph]').forEach(el => { RU[el.dataset.i18nPh] = el.placeholder; });

let lang = 'ru';
function setLang(l) {
  lang = l;
  const dict = l === 'en' ? EN : RU;
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v;
  });
  document.title = META[l].title;
  try { localStorage.setItem('familiar-lang', l); } catch (e) {}
}
document.querySelector('.lang').addEventListener('click', () => setLang(lang === 'ru' ? 'en' : 'ru'));
(function initLang() {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('familiar-lang'); } catch (e) {}
  const l = q || saved;
  if (l === 'en') setLang('en');
})();

/* ===== reveal on scroll ===== */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* ===== depth gauge: page scroll = dive to 10 916 m ===== */
const fill = document.querySelector('.gauge__fill');
const num = document.querySelector('.gauge__num');
const MAX_DEPTH = 10916;
let ticking = false;
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  const p = h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0;
  fill.style.height = (p * 100) + '%';
  num.textContent = Math.round(p * MAX_DEPTH).toLocaleString('ru-RU');
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ===== pause hero video when off screen / reduced motion ===== */
const vid = document.querySelector('.phone__video');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vid.removeAttribute('autoplay'); vid.pause(); }
else if (io) {
  new IntersectionObserver(([e]) => { e.isIntersecting ? vid.play().catch(() => {}) : vid.pause(); }).observe(vid);
}

/* ===== order form: compose text -> clipboard -> open Telegram ===== */
const form = document.getElementById('order-form');
form.addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = form.elements;
  const req = ['name', 'contact', 'about'];
  let ok = true;
  req.forEach(n => {
    const bad = !f[n].value.trim();
    f[n].closest('.field').classList.toggle('bad', bad);
    if (bad) ok = false;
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
  if (!copied) {
    out.focus(); out.select();
    try { copied = document.execCommand('copy'); } catch (e) {}
  }
  form.querySelector('.form__ok').hidden = !copied;
  form.querySelector('.form__fallback').hidden = copied;
  if (!copied) { out.focus(); out.select(); }
  done.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
form.addEventListener('input', e => {
  const fld = e.target.closest('.field');
  if (fld && e.target.value.trim()) fld.classList.remove('bad');
});
