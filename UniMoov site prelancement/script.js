// ---------- Langues ----------
const LANGS = ['fr', 'en', 'es', 'it', 'de'];
const dict = window.UM_I18N || {};
const store = {
  get() { try { return localStorage.getItem('um-lang'); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem('um-lang', v); } catch (e) { /* stockage indisponible */ } }
};

// Le français est relu depuis la page, pour qu'on puisse y revenir.
const fr = dict.fr || (dict.fr = {});
document.querySelectorAll('[data-i18n]').forEach(el => { fr[el.dataset.i18n] ??= el.innerHTML; });
document.querySelectorAll('[data-i18n-ph]').forEach(el => { fr[el.dataset.i18nPh] ??= el.placeholder; });
document.querySelectorAll('[data-i18n-aria]').forEach(el => { fr[el.dataset.i18nAria] ??= el.getAttribute('aria-label'); });
document.querySelectorAll('[data-i18n-content]').forEach(el => { fr[el.dataset.i18nContent] ??= el.content; });

let lang = 'fr';
const t = key => (dict[lang] && dict[lang][key]) ?? fr[key] ?? key;

function applyLang(next) {
  lang = LANGS.includes(next) ? next : 'fr';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.querySelectorAll('[data-i18n-content]').forEach(el => { el.content = t(el.dataset.i18nContent); });
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = lang;
  const note = document.getElementById('ctaNote');
  if (note) note.textContent = '';
}

function detectLang() {
  const saved = store.get();
  if (LANGS.includes(saved)) return saved;
  const prefs = navigator.languages || [navigator.language || 'fr'];
  for (const p of prefs) {
    const code = String(p).slice(0, 2).toLowerCase();
    if (LANGS.includes(code)) return code;
  }
  return 'fr';
}

applyLang(detectLang());
document.getElementById('langSelect').addEventListener('change', e => {
  applyLang(e.target.value);
  store.set(lang);
});

// ---------- Navigation ----------
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setMenu(open) {
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// ---------- Copier l'adresse mail ----------
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.copy;
    const done = msg => {
      btn.textContent = msg;
      setTimeout(() => { btn.textContent = t('copy'); }, 1800);
    };
    const selectText = () => {
      const addr = btn.parentElement.querySelector('.addr');
      if (addr) {
        const r = document.createRange(); r.selectNodeContents(addr);
        const s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      }
      done(t('copyfail'));
    };
    try {
      navigator.clipboard.writeText(value).then(() => done(t('copied')), selectText);
    } catch (e) { selectText(); }
  });
});

// ---------- Pré-inscription : formulaire Microsoft Forms intégré ----------
// Le lien se renseigne une seule fois, dans index.html (attribut data-forms-url).
(() => {
  const box = document.getElementById('formsEmbed');
  const open = document.getElementById('formsOpen');
  if (!box) return;
  let url = (box.dataset.formsUrl || '').trim();
  const fromCode = url.match(/src=["']([^"']+)["']/);      // code d'intégration complet collé
  if (fromCode) url = fromCode[1];
  url = url.replace(/&amp;/g, '&');
  if (!/^https:\/\/forms\.(office\.com|microsoft\.com|cloud\.microsoft)\//i.test(url)) return;  // pas encore de lien : on garde le message « bientôt »
  const embedUrl = /[?&]embed=true/i.test(url) ? url : url + (url.includes('?') ? '&' : '?') + 'embed=true';
  const frame = document.createElement('iframe');
  frame.className = 'forms-frame';
  frame.src = embedUrl;
  frame.loading = 'lazy';
  frame.allowFullscreen = true;
  frame.setAttribute('title', t('pre.frame'));
  box.replaceChildren(frame);
  if (open) { open.href = url.replace(/([?&])embed=true&?/i, '$1').replace(/[?&]$/, ''); open.hidden = false; }
})();
