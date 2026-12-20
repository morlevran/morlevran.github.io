(function () {
  'use strict';

  var projects = window.SITE_PROJECTS || [];
  var root = document.documentElement;

  function byId(id) { return document.getElementById(id); }

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  // מוסיף טקסט, וקטעים בתוך [[ ]] מסומנים כאנגלית
  function addText(node, text) {
    String(text).split(/\[\[(.*?)\]\]/).forEach(function (part, i) {
      if (!part) return;
      if (i % 2) {
        var span = el('span');
        span.lang = 'en';
        span.dir = 'ltr';
        span.textContent = part;
        node.appendChild(span);
      } else {
        node.appendChild(document.createTextNode(part));
      }
    });
    return node;
  }

  function withText(tag, text, className) {
    return addText(el(tag, className), text);
  }

  /* ---------- איורי הפרויקטים (דקורטיביים) ---------- */
  var ICONS = {
    times:
      '<rect width="80" height="80" rx="20" fill="#1240e0"/>' +
      '<path d="M25 25l30 30M55 25L25 55" stroke="#ffcf33" stroke-width="10" stroke-linecap="round"/>',
    dialer:
      '<rect width="80" height="80" rx="20" fill="#0f7a4a"/>' +
      '<g fill="#fff"><circle cx="24" cy="24" r="8"/><circle cx="40" cy="24" r="8"/><circle cx="56" cy="24" r="8"/>' +
      '<circle cx="24" cy="40" r="8"/><circle cx="40" cy="40" r="8"/><circle cx="56" cy="40" r="8"/>' +
      '<circle cx="24" cy="56" r="8"/><circle cx="40" cy="56" r="8"/><circle cx="56" cy="56" r="8"/></g>',
    nikud:
      '<rect width="80" height="80" rx="20" fill="#6b3fc4"/>' +
      '<path d="M24 22h32v36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="34" cy="62" r="6" fill="#ffcf33"/>',
    pill:
      '<rect width="80" height="80" rx="20" fill="#a8235c"/>' +
      '<g transform="rotate(-45 40 40)"><rect x="14" y="28" width="52" height="24" rx="12" fill="#fff"/>' +
      '<path d="M40 28h14a12 12 0 010 24H40z" fill="#ffcf33"/></g>',
    tasks:
      '<rect width="80" height="80" rx="20" fill="#0a1a5c"/>' +
      '<path d="M22 42l12 12 24-26" fill="none" stroke="#ffcf33" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
    other:
      '<rect width="80" height="80" rx="20" fill="#0a1a5c"/>' +
      '<rect x="27" y="16" width="26" height="48" rx="6" fill="none" stroke="#fff" stroke-width="5"/>'
  };

  function iconFor(name, logo) {
    if (logo) {
      var img = el('img', 'card-icon card-logo');
      img.src = logo;
      img.alt = '';
      img.width = 80;
      img.height = 80;
      return img;
    }
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 80 80');
    svg.setAttribute('class', 'card-icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = Object.prototype.hasOwnProperty.call(ICONS, name) ? ICONS[name] : ICONS.other;
    return svg;
  }

  /* ---------- תצוגה מוגדלת של צילום מסך ---------- */
  var viewer = byId('shot-viewer');
  var viewerImage = byId('shot-image');
  var lastShotLink = null;

  function openShot(event, shot) {
    // בדפדפן ישן, או בלחיצה לפתיחה בלשונית חדשה, הקישור עובד כרגיל
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    lastShotLink = event.currentTarget;
    viewerImage.src = shot.src;
    viewerImage.alt = shot.alt;
    viewer.showModal();
  }

  byId('shot-close').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (event) { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', function () { if (lastShotLink) lastShotLink.focus(); });

  /* ---------- כרטיסי פרויקטים ---------- */
  function renderProject(project) {
    var item = el('li', 'card');
    var body = el('div', 'card-body');
    item.appendChild(iconFor(project.icon, project.logo));
    item.appendChild(body);

    body.appendChild(withText('h3', project.name));

    if (project.platform || project.status) {
      var meta = el('p', 'meta');
      if (project.platform) meta.appendChild(withText('span', project.platform, 'platform'));
      if (project.status) meta.appendChild(withText('span', project.status, 'status'));
      body.appendChild(meta);
    }

    if (project.description) body.appendChild(withText('p', project.description));

    if (project.features && project.features.length) {
      var list = el('ul', 'features');
      project.features.forEach(function (feature) {
        list.appendChild(withText('li', feature));
      });
      body.appendChild(list);
    }

    (project.sections || []).forEach(function (section) {
      body.appendChild(withText('h4', section.title));
      body.appendChild(withText('p', section.text));
    });

    if (project.screenshots && project.screenshots.length) {
      var gallery = el('ul', 'shots');
      project.screenshots.forEach(function (shot) {
        var li = el('li');
        var a = el('a');
        a.href = shot.src;
        var img = el('img');
        img.src = shot.src;
        img.alt = shot.alt;
        img.loading = 'lazy';
        if (shot.width) img.width = shot.width;
        if (shot.height) img.height = shot.height;
        a.appendChild(img);
        a.addEventListener('click', function (event) { openShot(event, shot); });
        li.appendChild(a);
        gallery.appendChild(li);
      });
      body.appendChild(gallery);
    }

    var links = (project.links || []).filter(function (link) { return link && link.url; });
    if (links.length) {
      var p = el('p', 'card-links');
      links.forEach(function (link) {
        var a = withText('a', link.label || link.url);
        a.href = link.url;
        p.appendChild(a);
      });
      body.appendChild(p);
    }

    return item;
  }

  /* ---------- שפה ---------- */
  var TEXT = window.SITE_TEXT;
  var FLAGS = {
    he:
      '<rect width="60" height="30" fill="#fff"/>' +
      '<rect y="3" width="60" height="3.5" fill="#0038b8"/><rect y="23.5" width="60" height="3.5" fill="#0038b8"/>' +
      '<g fill="none" stroke="#0038b8" stroke-width="1.4" stroke-linejoin="miter">' +
      '<path d="M30 9.2l6.4 11H23.600z"/><path d="M30 20.8l-6.4-11h12.800z"/></g>',
    en:
      '<rect width="60" height="30" fill="#012169"/>' +
      '<path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/>' +
      '<path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/>' +
      '<path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/>' +
      '<path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>'
  };
  var NAMES = { he: 'עברית', en: 'English' };

  var lang = 'he';
  try {
    var wanted = new URLSearchParams(window.location.search).get('lang') || window.localStorage.getItem('lang');
    if (wanted === 'en' || wanted === 'he') lang = wanted;
  } catch (e) { /* ממשיכים בעברית */ }

  var projectList = byId('project-list');
  var switchButton = byId('lang-switch');

  function view(project) {
    var en = lang === 'en' && project.en;
    if (!en) return project;
    var copy = {};
    Object.keys(project).forEach(function (key) { copy[key] = project[key]; });
    ['name', 'platform', 'status', 'description', 'features', 'sections'].forEach(function (key) { copy[key] = en[key]; });
    copy.screenshots = (project.screenshots || []).map(function (shot, i) {
      return { src: shot.src, width: shot.width, height: shot.height, alt: (en.alts && en.alts[i]) || shot.alt };
    });
    return copy;
  }

  function setMeta(selector, value) {
    var node = document.querySelector(selector);
    if (node) node.setAttribute('content', value);
  }

  function applyLanguage() {
    var t = TEXT[lang];
    root.lang = t.lang;
    root.dir = t.dir;
    document.title = t.title;
    setMeta('meta[name="description"]', t.description);
    setMeta('meta[property="og:title"]', t.title);
    setMeta('meta[property="og:description"]', t.description);
    setMeta('meta[property="og:locale"]', lang === 'en' ? 'en_US' : 'he_IL');

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      node.textContent = t[node.getAttribute('data-i18n')];
    });
    byId('shot-viewer').setAttribute('aria-label', t.viewer);

    // הכפתור מציג את השפה שאליה עוברים
    var other = lang === 'he' ? 'en' : 'he';
    byId('lang-flag').innerHTML = FLAGS[other];
    var label = byId('lang-label');
    label.textContent = NAMES[other];
    label.lang = other;
    switchButton.lang = other;

    projectList.textContent = '';
    projects.filter(function (project) { return project.show !== false; }).forEach(function (project) {
      projectList.appendChild(renderProject(view(project)));
    });
  }

  switchButton.addEventListener('click', function () {
    lang = lang === 'he' ? 'en' : 'he';
    try { window.localStorage.setItem('lang', lang); } catch (e) { /* ההגדרה תקפה רק לביקור הזה */ }
    applyLanguage();
  });

  /* ---------- מונה כניסות נסתר: פועל רק באתר המפורסם, ולא מוצג לגולשים ---------- */
  var analytics = window.SITE_ANALYTICS || {};
  if (analytics.goatcounter && /^[a-z0-9-]+$/.test(analytics.goatcounter) && /\.github\.io$/.test(window.location.hostname)) {
    var counter = el('script');
    counter.async = true;
    counter.src = 'https://gc.zgo.at/count.js';
    counter.setAttribute('data-goatcounter', 'https://' + analytics.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(counter);
  }

  byId('year').textContent = String(new Date().getFullYear());
  applyLanguage();
})();
