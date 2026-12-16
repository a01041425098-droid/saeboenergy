/* SAEBO ENERGY — shared multi-language engine (v9)
 * Languages: ko (default) · en · zh · vi · es · ja · uz · ru
 * - Korean copy lives in the HTML itself.
 * - English copy lives in the existing data-en / data-en-ph / data-en-label / data-en-content attributes.
 * - zh / vi / es / ja / uz / ru dictionaries are loaded on demand from assets/i18n/{page}.{lang}.json
 *   and keyed by the English source string, so editing one English phrase or one translated phrase
 *   never needs a positional key. A missing translation falls back to English.
 * - ?lang=xx is honoured on load; selecting a language updates the URL, <html lang>, <title>,
 *   meta description, og:*, twitter:* and the self-referencing canonical / og:url.
 */
(function () {
  'use strict';

  var LANGS = [
    { code: 'ko', short: 'KO', label: '한국어', htmlLang: 'ko', og: 'ko_KR' },
    { code: 'en', short: 'EN', label: 'English', htmlLang: 'en', og: 'en_US' },
    { code: 'zh', short: '中文', label: '中文', htmlLang: 'zh-CN', og: 'zh_CN' },
    { code: 'vi', short: 'VI', label: 'Tiếng Việt', htmlLang: 'vi', og: 'vi_VN' },
    { code: 'es', short: 'ES', label: 'Español', htmlLang: 'es', og: 'es_ES' },
    { code: 'ja', short: 'JA', label: '日本語', htmlLang: 'ja', og: 'ja_JP' },
    { code: 'uz', short: 'UZ', label: 'Oʻzbek', htmlLang: 'uz', og: 'uz_UZ' },
    { code: 'ru', short: 'RU', label: 'Русский', htmlLang: 'ru', og: 'ru_RU' }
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
    },
    zh: {
      copied: '已复制',
      arriveItem: '请求产品',
      arriveField: '咨询领域',
      arriveNote: '您要发送的内容已预先填写。只需填上联系人姓名和邮箱即可发送——我们将在 1 个工作日内回复。',
      errConsent: '请同意个人信息的收集、使用及境外传输。',
      errRequired: '请填写必填项。',
      sending: '发送中…'
    },
    vi: {
      copied: 'Đã sao chép',
      arriveItem: 'Sản phẩm yêu cầu',
      arriveField: 'Lĩnh vực yêu cầu',
      arriveNote: 'Nội dung của bạn đã được điền sẵn. Chỉ cần thêm tên người liên hệ và email rồi gửi — chúng tôi phản hồi trong 1 ngày làm việc.',
      errConsent: 'Vui lòng đồng ý việc thu thập, sử dụng và chuyển thông tin cá nhân ra nước ngoài.',
      errRequired: 'Vui lòng điền các trường bắt buộc.',
      sending: 'Đang gửi…'
    },
    es: {
      copied: 'Copiado',
      arriveItem: 'Producto solicitado',
      arriveField: 'Área de consulta',
      arriveNote: 'Su mensaje ya está rellenado. Añada su nombre de contacto y correo electrónico y envíe; respondemos en 1 día hábil.',
      errConsent: 'Acepte la recopilación, el uso y la transferencia al exterior de sus datos personales.',
      errRequired: 'Complete los campos obligatorios.',
      sending: 'Enviando…'
    },
    ja: {
      copied: 'コピーしました',
      arriveItem: 'ご希望の製品',
      arriveField: 'お問い合わせ分野',
      arriveNote: 'ご入力内容はすでに入力されています。ご担当者名とメールアドレスを入れて送信してください。1営業日以内に返信します。',
      errConsent: '個人情報の収集・利用および海外への移転に同意してください。',
      errRequired: '必須項目をご入力ください。',
      sending: '送信中…'
    },
    uz: {
      copied: 'Nusxalandi',
      arriveItem: 'Soʻralgan mahsulot',
      arriveField: 'Soʻrov yoʻnalishi',
      arriveNote: 'Xabaringiz oldindan toʻldirilgan. Faqat masʼul shaxs ismi va elektron pochtangizni kiritib yuboring — 1 ish kuni ichida javob beramiz.',
      errConsent: 'Shaxsiy maʼlumotlarni yigʻish, foydalanish va xorijga uzatishga rozilik bildiring.',
      errRequired: 'Majburiy maydonlarni toʻldiring.',
      sending: 'Yuborilmoqda…'
    },
    ru: {
      copied: 'Скопировано',
      arriveItem: 'Запрошенный товар',
      arriveField: 'Тема запроса',
      arriveNote: 'Сообщение уже заполнено. Укажите контактное лицо и электронную почту и отправьте — мы ответим в течение 1 рабочего дня.',
      errConsent: 'Подтвердите согласие на сбор, использование и передачу за рубеж ваших персональных данных.',
      errRequired: 'Заполните обязательные поля.',
      sending: 'Отправка…'
    }
  };

  /* Shared strings that are not part of a page's data-en dictionary. */
  var EN_COMMON = { 'Skip to content': 1, 'GASKING.com': 1, 'SAEBO ENERGY home': 1, 'Main menu': 1 };
  var COMMON = {
    en: { 'Skip to content': 'Skip to content', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'SAEBO ENERGY home', 'Main menu': 'Main menu' },
    zh: { 'Skip to content': '跳到正文', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'SAEBO ENERGY 首页', 'Main menu': '主菜单' },
    vi: { 'Skip to content': 'Chuyển đến nội dung', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'Trang chủ SAEBO ENERGY', 'Main menu': 'Menu chính' },
    es: { 'Skip to content': 'Ir al contenido', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'Inicio de SAEBO ENERGY', 'Main menu': 'Menú principal' },
    ja: { 'Skip to content': '本文へスキップ', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'SAEBO ENERGY ホーム', 'Main menu': 'メインメニュー' },
    uz: { 'Skip to content': 'Asosiy mazmunga oʻtish', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'SAEBO ENERGY bosh sahifasi', 'Main menu': 'Asosiy menyu' },
    ru: { 'Skip to content': 'Перейти к содержимому', 'GASKING.com': 'GASKING.com', 'SAEBO ENERGY home': 'Главная SAEBO ENERGY', 'Main menu': 'Главное меню' }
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

    var dict = {};       // lang -> { enString: translatedHtml }
    var pending = {};    // lang -> Promise
    var missing = [];    // English source strings without a translation in the current language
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
      var d = dict[lang] || null;
      document.documentElement.lang = lm.htmlLang;
      document.body.classList.toggle('en', lang === 'en');
      document.body.classList.toggle('i18n-foreign', lang !== 'ko');
      missing.length = 0;

      function tr(enStr) {
        if (lang === 'en') return enStr;
        if (d && Object.prototype.hasOwnProperty.call(d, enStr)) return d[enStr];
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
        var u = lang === 'ko' ? baseUrl : baseUrl + (baseUrl.indexOf('?') === -1 ? '?' : '&') + 'lang=' + lang;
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

    function loadDict(lang) {
      if (lang === 'ko' || lang === 'en' || dict[lang]) return Promise.resolve();
      if (!pending[lang]) {
        pending[lang] = fetch('assets/i18n/' + page + '.' + lang + '.json', { cache: 'force-cache' })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (j) { dict[lang] = j; })
          .catch(function () { dict[lang] = {}; });
      }
      return pending[lang];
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
      if (lang === 'ko' || lang === 'en' || dict[lang]) {
        currentLang = lang;
        apply(lang);
        return Promise.resolve(lang);
      }
      return loadDict(lang).then(function () {
        currentLang = lang;
        apply(lang);
        return lang;
      });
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
      dict: function (lang) { return dict[lang] || null; },
      ready: null
    };

    /* initial language: URL ?lang= wins, then localStorage, then Korean */
    var qsLang = null;
    try { qsLang = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem('saebo-lang'); } catch (e) {}
    var initial = (qsLang && BY[qsLang]) ? qsLang : ((saved && BY[saved]) ? saved : 'ko');
    if (initial === 'ko' || initial === 'en') {
      currentLang = initial;
      apply(initial);
      api.ready = Promise.resolve(initial);
    } else {
      api.ready = loadDict(initial).then(function () {
        currentLang = initial;
        apply(initial);
        return initial;
      });
    }

    window.SaeboI18n = api;
    return api;
  }

  window.SaeboI18n = { init: init, LANGS: LANGS, UI: UI, COMMON: COMMON };
})();
