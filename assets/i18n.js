/* SAEBO ENERGY — shared language engine (v11: Korean · English only)
 * Languages: ko (default) · en
 * - Korean copy lives in the HTML itself.
 * - English copy lives in the existing data-en / data-en-ph / data-en-label / data-en-content attributes.
 * - data-en-href swaps an element's href (e.g. a Korean PDF link) for its English target; the original
 *   href (or data-ko-href when present) is restored in Korean.
 * - The zh / vi / es / ja / uz / ru dictionaries were removed on 2026-12-18; an old ?lang=zh link
 *   is ignored and the saved language (Korean when none is saved) is shown instead of erroring.
 * - ?lang=xx is honoured on load; selecting a language updates the URL, <html lang>, <title>,
 *   meta description, og:*, twitter:*. The canonical / og:url always stays the Korean page URL
 *   (the English view is a client-side toggle of the same document; hreflang=en was removed on 2026-12-23).
 */
(function () {
  'use strict';

  var LANGS = [
    { code: 'ko', short: 'KO', label: '한국어', htmlLang: 'ko', og: 'ko_KR' },
    { code: 'en', short: 'EN', label: 'English', htmlLang: 'en', og: 'en_US' }
  ];
  var BY = {};
  LANGS.forEach(function (l) { BY[l.code] = l; });

  /* Small UI strings produced by JavaScript (form status, copy button, arrival banner). */
  var UI = {
    ko: {
      copied: '복사됨',
      arriveItem: '요청 품목',
      arriveField: '문의 분야',
      arriveNote: '보내실 내용이 미리 채워져 있습니다. 담당자명·이메일만 넣고 보내 주세요. 영업일 1일 내 회신드립니다.',
      errConsent: '개인정보 수집·이용 및 국외 이전에 동의해 주세요.',
      errRequired: '필수 항목을 입력해 주세요.',
      sending: '보내는 중…'
    },
    en: {
      copied: 'Copied',
      arriveItem: 'Requested item',
      arriveField: 'Field of inquiry',
      arriveNote: 'Your message is pre-filled. Add your contact name and email and send — we reply within 1 business day.',
      errConsent: 'Please agree to the collection, use and overseas transfer of your personal information.',
      errRequired: 'Please complete the required fields.',
      sending: 'Sending…'
    }
  };

  /* Shared strings that are not part of a page's data-en dictionary. */
  var COMMON = {
    en: { 'Skip to content': 'Skip to content', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'SAEBO ENERGY home', 'Main menu': 'Main menu' }
  };

  function init(opts) {
    opts = opts || {};
    var page = opts.page || 'index';

    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
    var koHTML = new Map();
    var koText = new Map();
    nodes.forEach(function (el) {
      if (el.tagName === 'OPTION' || el.tagName === 'TEXTAREA') { koText.set(el, el.textContent); }
      else { koHTML.set(el, el.innerHTML); }
    });

    var phNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en-ph]'));
    var koPh = new Map();
    phNodes.forEach(function (el) { koPh.set(el, el.getAttribute('placeholder')); });

    var lbNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en-label]'));
    var koLabel = new Map();
    lbNodes.forEach(function (el) { koLabel.set(el, el.getAttribute('aria-label')); });

    var hrefNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en-href]'));
    var koHref = new Map();
    hrefNodes.forEach(function (el) {
      var ko = el.getAttribute('data-ko-href');
      koHref.set(el, ko !== null ? ko : el.getAttribute('href'));
    });

    var metaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-en-content]'));
    var koContent = new Map();
    metaNodes.forEach(function (el) { koContent.set(el, el.getAttribute('content')); });

    var canonicalEl = document.querySelector('link[rel="canonical"]');
    var ogUrlEl = document.querySelector('meta[property="og:url"]');
    var ogTitleEl = document.querySelector('meta[property="og:title"]');
    var ogDescEl = document.querySelector('meta[property="og:description"]');
    var ogLocaleEl = document.querySelector('meta[property="og:locale"]');
    var baseUrl = canonicalEl ? canonicalEl.getAttribute('href').split('?')[0] : '';
    var koOgTitle = ogTitleEl ? ogTitleEl.getAttribute('content') : '';
    var koOgDesc = ogDescEl ? ogDescEl.getAttribute('content') : '';

    var metaData = {};
    var metaScript = document.getElementById('i18n-meta');
    if (metaScript) { try { metaData = JSON.parse(metaScript.textContent); } catch (e) {} }
    var titles = metaData.titles || {};
    var descs = metaData.descriptions || {};

    var missing = [];    // English source strings without a translation (English report helper)
    var currentLang = 'ko';

    function enContent(el) { return el.getAttribute('data-en-content') || ''; }

    function metaFor(lang) {
      var t = titles[lang] || titles.ko || document.title;
      var d = descs[lang] || (metaNodes.length ? enContent(metaNodes[0]) : '');
      return { title: t, desc: d };
    }

    function rebuildLocaleAlternates(lm) {
      if (!ogLocaleEl || !ogLocaleEl.parentNode) return;
      var head = ogLocaleEl.parentNode;
      Array.prototype.slice.call(document.querySelectorAll('meta[property="og:locale:alternate"]')).forEach(function (m) {
        head.removeChild(m);
      });
      var ref = ogLocaleEl.nextSibling;
      LANGS.forEach(function (l) {
        if (l.code === lm.code) return;
        var m = document.createElement('meta');
        m.setAttribute('property', 'og:locale:alternate');
        m.setAttribute('content', l.og);
        head.insertBefore(m, ref);
      });
    }

    function apply(lang) {
      var lm = BY[lang] || BY.ko;
      document.documentElement.lang = lm.htmlLang;
      document.body.classList.toggle('en', lang === 'en');
      document.body.classList.toggle('i18n-foreign', lang !== 'ko');
      missing.length = 0;

      function tr(enStr) {
        if (lang === 'en') return enStr;
        if (COMMON[lang] && Object.prototype.hasOwnProperty.call(COMMON[lang], enStr)) return COMMON[lang][enStr];
        if (missing.indexOf(enStr) === -1) missing.push(enStr);
        return enStr;
      }

      nodes.forEach(function (el) {
        if (lang === 'ko') {
          if (el.tagName === 'OPTION' || el.tagName === 'TEXTAREA') el.textContent = koText.get(el);
          else el.innerHTML = koHTML.get(el);
          return;
        }
        var v = tr(el.getAttribute('data-en'));
        if (el.tagName === 'OPTION' || el.tagName === 'TEXTAREA') el.textContent = v;
        else el.innerHTML = v;
      });

      phNodes.forEach(function (el) {
        el.setAttribute('placeholder', lang === 'ko' ? koPh.get(el) : tr(el.getAttribute('data-en-ph')));
      });
      lbNodes.forEach(function (el) {
        el.setAttribute('aria-label', lang === 'ko' ? koLabel.get(el) : tr(el.getAttribute('data-en-label')));
      });
      hrefNodes.forEach(function (el) {
        var h = lang === 'en' ? el.getAttribute('data-en-href') : koHref.get(el);
        if (h !== null) el.setAttribute('href', h);
      });

      var m = metaFor(lang);
      document.title = m.title;
      metaNodes.forEach(function (el) {
        if (lang === 'ko') { el.setAttribute('content', koContent.get(el)); return; }
        if (lang === 'en') { el.setAttribute('content', enContent(el)); return; }
        var kind = el.getAttribute('name') || el.getAttribute('property') || '';
        if (kind === 'twitter:title') el.setAttribute('content', m.title);
        else if (kind === 'twitter:description' || kind === 'description') el.setAttribute('content', m.desc);
        else el.setAttribute('content', enContent(el));
      });
      if (ogTitleEl) ogTitleEl.setAttribute('content', (lang === 'ko' || lang === 'en') ? koOgTitle : m.title);
      if (ogDescEl) ogDescEl.setAttribute('content', (lang === 'ko' || lang === 'en') ? koOgDesc : m.desc);
      if (ogLocaleEl) ogLocaleEl.setAttribute('content', lm.og);
      rebuildLocaleAlternates(lm);
      if (baseUrl) {
        /* ?lang=en is a client-side UI language toggle of the same document; the canonical / og:url stays the Korean URL */
        var u = baseUrl;
        if (canonicalEl) canonicalEl.setAttribute('href', u);
        if (ogUrlEl) ogUrlEl.setAttribute('content', u);
      }

      var cur = document.getElementById('lang-cur');
      if (cur) cur.textContent = lm.short;
      Array.prototype.slice.call(document.querySelectorAll('.lang__opt')).forEach(function (b) {
        var on = b.getAttribute('data-lang') === lang;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      try { localStorage.setItem('saebo-lang', lang); } catch (e) {}
      if (typeof opts.onLang === 'function') opts.onLang(lang);
    }

    function syncUrl(lang) {
      if (!window.history || !history.replaceState) return;
      try {
        var u = new URL(window.location.href);
        if (lang === 'ko') u.searchParams.delete('lang');
        else u.searchParams.set('lang', lang);
        history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
      } catch (e) {}
    }

    function switchLang(lang) {
      if (!BY[lang]) lang = 'ko';
      currentLang = lang;
      apply(lang);
      return Promise.resolve(lang);
    }

    /* language dropdown */
    var langBox = document.querySelector('.lang');
    var toggle = document.getElementById('lang-toggle');
    function closeMenu() {
      if (langBox) langBox.classList.remove('is-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = langBox.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    Array.prototype.slice.call(document.querySelectorAll('.lang__opt')).forEach(function (b) {
      b.addEventListener('click', function () {
        closeMenu();
        var l = b.getAttribute('data-lang');
        switchLang(l).then(function (done) { syncUrl(done); });
      });
    });
    document.addEventListener('click', function (e) {
      if (langBox && !langBox.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    var api = {
      langs: LANGS,
      lang: function () { return currentLang; },
      isEn: function () { return currentLang === 'en'; },
      t: function (key) {
        var u = UI[currentLang] || UI.en;
        return (u && u[key]) || UI.en[key] || '';
      },
      switchLang: switchLang,
      setLang: function (lang) {
        return switchLang(lang).then(function (done) { syncUrl(done); return done; });
      },
      missing: function () { return missing.slice(); },
      registerKo: function (el, txt) { koText.set(el, txt); },
      ready: null
    };

    /* initial language: URL ?lang= wins, then localStorage, then Korean */
    var qsLang = null;
    try { qsLang = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem('saebo-lang'); } catch (e) {}
    /* a saved or linked language that no longer exists (?lang=zh, old localStorage) is ignored: saved language, else Korean */
    var initial = (qsLang && BY[qsLang]) ? qsLang : ((saved && BY[saved]) ? saved : 'ko');
    currentLang = initial;
    apply(initial);
    api.ready = Promise.resolve(initial);

    window.SaeboI18n = api;
    return api;
  }

  window.SaeboI18n = { init: init, LANGS: LANGS, UI: UI, COMMON: COMMON };
})();
