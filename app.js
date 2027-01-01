/*
 * Chris's Works — 网站交互脚本（纯原生 JS，ES5 写法，兼容老浏览器与 file:// 本地直接打开）
 * 作品内容全部读取自 works.js 的 window.SITE_DATA
 */
(function () {
  'use strict';

  var DATA = window.SITE_DATA || { profile: {}, ui: {}, categories: {}, works: [] };
  var PROFILE = DATA.profile;
  var UI = DATA.ui;
  var WORKS = DATA.works || [];
  var STORAGE_KEY = 'chris_site_lang';

  var lang = detectLang();
  var currentFilter = 'all';
  var lastFocused = null;
  var toastTimer = null;

  function detectLang() {
    var m = /[?&]lang=(zh|en)\b/.exec(window.location.search || '');
    if (m) return m[1];
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.browserLanguage || 'zh').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function saveLang(l) {
    try { window.localStorage.setItem(STORAGE_KEY, l); } catch (e) {}
    try {
      if (window.history && history.replaceState) {
        var url = l === 'en' ? '?lang=en' : window.location.pathname;
        history.replaceState(null, '', url + window.location.hash);
      }
    } catch (e) {}
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function L(obj) {
    if (!obj) return '';
    if (obj[lang] !== undefined && obj[lang] !== null) return obj[lang];
    return obj.zh || obj.en || '';
  }

  function resolvePath(path) {
    var parts = path.split('.');
    var cur = DATA;
    for (var i = 0; i < parts.length; i++) {
      if (!cur) return null;
      cur = cur[parts[i]];
    }
    if (cur && typeof cur === 'object' && (cur.zh || cur.en)) return L(cur);
    return cur || '';
  }

  function hexToRgbStr(hex) {
    var h = String(hex || '#6ee7b7').replace('#', '');
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var n = parseInt(h, 16);
    if (isNaN(n)) return '110, 231, 183';
    return ((n >> 16) & 255) + ', ' + ((n >> 8) & 255) + ', ' + (n & 255);
  }

  function shortUrl(url) {
    return String(url).replace(/^https?:\/\//, '').replace(/\?.*$/, '').replace(/\/$/, '');
  }

  function num2(n) { return n < 10 ? '0' + n : '' + n; }

  function setHTML(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  // 将页面上所有带 data-t="路径" 的元素替换为对应语言的文案
  function applyStaticTexts() {
    var nodes = document.querySelectorAll('[data-t]');
    for (var i = 0; i < nodes.length; i++) {
      var v = resolvePath(nodes[i].getAttribute('data-t'));
      if (v !== null) nodes[i].textContent = v;
    }

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh'
      ? 'Chris 的作品集 · 9 岁男孩的网页游戏世界'
      : "Chris's Works · Web Games by a 9-Year-Old Creator";

    var altNodes = document.querySelectorAll('[data-t-alt]');
    for (var j = 0; j < altNodes.length; j++) {
      var av = resolvePath(altNodes[j].getAttribute('data-t-alt'));
      if (av !== null) altNodes[j].setAttribute('alt', av);
    }

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', lang === 'zh'
        ? '来自北京的 9 岁男孩 Chris 的个人作品集：我的世界网页版、哈基米大战刀盾狗、我的 CBA 5v5 —— 用 AI 创作，打开网页就能免费玩！'
        : 'Portfolio of Chris, a 9-year-old boy from Beijing: Minecraft Web, Haki vs. Shield Dog, and My CBA 5v5 — built with AI, free to play right in your browser.');
    }

    var btnZh = document.getElementById('btnLangZh');
    var btnEn = document.getElementById('btnLangEn');
    if (btnZh) {
      btnZh.className = lang === 'zh' ? 'lang-btn active' : 'lang-btn';
      btnZh.setAttribute('aria-pressed', lang === 'zh' ? 'true' : 'false');
    }
    if (btnEn) {
      btnEn.className = lang === 'en' ? 'lang-btn active' : 'lang-btn';
      btnEn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    }
  }

  // 首屏三张层叠发光小卡片（呼应海报1构图）
  function renderHeroCollage() {
    var classes = ['fc-1', 'fc-2', 'fc-3'];
    var tagPos = ['pos-tl', 'pos-tr', 'pos-bl'];
    var html = '';
    for (var i = 0; i < WORKS.length && i < 3; i++) {
      var w = WORKS[i];
      var label = w.shortTitle ? L(w.shortTitle) : L(w.title);
      html += '<a class="float-card ' + classes[i] + '" href="#work-' + esc(w.id) + '" title="' + esc(L(w.title)) + '">' +
        '<img src="' + esc(w.cover) + '" alt="' + esc(L(w.title)) + '" width="960" height="540"' + (i === 0 ? '' : ' loading="lazy"') + '>' +
        '<span class="fc-tag ' + tagPos[i] + '">' + esc(num2(i + 1) + ' · ' + label) + '</span>' +
        '</a>';
    }
    setHTML('heroCollage', html);
  }

  // 分类筛选栏：只有当作品里出现超过一种分类时才显示
  function renderCategoryBar() {
    var bar = document.getElementById('categoryBar');
    if (!bar) return;
    var seen = {};
    var list = [];
    for (var i = 0; i < WORKS.length; i++) {
      var c = WORKS[i].category || 'game';
      if (!seen[c]) { seen[c] = true; list.push(c); }
    }
    if (list.length <= 1) {
      bar.hidden = true;
      bar.innerHTML = '';
      return;
    }
    currentFilter = currentFilter === 'all' || seen[currentFilter] ? currentFilter : 'all';
    var cats = ['all'].concat(list);
    var html = '';
    for (var j = 0; j < cats.length; j++) {
      var key = cats[j];
      var label = DATA.categories[key] ? L(DATA.categories[key]) : key;
      var active = currentFilter === key ? ' active' : '';
      html += '<button type="button" class="filter-btn' + active + '" data-cat="' + esc(key) + '">' + esc(label) + '</button>';
    }
    bar.hidden = false;
    bar.innerHTML = html;
  }

  function renderKeys(w) {
    if (!w.keys || !w.keys.items || !w.keys.items.length) return '';
    var html = '<div class="keys-bar"><div class="keys-head">' +
      '<span class="keys-title">' + esc(L(w.keys.label)) + '</span>' +
      '<span class="keys-sub">' + esc(L(w.keys.sub)) + '</span></div><div class="keys-grid">';
    for (var i = 0; i < w.keys.items.length; i++) {
      var it = w.keys.items[i];
      html += '<div class="key-item"><span class="keycap">' + esc(L(it.key)) + '</span>' +
        '<div class="key-desc">' + esc(L(it.desc)) + '</div></div>';
    }
    return html + '</div></div>';
  }

  function renderWorks() {
    var filtered = [];
    for (var i = 0; i < WORKS.length; i++) {
      var w = WORKS[i];
      var c = w.category || 'game';
      if (currentFilter === 'all' || currentFilter === c) filtered.push(w);
    }

    var html = '';
    for (var j = 0; j < filtered.length; j++) {
      var w = filtered[j];
      var globalIdx = WORKS.indexOf(w) + 1;
      var rgb = hexToRgbStr(w.accent);
      var rev = j % 2 === 1 ? ' reverse' : '';
      var fCount = w.features ? w.features.length : 0;
      var fClass = fCount === 3 ? ' features f3' : ' features';

      html += '<article class="game-card' + rev + '" id="work-' + esc(w.id) + '" style="--accent:' + esc(w.accent) + ';--accent2:' + esc(w.accent2 || w.accent) + ';--rgb:' + rgb + ';">';
      html += '<div class="game-inner">';

      // 左/右侧：封面图区
      html += '<div class="game-media">';
      html += '<div class="cover-wrap"><a href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(L(w.title)) + '">' +
        '<img class="cover-img" src="' + esc(w.cover) + '" alt="' + esc(L(w.title)) + '" width="960" height="540" loading="lazy" decoding="async"></a></div>';
      if (w.caption) {
        html += '<div class="cover-caption">' + esc(L(w.caption)) + '</div>';
      }
      html += '<div class="media-actions">';
      if (w.poster) {
        html += '<button type="button" class="chip-btn" data-act="poster" data-id="' + esc(w.id) + '">' + esc(L(UI.viewPoster)) + '</button>';
      }
      html += '<button type="button" class="chip-btn" data-act="qr" data-id="' + esc(w.id) + '">' + esc(L(UI.scanQr)) + '</button>';
      html += '</div></div>';

      // 右/左侧：文字与亮点区
      html += '<div class="game-info">';
      if (w.badge) html += '<span class="info-badge">' + esc(L(w.badge)) + '</span>';
      var suffix = w.titleSuffix ? L(w.titleSuffix) : '';
      html += '<h3 class="game-title"><span class="title-grad">' + esc(L(w.title)) + '</span>' +
        (suffix ? '<span class="title-suffix">' + esc(suffix) + '</span>' : '') + '</h3>';
      if (w.tagline) html += '<p class="game-tagline">' + esc(L(w.tagline)) + '</p>';
      if (w.desc) html += '<p class="game-desc">' + esc(L(w.desc)) + '</p>';

      if (w.deviceBar) {
        var tone = w.deviceTone === 'good' ? 'good' : 'warn';
        var dIcon = tone === 'good' ? '✅' : '⚠️';
        html += '<div class="device-bar ' + tone + '">' + dIcon + ' <strong>' + esc(L(UI.deviceLabel)) + '：</strong>' + esc(L(w.deviceBar)) + '</div>';
      }

      if (w.pills && w.pills.length) {
        html += '<div class="pills">';
        for (var p = 0; p < w.pills.length; p++) {
          var pl = w.pills[p];
          html += '<span class="pill">' + esc((pl.icon ? pl.icon + ' ' : '') + (pl[lang] || pl.zh)) + '</span>';
        }
        html += '</div>';
      }

      if (w.features && fCount) {
        html += '<div class="' + fClass.trim() + '">';
        for (var f = 0; f < fCount; f++) {
          var ft = w.features[f];
          html += '<div class="feat"><div class="feat-icon" aria-hidden="true">' + esc(ft.icon) + '</div>' +
            '<div><div class="feat-title">' + esc(L(ft.title)) + '</div>' +
            '<div class="feat-desc">' + esc(L(ft.desc)) + '</div></div></div>';
        }
        html += '</div>';
      }

      if (w.highlights && w.highlights.length) {
        html += '<div class="highlights">';
        for (var h = 0; h < w.highlights.length; h++) {
          html += '<span class="hl-chip">' + esc(L(w.highlights[h])) + '</span>';
        }
        html += '</div>';
      }

      html += renderKeys(w);

      html += '<div class="card-cta">' +
        '<div class="cta-top">' +
          '<a class="btn btn-play" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' + esc(L(UI.playNow)) + '</a>' +
          '<button type="button" class="btn-copy-url" data-copy="' + esc(w.url) + '">' + esc(L(UI.copyLink)) + '</button>' +
        '</div>' +
        '<a class="cta-fullurl" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' + esc(w.url) + '</a>' +
        '<div class="cta-note">' + esc(L(UI.openInNewTab)) + '</div>' +
        '</div>';

      html += '</div></div></article>';
    }
    setHTML('worksList', html);
  }

  function renderAboutAndMore() {
    setHTML('aboutBio', esc(L(PROFILE.aboutBio)));
    var chips = '';
    for (var i = 0; i < (PROFILE.hobbies || []).length; i++) {
      var h = PROFILE.hobbies[i];
      chips += '<span class="hobby-chip">' + esc(h.icon + ' ' + (h[lang] || h.zh)) + '</span>';
    }
    setHTML('hobbyChips', chips);

    var st = '';
    for (var j = 0; j < (PROFILE.stats || []).length; j++) {
      var s = PROFILE.stats[j];
      st += '<div class="stat-box"><div class="stat-num">' + esc(s.num) + '</div><div class="stat-label">' + esc(L(s.label)) + '</div></div>';
    }
    setHTML('statsGrid', st);
  }

  function renderAll() {
    applyStaticTexts();
    renderHeroCollage();
    renderCategoryBar();
    renderWorks();
    renderAboutAndMore();
  }

  // ---------- 弹窗（二维码 / 宣传海报） ----------
  function findWork(id) {
    for (var i = 0; i < WORKS.length; i++) if (WORKS[i].id === id) return WORKS[i];
    return null;
  }

  function openModal(kind, id) {
    var w = findWork(id);
    if (!w) return;
    var backdrop = document.getElementById('modalBackdrop');
    var box = document.getElementById('modalBox');
    var content = document.getElementById('modalContent');
    var rgb = hexToRgbStr(w.accent);

    box.style.setProperty('--modal-accent', w.accent);
    box.style.setProperty('--modal-rgb', rgb);

    var html = '<button type="button" class="modal-close" data-close="1" aria-label="' + esc(L(UI.close)) + '">×</button>';

    if (kind === 'qr') {
      box.className = 'modal-box';
      html += '<h3 class="modal-title">' + esc(L(w.title)) + '</h3>' +
        '<p class="modal-sub">' + esc(L(UI.qrTitle)) + '</p>';
      if (w.qr) {
        html += '<div class="qr-frame"><img src="' + esc(w.qr) + '" alt="QR Code" width="400" height="400"></div>' +
          '<p class="modal-sub" style="margin-top:10px;margin-bottom:0">' + esc(L(UI.qrHint)) + '</p>';
      }
      html += '<div class="url-box">' + esc(w.url) + '</div>' +
        '<div class="modal-btns">' +
        '<button type="button" class="modal-btn modal-btn-primary" data-copy="' + esc(w.url) + '">' + esc(L(UI.copyLink)) + '</button>' +
        '<a class="modal-btn modal-btn-ghost" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' + esc(L(UI.openGame)) + '</a>' +
        '</div>';
    } else {
      box.className = 'modal-box modal-poster';
      html += '<h3 class="modal-title">' + esc(L(w.title)) + '</h3>';
      if (w.poster) html += '<img class="poster-img" src="' + esc(w.poster) + '" alt="' + esc(L(w.title)) + '" loading="lazy">';
      if (lang === 'en') html += '<p class="modal-sub">' + esc(L(UI.showPosterZhNote)) + '</p>';
      html += '<div class="modal-btns" style="margin-top:10px">' +
        '<a class="modal-btn modal-btn-primary" href="' + esc(w.url) + '" target="_blank" rel="noopener noreferrer">' + esc(L(UI.playNow)) + '</a>' +
        '<button type="button" class="modal-btn modal-btn-ghost" data-copy="' + esc(w.url) + '">' + esc(L(UI.copyLink)) + '</button>' +
        '</div>';
    }

    content.innerHTML = html;
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = box.querySelector('.modal-close');
    if (closeBtn && closeBtn.focus) closeBtn.focus();
  }

  function closeModal() {
    var backdrop = document.getElementById('modalBackdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) {
      try { lastFocused.focus(); } catch (e) {}
    }
  }

  function showToast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  function copyText(text, okMsg, failMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      showToast(ok ? okMsg : failMsg);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        navigator.clipboard.writeText(text).then(function () {
          showToast(okMsg);
        }, fallback);
        return;
      } catch (e) {}
    }
    fallback();
  }

  function shareSite() {
    var url = lang === 'en' ? PROFILE.siteUrl + '?lang=en' : PROFILE.siteUrl;
    var title = lang === 'zh' ? 'Chris 的作品集' : "Chris's Works";
    if (navigator.share) {
      try {
        navigator.share({ title: title, text: L(UI.shareText), url: url }).catch(function () {});
        return;
      } catch (e) {}
    }
    copyText(url, L(UI.shareOk), L(UI.copyFail));
  }

  function setLang(l) {
    lang = l;
    saveLang(lang);
    renderAll();
    closeModal();
  }

  // ---------- 事件绑定（使用事件委托，兼容性好） ----------
  function bindEvents() {
    var btnZh = document.getElementById('btnLangZh');
    var btnEn = document.getElementById('btnLangEn');
    if (btnZh) btnZh.onclick = function () { setLang('zh'); };
    if (btnEn) btnEn.onclick = function () { setLang('en'); };

    var shareBtn = document.getElementById('shareSiteBtn');
    if (shareBtn) shareBtn.onclick = shareSite;

    var catBar = document.getElementById('categoryBar');
    if (catBar) {
      catBar.onclick = function (e) {
        var el = e.target || e.srcElement;
        while (el && el !== catBar && !el.getAttribute('data-cat')) el = el.parentNode;
        if (el && el !== catBar) {
          currentFilter = el.getAttribute('data-cat');
          renderCategoryBar();
          renderWorks();
        }
      };
    }

    document.onclick = function (e) {
      var el = e.target || e.srcElement;
      var actEl = null;
      while (el && el !== document) {
        if (el.getAttribute) {
          if (el.getAttribute('data-act')) { actEl = el; break; }
          if (el.getAttribute('data-close')) { closeModal(); return; }
          if (el.getAttribute('data-copy')) {
            copyText(el.getAttribute('data-copy'), L(UI.copied), L(UI.copyFail));
            return;
          }
        }
        el = el.parentNode;
      }
      if (actEl) {
        openModal(actEl.getAttribute('data-act'), actEl.getAttribute('data-id'));
      }
    };

    var backdrop = document.getElementById('modalBackdrop');
    if (backdrop) {
      backdrop.onclick = function (e) {
        if ((e.target || e.srcElement) === backdrop) closeModal();
      };
    }

    if (document.addEventListener) {
      document.addEventListener('keydown', function (e) {
        if ((e.key || e.keyCode) === 'Escape' || e.keyCode === 27) closeModal();
      });
    }
  }

  function init() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    renderAll();
    bindEvents();
  }

  if (document.readyState === 'loading' && document.addEventListener) {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
