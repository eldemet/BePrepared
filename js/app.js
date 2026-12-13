/* BePrepared — mobile app logic (no dependencies, works offline) */
(function () {
  "use strict";

  var VERSION = "2.0.0";
  var C = window.BP_CONTENT;
  var COUNTRIES = window.BP_COUNTRIES;
  var main = document.getElementById("main");
  var appbar = document.getElementById("appbar");
  var tabsEl = document.getElementById("tabs");

  /* ---------- storage (guarded) ---------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem("bp." + key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem("bp." + key, JSON.stringify(value)); } catch (e) { /* ignore */ } }

  function defaultLang() {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) { if (/^el\b/i.test(list[i])) return "el"; }
    return "en";
  }
  function clamp(n, lo, hi) { n = parseInt(n, 10); if (isNaN(n)) n = lo; return Math.max(lo, Math.min(hi, n)); }
  function oneOf(v, list, d) { return list.indexOf(v) >= 0 ? v : d; }

  var state = {
    lang: oneOf(load("lang", null), ["en", "el"], defaultLang()),
    people: clamp(load("people", 2), 1, 20),
    days: load("days", 3) === 7 ? 7 : 3,
    checks: load("checks", []),
    size: oneOf(load("size", "m"), ["m", "l", "xl"], "m"),
    theme: oneOf(load("theme", "system"), ["system", "light", "dark"], "system"),
    country: load("country", ""),
    onboarded: load("onboarded", false),
    installDismissed: load("installDismissed", false),
    resetArmed: false
  };
  if (!Array.isArray(state.checks)) state.checks = [];

  function L() { return C[state.lang]; }
  function t(k) { return L().ui[k]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function fmt(str, vals) { return str.replace(/\{(\w+)\}/g, function (_, k) { return vals[k]; }); }
  function num(n) { return n.toLocaleString(state.lang === "el" ? "el-GR" : "en-GB"); }
  function water() { return state.people * 3 * state.days; }
  function rations() { return state.people * state.days; }
  function readyCount() { var n = 0; for (var i = 0; i < L().checklist.length; i++) if (state.checks[i]) n++; return n; }
  function country(id) { for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].id === id) return COUNTRIES[i]; return null; }

  /* ---------- icons (24px line icons, aria-hidden) ---------- */
  function svg(body, cls) {
    return '<svg class="' + (cls || "ico") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  }
  var I = {
    home: svg('<path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>'),
    now: svg('<path d="M6 18v-7a6 6 0 0 1 12 0v7"/><path d="M4 18h16v3H4z"/><path d="M12 2v2M3.5 6 5 7.2M20.5 6 19 7.2"/>'),
    list: svg('<path d="m3.5 6.5 2 2 3.5-4"/><path d="m3.5 15.5 2 2 3.5-4"/><path d="M12 7h9M12 16h9"/>'),
    globe: svg('<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5z"/>'),
    settings: svg('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>'),
    back: svg('<path d="M15 5 8 12l7 7"/>'),
    chev: svg('<path d="m9 5 7 7-7 7"/>', "ico chev"),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>'),
    share: svg('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>'),
    install: svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
    info: svg('<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.01"/>'),
    pin: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    ok: svg('<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.5 3 3 6-6.5"/>'),
    wait: svg('<circle cx="12" cy="12" r="9.5" stroke-dasharray="3 3.2"/>'),
    off: svg('<path d="M2 8.5a15 15 0 0 1 4.5-2.8M10 5.1A15 15 0 0 1 22 8.5M5 12a10 10 0 0 1 3.2-2M13 9.6a10 10 0 0 1 6 2.4M8.5 15.5a5 5 0 0 1 6.5-.4"/><path d="M12 19.5v.01"/><path d="m3 3 18 18"/>'),
    ext: '<svg class="ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 2.5h4.5V7M13.5 2.5 7 9M11.5 9.5v4h-9v-9h4"/></svg>',
    eu: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><g fill="currentColor">' +
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) {
          var a = i * Math.PI / 6; return '<circle cx="' + (8 + 6 * Math.sin(a)).toFixed(2) + '" cy="' + (8 - 6 * Math.cos(a)).toFixed(2) + '" r="1.1"/>';
        }).join("") + "</g></svg>",
    fi: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><path d="M3 2.5h7l3 3v8H3z"/><path d="M5.5 8h5M5.5 10.5h5"/></svg>'
  };
  /* one icon per guide topic */
  var TI = {
    "prepare": svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 10h6M9 14h6M9 18h3"/>'),
    "food-water": svg('<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>'),
    "information": svg('<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8 17 3.5"/><circle cx="15.5" cy="14" r="2.5"/><path d="M6.5 12.5h4M6.5 15.5h4"/>'),
    "heat": svg('<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>'),
    "toilet": svg('<path d="M5 8h14l-1.5 12h-11z"/><path d="M4 8h16"/><path d="M8.5 8a3.5 3.5 0 0 1 7 0"/>'),
    "help": svg('<circle cx="9" cy="8" r="3"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 19"/>'),
    "wellbeing": svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    "warnings": svg('<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M11 18h2"/><path d="M4.5 8a6 6 0 0 0 0 8M19.5 8a6 6 0 0 1 0 8"/>'),
    "shelter-indoors": svg('<path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9 13h6v4H9z"/>'),
    "air-threat": svg('<circle cx="5.5" cy="6" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><path d="m7.4 7.6 2.6 2.4M16.6 7.6 14 10"/><rect x="9" y="10" width="6" height="4" rx="1.5"/><path d="m10 14-2 3M14 14l2 3"/>'),
    "suspicious-object": svg('<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.5v.01"/>'),
    "cd-shelters": svg('<path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12.5h6M12 9.5v6"/>')
  };
  var SIGN = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="#F47B20"/><polygon points="50,14 91.6,86 8.4,86" fill="#1C4FA0"/></svg>';
  var LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="#13232E"/>' +
    '<g fill="none" stroke="#FFB000" stroke-width="6" stroke-linecap="round"><path d="M36.05 12.93 A19.5 19.5 0 0 1 50.55 38.03"/><path d="M46.49 45.05 A19.5 19.5 0 0 1 17.51 45.05"/><path d="M13.45 38.03 A19.5 19.5 0 0 1 27.95 12.93"/></g>' +
    '<path d="M23.5 32.5l6 6 11-12" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- preferences ---------- */
  function applyPrefs() {
    var root = document.documentElement;
    root.lang = state.lang;
    root.dataset.size = state.size;
    if (state.theme === "system") root.removeAttribute("data-theme"); else root.dataset.theme = state.theme;
    Array.prototype.forEach.call(document.querySelectorAll('meta[name="theme-color"]'), function (m) {
      if (!m.dataset.orig) m.dataset.orig = m.content;
      m.content = state.theme === "light" ? "#EEF2EF" : state.theme === "dark" ? "#0E1A21" : m.dataset.orig;
    });
    document.querySelector(".skip").textContent = t("skip");
  }

  /* ---------- screen-reader announcements ---------- */
  var announceTimer;
  function announce(msg) {
    var el = document.getElementById("sr-live"); if (!el) return;
    el.textContent = ""; clearTimeout(announceTimer);
    announceTimer = setTimeout(function () { el.textContent = msg; }, 60);
  }

  function extLink(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + I.ext + '<span class="sr-only"> ' + esc(t("newTab")) + "</span></a>";
  }
  function callBlock() {
    return '<a class="call" href="tel:112"><span class="phone">' + I.phone + "</span><span><strong>" + esc(t("call112")) +
      "</strong><small>" + esc(t("call112Note")) + "</small></span></a>";
  }
  function ring(n, total) {
    var r = 26, c = 2 * Math.PI * r, off = c * (1 - (total ? n / total : 0));
    return '<span class="ring" aria-hidden="true"><svg viewBox="0 0 64 64"><circle class="track" cx="32" cy="32" r="' + r + '" fill="none" stroke-width="7"/>' +
      '<circle class="fill" cx="32" cy="32" r="' + r + '" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) +
      '" stroke-dashoffset="' + off.toFixed(2) + '"/></svg><b>' + n + "/" + total + "</b></span>";
  }

  /* ---------- routes ---------- */
  function parse() {
    var h = location.hash.replace(/^#\/?/, "").replace(/^t\//, "t-");
    if (h.indexOf("t-") === 0) return { name: "topic", id: h.slice(2) };
    if (["now", "checklist", "countries", "settings", "about"].indexOf(h) >= 0) return { name: h };
    if (h === "more") return { name: "settings" };
    return { name: "home" };
  }
  var META = {
    home: { tab: "home", depth: 0 },
    topic: { tab: "home", depth: 1, parent: "#home" },
    now: { tab: "now", depth: 0 },
    checklist: { tab: "checklist", depth: 0 },
    countries: { tab: "countries", depth: 0 },
    settings: { tab: "settings", depth: 0 },
    about: { tab: "settings", depth: 1, parent: "#settings" }
  };

  /* ---------- chrome ---------- */
  var TABS = [
    { href: "#home", key: "navHomeApp", icon: "home", tab: "home" },
    { href: "#now", key: "navNow", icon: "now", tab: "now", cls: "now-tab" },
    { href: "#checklist", key: "navList", icon: "list", tab: "checklist" },
    { href: "#countries", key: "navCountries", icon: "globe", tab: "countries" },
    { href: "#settings", key: "navSettings", icon: "settings", tab: "settings" }
  ];

  function renderChrome(r, title) {
    var m = META[r.name];
    var left = m.depth > 0
      ? '<a class="iconbtn" href="' + m.parent + '" id="backbtn" aria-label="' + esc(t("back")) + '">' + I.back + "</a>"
      : (r.name === "home" ? '<a class="brand" href="#home" aria-label="BePrepared">' + LOGO + "<b>BePrepared</b></a>" : "");
    appbar.innerHTML = left +
      (r.name === "home" ? '<span class="spacer"></span>' : '<p class="bar-title" aria-hidden="true">' + esc(title || "") + "</p>") +
      '<button type="button" class="langbtn" id="langbtn" lang="' + (state.lang === "en" ? "el" : "en") + '" title="' + esc(t("langOtherName")) + '">' +
        esc(t("langOther")) + '<span class="sr-only"> ' + esc(t("langOtherName")) + "</span></button>";
    tabsEl.setAttribute("aria-label", state.lang === "el" ? "Κύρια πλοήγηση" : "Main navigation");
    tabsEl.innerHTML = "<div>" + TABS.map(function (tab) {
      var active = tab.tab === m.tab;
      return '<a href="' + tab.href + '"' + (tab.cls ? ' class="' + tab.cls + '"' : "") + (active ? ' aria-current="page"' : "") + ">" +
        '<span class="pill">' + I[tab.icon] + "</span><span>" + esc(t(tab.key)) + "</span></a>";
    }).join("") + "</div>";
    var back = document.getElementById("backbtn");
    if (back) back.addEventListener("click", function (e) {
      if (canGoBack()) { e.preventDefault(); history.back(); }
    });
    document.getElementById("langbtn").addEventListener("click", function () {
      setLang(state.lang === "en" ? "el" : "en");
      var b = document.getElementById("langbtn"); if (b) b.focus();
    });
    updateStatus();
  }

  function setLang(l) {
    state.lang = l; save("lang", l); applyPrefs();
    var y = window.scrollY; render(); window.scrollTo(0, y);
    announce(l === "el" ? "Ελληνικά" : "English");
  }

  /* app-bar title appears when the screen's heading scrolls under the bar */
  var titleObserver;
  function watchTitle() {
    if (titleObserver) titleObserver.disconnect();
    var h1 = main.querySelector("h1");
    if (!h1 || !("IntersectionObserver" in window)) { appbar.classList.add("show-title"); return; }
    titleObserver = new IntersectionObserver(function (entries) {
      appbar.classList.toggle("show-title", !entries[0].isIntersecting);
    }, { rootMargin: "-64px 0px 0px 0px" });
    titleObserver.observe(h1);
  }
  window.addEventListener("scroll", function () { appbar.classList.toggle("scrolled", window.scrollY > 4); }, { passive: true });

  /* ---------- screens ---------- */
  function screenHome() {
    var topics = L().topics, n = readyCount(), total = L().checklist.length;
    var during = topics.filter(function (x) { return x.group === "during"; });
    var before = topics.filter(function (x) { return x.group === "before"; });
    var my = country(state.country);
    main.innerHTML =
      '<a class="sos" href="#now"><span class="q">' + esc(t("alertQ")) + '</span><span class="go"><span>' + esc(t("alertBtn")) + "</span>" + I.arrow + "</span></a>" +
      "<h1>" + esc(t("heroTitle")) + "</h1>" +
      '<p class="lead">' + esc(t("heroText")) + "</p>" +
      '<div id="install-slot"></div>' +
      '<a class="card ready" href="#checklist">' + ring(n, total) +
        '<span class="txt"><strong>' + esc(t("readyTitle")) + "</strong><span>" + esc(fmt(t("listProgress"), { n: n, t: total })) +
        "</span><u>" + esc(t("readyCta")) + "</u></span>" + I.chev + "</a>" +
      '<section class="card" aria-labelledby="hh-title"><h2 id="hh-title">' + esc(t("householdTitle")) + "</h2>" +
        '<div class="calc-row"><span id="lbl-people">' + esc(t("people")) + "</span>" +
          '<div class="stepper" role="group" aria-labelledby="lbl-people">' +
            '<button type="button" data-step="-1" aria-label="' + esc(t("fewer")) + '">−</button>' +
            '<output id="people-out">' + state.people + "</output>" +
            '<button type="button" data-step="1" aria-label="' + esc(t("more")) + '">+</button></div></div>' +
        '<div class="calc-row"><span id="lbl-days">' + esc(t("days")) + "</span>" +
          '<div class="seg num" role="group" aria-labelledby="lbl-days"><button type="button" data-days="3">3</button><button type="button" data-days="7">7</button></div></div>' +
        '<div class="totals">' +
          '<p class="total"><span class="num" id="water-out"></span><span class="unit">' + esc(t("waterOut")) + "</span></p>" +
          '<p class="total"><span class="num" id="food-out"></span><span class="unit">' + esc(t("foodOut")) + "</span></p></div>" +
        '<p class="small calcnote">' + esc(t("calcNote")) + "</p>" +
      "</section>" +
      "<h2>" + esc(t("groupDuring")) + "</h2>" +
      '<ul class="tiles">' + during.map(function (x) {
        return '<li><a class="tile" href="#t-' + x.id + '"><span class="badge">' + TI[x.id] + "</span><b>" + esc(x.title) + "</b></a></li>";
      }).join("") + "</ul>" +
      callBlock() +
      "<h2>" + esc(t("countryTitle")) + "</h2>" +
      '<ul class="rows"><li><a class="row" href="#countries"><span class="badge">' + I.globe + '</span><span class="txt"><b>' +
        esc(my ? my.name[state.lang] : t("chooseCountry")) + "</b>" + (my ? "<span>" + esc(my.org[state.lang]) + "</span>" : "") +
        "</span>" + I.chev + "</a></li></ul>" +
      "<h2>" + esc(t("groupBefore")) + "</h2>" +
      '<ul class="rows">' + before.map(function (x) {
        return '<li><a class="row" href="#t-' + x.id + '"><span class="badge">' + TI[x.id] + '</span><span class="txt"><b>' + esc(x.title) +
          "</b><span>" + esc(x.summary) + "</span></span>" + I.chev + "</a></li>";
      }).join("") + "</ul>" +
      '<p class="source">' + esc(t("sourceShort")) + ' <a href="#about">' + esc(t("footerLink")) + "</a></p>";

    main.querySelector(".stepper").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.getAttribute("aria-disabled") === "true") { announceCalc(); return; }
      state.people = clamp(state.people + Number(b.dataset.step), 1, 20); save("people", state.people); updateCalc(); announceCalc();
    });
    main.querySelector(".seg").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state.days = Number(b.dataset.days); save("days", state.days); updateCalc(); announceCalc();
    });
    updateCalc();
    renderInstallCard();
    return t("navHomeApp");
  }

  function updateCalc() {
    var out = document.getElementById("people-out"); if (!out) return;
    out.textContent = state.people;
    var btns = main.querySelectorAll(".stepper button");
    /* aria-disabled (not disabled) keeps keyboard focus on the button at the limits */
    btns[0].setAttribute("aria-disabled", String(state.people <= 1));
    btns[1].setAttribute("aria-disabled", String(state.people >= 20));
    Array.prototype.forEach.call(main.querySelectorAll(".seg button"), function (b) {
      b.setAttribute("aria-pressed", String(Number(b.dataset.days) === state.days));
    });
    document.getElementById("water-out").textContent = num(water());
    document.getElementById("food-out").textContent = num(rations());
  }
  function announceCalc() {
    announce(fmt(t(state.people === 1 ? "calcSay1" : "calcSay"), { p: state.people, d: state.days, w: num(water()), f: num(rations()) }));
  }

  function renderBlock(b) {
    if (b.p) return "<p>" + esc(b.p) + "</p>";
    if (b.h) return "<h2>" + esc(b.h) + "</h2>";
    if (b.ul) return '<ul class="list">' + b.ul.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (b.ol) return '<ol class="steps">' + b.ol.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
    if (b.dl) return '<dl class="pairs">' + b.dl.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
    if (b.key) return '<p class="key">' + esc(b.key) + "</p>";
    if (b.eu || b.fi) {
      var kind = b.eu ? "eu" : "fi";
      return '<aside class="note"><p class="note-label">' + I[kind] + esc(t(kind + "Label")) + "</p><p>" + esc(b[kind]) + "</p>" +
        (b.more ? '<p class="more"><a href="#' + b.more + '">' + esc(t("moreCountries")) + "</a></p>" : "") + "</aside>";
    }
    if (b.sign) return '<figure class="cd-sign">' + SIGN + "<figcaption>" + esc(t("signCaption")) + "</figcaption></figure>";
    if (b.call) return callBlock();
    return "";
  }

  function screenTopic(id) {
    var list = L().topics, i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].id === id) i = k;
    if (i < 0) { location.replace("#home"); return ""; }
    var x = list[i], next = list[i + 1] || list[0];
    main.innerHTML =
      '<article class="topic">' +
        '<p class="group-tag ' + x.group + '"><span class="badge">' + TI[x.id] + "</span>" + esc(t(x.group === "during" ? "groupDuring" : "groupBefore")) + "</p>" +
        "<h1>" + esc(x.title) + "</h1>" +
        x.blocks.map(renderBlock).join("") +
        '<a class="nextcard" href="#t-' + next.id + '"><span class="txt"><small>' + esc(t("next")) + "</small><b>" + esc(next.title) + "</b></span>" + I.arrow + "</a>" +
        '<p class="source">' + esc(t("sourceShort")) + "</p>" +
      "</article>";
    return x.title;
  }

  function screenNow() {
    main.innerHTML =
      '<section class="now">' +
        '<div class="now-head"><h1>' + esc(t("nowTitle")) + "</h1></div>" +
        '<ol class="steps">' + t("nowSteps").map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
        callBlock() +
        "<h2>" + esc(t("nowIf")) + "</h2>" +
        '<ul class="jump">' + t("nowLinks").map(function (l) {
          return '<li><a href="#t-' + l[0] + '"><span class="badge">' + TI[l[0]] + "</span><span>" + esc(l[1]) + "</span>" + I.chev + "</a></li>";
        }).join("") + "</ul>" +
        '<p class="key">' + esc(t("nowAllClear")) + "</p>" +
      "</section>";
    return t("navNow");
  }

  function screenChecklist() {
    var items = L().checklist, n = readyCount();
    main.innerHTML =
      "<h1>" + esc(t("listTitle")) + "</h1>" +
      '<div class="card checkhead"><span id="ring-slot">' + ring(n, items.length) + "</span>" +
        '<p><strong id="progress-text" aria-live="polite">' + esc(fmt(t("listProgress"), { n: n, t: items.length })) + "</strong>" +
        '<span class="small">' + esc(fmt(t("listHousehold"), { w: num(water()), d: state.days })) + "</span></p></div>" +
      "<p>" + esc(t("listIntro")) + "</p>" +
      '<ul class="checks">' + items.map(function (label, i) {
        var extra = i === 1 ? "<em>" + esc(fmt(t("listHousehold"), { w: num(water()), d: state.days })) + "</em>" : "";
        return '<li><label><input type="checkbox" data-i="' + i + '"' + (state.checks[i] ? " checked" : "") + "><span>" + esc(label) + extra + "</span></label></li>";
      }).join("") + "</ul>" +
      '<div class="btnrow"><button type="button" class="btn" id="print">' + esc(t("listPrint")) + "</button>" +
      '<button type="button" class="btn" id="reset">' + esc(t("listReset")) + "</button></div>" +
      '<p class="small saved">' + esc(t("listSaved")) + "</p>";

    main.querySelector(".checks").addEventListener("change", function (e) {
      state.checks[Number(e.target.dataset.i)] = e.target.checked; save("checks", state.checks); updateProgress();
    });
    document.getElementById("print").addEventListener("click", function () { try { window.print(); } catch (e) { /* unavailable */ } });
    var reset = document.getElementById("reset");
    reset.addEventListener("click", function () {
      if (!state.resetArmed) {
        state.resetArmed = true; reset.textContent = t("listResetConfirm"); reset.classList.add("armed"); announce(t("listResetConfirm"));
        setTimeout(function () { state.resetArmed = false; if (reset.isConnected) { reset.textContent = t("listReset"); reset.classList.remove("armed"); } }, 4000);
        return;
      }
      state.resetArmed = false; state.checks = []; save("checks", []);
      Array.prototype.forEach.call(main.querySelectorAll(".checks input"), function (x) { x.checked = false; });
      reset.textContent = t("listReset"); reset.classList.remove("armed");
      updateProgress(); announce(t("listCleared"));
    });
    return t("listTitle");
  }
  function updateProgress() {
    var total = L().checklist.length, n = readyCount();
    document.getElementById("ring-slot").innerHTML = ring(n, total);
    document.getElementById("progress-text").textContent = fmt(t("listProgress"), { n: n, t: total });
  }

  function linkUrl(l) { return typeof l.url === "string" ? l.url : (l.url[state.lang] || l.url.en); }
  function countryItem(c) {
    var lang = state.lang, mine = c.id === state.country;
    var links = c.links.map(function (l) { return "<li>" + extLink(linkUrl(l), l.label[lang]) + "</li>"; }).join("");
    var tel = (c.tel || []).map(function (x) {
      return "<p>" + esc(x.label[lang]) + '</p><p class="tels">' + x.nums.map(function (n, i) { return '<a href="tel:' + n + '">' + esc(x.show[i]) + "</a>"; }).join("") + "</p>";
    }).join("");
    var pinBtn = (c.id === "eu" || mine) ? "" : '<button type="button" class="btn" data-pin="' + c.id + '">' + esc(t("setCountry")) + "</button>";
    return '<li data-name="' + esc((c.name.en + " " + c.name.el).toLowerCase()) + '"><details' + (mine ? " open" : "") + "><summary>" +
      '<span class="txt"><b>' + esc(c.name[lang]) + "</b><span>" + esc(c.org[lang]) + "</span>" +
      (mine ? '<span class="pin">' + I.pin + esc(t("isMyCountry")) + "</span>" : "") + "</span>" + I.chev + "</summary>" +
      '<div class="body"><ul>' + links + "</ul>" + tel + (c.note ? '<p class="small">' + esc(c.note[lang]) + "</p>" : "") + pinBtn + "</div></details></li>";
  }
  function sortedCountries() {
    var lang = state.lang;
    var mine = COUNTRIES.filter(function (c) { return c.id === state.country; });
    var eu = COUNTRIES.filter(function (c) { return c.id === "eu" && c.id !== state.country; });
    var rest = COUNTRIES.filter(function (c) { return c.id !== "eu" && c.id !== state.country; })
      .sort(function (a, b) { return a.name[lang].localeCompare(b.name[lang], lang); });
    return mine.concat(eu, rest);
  }
  function screenCountries() {
    main.innerHTML =
      "<h1>" + esc(t("ctyTitle")) + "</h1>" +
      "<p>" + esc(t("ctyIntro")) + "</p>" +
      callBlock() +
      '<div class="search">' + I.search + '<label class="sr-only" for="csearch">' + esc(t("searchCountries")) + "</label>" +
        '<input type="search" id="csearch" placeholder="' + esc(t("searchCountries")) + '" autocomplete="off"></div>' +
      '<ul class="countries" id="clist">' + sortedCountries().map(countryItem).join("") + "</ul>" +
      '<p class="small" id="cnone" role="status"></p>' +
      '<p class="small">' + esc(t("ctyLinks")) + "</p>" +
      '<p class="small">' + esc(t("ctyMissing")) + "</p>";
    var input = document.getElementById("csearch");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase(), shown = 0;
      Array.prototype.forEach.call(document.querySelectorAll("#clist > li"), function (li) {
        var hit = !q || li.dataset.name.indexOf(q) >= 0; li.hidden = !hit; if (hit) shown++;
      });
      document.getElementById("clist").hidden = shown === 0;
      document.getElementById("cnone").textContent = shown === 0 ? t("noResults") : "";
    });
    document.getElementById("clist").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-pin]"); if (!b) return;
      setCountry(b.dataset.pin);
      render();
      var first = main.querySelector("#clist summary"); if (first) first.focus();
      announce(t("isMyCountry") + ": " + country(state.country).name[state.lang]);
    });
    return t("ctyTitle");
  }
  function setCountry(id) { state.country = country(id) ? id : ""; save("country", state.country); }

  function seg(name, options, cur) {
    return '<div class="seg" role="group" aria-labelledby="lbl-' + name + '">' + options.map(function (o) {
      return '<button type="button" data-' + name + '="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '"' + (o[2] ? ' lang="' + o[2] + '"' : "") + ">" + o[1] + "</button>";
    }).join("") + "</div>";
  }
  function countrySelect(id) {
    var lang = state.lang;
    var list = COUNTRIES.filter(function (c) { return c.id !== "eu"; }).sort(function (a, b) { return a.name[lang].localeCompare(b.name[lang], lang); });
    return '<select id="' + id + '"><option value="">' + esc(t("noCountry")) + "</option>" + list.map(function (c) {
      return '<option value="' + c.id + '"' + (c.id === state.country ? " selected" : "") + ">" + esc(c.name[lang]) + "</option>";
    }).join("") + "</select>";
  }
  function sizeLabel(key, rem) {
    return '<span aria-hidden="true" style="font-size:' + rem + 'rem">A</span><span class="sr-only">A ' + esc(t(key)) + "</span>";
  }

  function screenSettings() {
    main.innerHTML =
      "<h1>" + esc(t("settingsTitle")) + "</h1>" +
      '<div id="install-slot"></div>' +
      '<div class="card settings-card">' +
        '<div class="setting"><span id="lbl-lang">' + esc(t("langLabel")) + "</span>" + seg("lang", [["en", "English", "en"], ["el", "Ελληνικά", "el"]], state.lang) + "</div>" +
        '<div class="setting"><span id="lbl-size">' + esc(t("textSize")) + "</span>" +
          seg("size", [["m", sizeLabel("sizeM", 0.9)], ["l", sizeLabel("sizeL", 1.15)], ["xl", sizeLabel("sizeXL", 1.45)]], state.size) + "</div>" +
        '<div class="setting"><span id="lbl-theme">' + esc(t("appearance")) + "</span>" +
          seg("theme", [["system", esc(t("themeSystem"))], ["light", esc(t("themeLight"))], ["dark", esc(t("themeDark"))]], state.theme) + "</div>" +
        '<div class="setting"><label for="sel-country">' + esc(t("myCountry")) + "</label>" + countrySelect("sel-country") + "</div>" +
        '<div class="setting"><span>' + esc(t("offlineUse")) + '</span><p class="state-line" id="state-line"></p></div>' +
      "</div>" +
      '<div class="btnrow sharerow"><button type="button" class="btn" id="sharebtn">' + I.share + esc(t("share")) + "</button></div>" +
      '<ul class="rows"><li><a class="row" href="#about"><span class="badge">' + I.info + '</span><span class="txt"><b>' + esc(t("aboutRow")) + "</b></span>" + I.chev + "</a></li></ul>" +
      '<p class="small">' + esc(t("version")) + " " + VERSION + "</p>";

    main.querySelector(".settings-card").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.lang) {
        if (b.dataset.lang !== state.lang) setLang(b.dataset.lang);
        var f = main.querySelector('[data-lang="' + state.lang + '"]'); if (f) f.focus(); return;
      }
      if (b.dataset.size) { state.size = b.dataset.size; save("size", state.size); }
      if (b.dataset.theme) { state.theme = b.dataset.theme; save("theme", state.theme); }
      applyPrefs();
      Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      announce((b.textContent || "").trim());
    });
    document.getElementById("sel-country").addEventListener("change", function (e) { setCountry(e.target.value); });
    document.getElementById("sharebtn").addEventListener("click", shareApp);
    renderInstallCard();
    return t("settingsTitle");
  }

  function screenAbout() {
    main.innerHTML =
      '<section class="about">' +
        "<h1>" + esc(t("aboutTitle")) + "</h1>" +
        "<p>" + esc(t("aboutText")) + "</p>" +
        '<p class="warn">' + esc(t("aboutWarn")) + "</p>" +
        "<h2>" + esc(t("srcTitle")) + "</h2>" +
        "<p>" + esc(t("srcText")) + "</p>" +
        '<ul class="list"><li>' + extLink("https://suomi.fi/preparedness", t("srcGuide")) + "</li><li>" + extLink("https://72tuntia.fi/en/", t("src72")) + "</li></ul>" +
        "<h2>" + esc(t("licTitle")) + "</h2>" +
        "<p>" + esc(t("licText")) + "</p>" +
        '<p class="more">' + extLink("https://creativecommons.org/licenses/by-sa/4.0/", t("licLink")) + "</p>" +
        "<h2>" + esc(t("chgTitle")) + "</h2>" +
        '<ul class="list">' + t("chgList").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        "<p>" + esc(t("chgEndorse")) + "</p>" +
        "<h2>" + esc(t("a11yTitle")) + "</h2><p>" + esc(t("a11yText")) + "</p>" +
        "<h2>" + esc(t("privTitle")) + "</h2><p>" + esc(t("privText")) + "</p>" +
        '<p class="small">' + esc(t("fontsText")) + "<br>" + esc(t("version")) + " " + VERSION + "</p>" +
      "</section>";
    return t("aboutTitle");
  }

  /* ---------- render + navigation ---------- */
  var current = parse();
  function render() {
    current = parse();
    var title;
    switch (current.name) {
      case "topic": title = screenTopic(current.id); break;
      case "now": title = screenNow(); break;
      case "checklist": title = screenChecklist(); break;
      case "countries": title = screenCountries(); break;
      case "settings": title = screenSettings(); break;
      case "about": title = screenAbout(); break;
      default: title = screenHome();
    }
    renderChrome(current, title);
    document.title = (current.name === "home" ? "" : title + " — ") + "BePrepared";
    watchTitle();
  }

  /* in-app back stack: Back returns to the previous screen; switching tabs starts a new stack */
  var stack = [location.hash || "#home"];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function canGoBack() { return stack.length > 1; }
  window.addEventListener("hashchange", function () {
    var from = current, to = parse(), h = location.hash || "#home", dir;
    if (stack.length > 1 && stack[stack.length - 2] === h) { stack.pop(); dir = "back"; }
    else if (META[to.name].depth > META[from.name].depth || (to.name === "topic" && from.name === "topic")) { stack.push(h); dir = "forward"; }
    else if (META[to.name].depth < META[from.name].depth && META[to.name].tab === META[from.name].tab) { stack = [h]; dir = "back"; }
    else { stack = [h]; dir = "tab"; }
    var done = function () {
      window.scrollTo(0, 0);
      var h1 = main.querySelector("h1") || main;
      h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true });
    };
    if (document.startViewTransition && !reduceMotion) {
      document.documentElement.dataset.nav = dir;
      var vt = document.startViewTransition(function () { render(); window.scrollTo(0, 0); });
      vt.ready.catch(function () { /* skipped by a newer navigation */ });
      vt.finished.then(done, done);
    } else { render(); done(); }
  });

  document.querySelector(".skip").addEventListener("click", function (e) {
    e.preventDefault(); var h1 = main.querySelector("h1") || main; h1.setAttribute("tabindex", "-1"); h1.focus();
  });

  /* ---------- first launch ---------- */
  function showWelcome() {
    var d = document.getElementById("welcome");
    if (!d || typeof d.showModal !== "function") { state.onboarded = true; save("onboarded", true); return; }
    function fill() {
      d.innerHTML =
        '<div class="hero">' + LOGO + '<h2 id="welcome-title">' + esc(t("welcomeTitle")) + "</h2></div>" +
        '<div class="body"><p>' + esc(t("welcomeText")) + "</p>" +
          '<div class="setting"><span id="lbl-wlang">' + esc(t("langLabel")) + "</span>" +
            '<div class="seg" role="group" aria-labelledby="lbl-wlang">' +
              '<button type="button" data-wlang="en" lang="en" aria-pressed="' + (state.lang === "en") + '">English</button>' +
              '<button type="button" data-wlang="el" lang="el" aria-pressed="' + (state.lang === "el") + '">Ελληνικά</button></div></div>' +
          '<div class="setting"><label for="w-country">' + esc(t("welcomeCountry")) + "</label>" + countrySelect("w-country") + "</div>" +
          '<button type="button" class="btn primary wide" id="w-start">' + esc(t("start")) + "</button>" +
        "</div>";
      d.querySelector(".seg").addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        state.lang = b.dataset.wlang; save("lang", state.lang); applyPrefs(); render(); fill();
        var f = d.querySelector('[data-wlang="' + state.lang + '"]'); if (f) f.focus();
      });
      d.querySelector("#w-country").addEventListener("change", function (e) { setCountry(e.target.value); });
      d.querySelector("#w-start").addEventListener("click", function () { d.close(); });
    }
    d.setAttribute("aria-labelledby", "welcome-title");
    fill();
    d.addEventListener("close", function () {
      state.onboarded = true; save("onboarded", true); render();
      var h1 = main.querySelector("h1"); if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus(); }
    }, { once: true });
    d.showModal();
  }

  /* ---------- offline status, service worker, install, share ---------- */
  var swState = "preparing";
  function updateStatus() {
    var bar = document.getElementById("netbar");
    var offline = !navigator.onLine;
    bar.hidden = !offline;
    bar.innerHTML = offline ? I.off + "<span>" + esc(t("offline")) + "</span>" : "";
    var line = document.getElementById("state-line"); if (!line) return;
    var kind = offline ? "off" : swState === "ready" ? "ok" : swState === "none" ? "" : "wait";
    var msg = offline ? t("offline") : kind === "ok" ? t("ready") : kind === "wait" ? t("preparing") : "—";
    line.dataset.state = offline ? "offline" : kind === "ok" ? "ready" : "";
    line.innerHTML = (kind ? I[kind] : "") + "<span>" + esc(msg) + "</span>";
  }
  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);

  function toast(msg, actionLabel, action) {
    var el = document.getElementById("toast");
    el.innerHTML = "<span>" + esc(msg) + "</span>" + (actionLabel ? '<button type="button">' + esc(actionLabel) + "</button>" : "");
    el.hidden = false;
    if (actionLabel) el.querySelector("button").addEventListener("click", action);
    else setTimeout(function () { el.hidden = true; }, 3000);
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").then(function (reg) {
      navigator.serviceWorker.ready.then(function () { swState = "ready"; updateStatus(); });
      reg.addEventListener("updatefound", function () {
        var nw = reg.installing; if (!nw) return;
        nw.addEventListener("statechange", function () {
          if (nw.state === "installed" && navigator.serviceWorker.controller) toast(t("updated"), t("reload"), function () { location.reload(); });
        });
      });
    }).catch(function () { swState = "none"; updateStatus(); });
  } else { swState = "none"; }

  var deferredPrompt = null;
  function standalone() { return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; renderInstallCard(); });
  window.addEventListener("appinstalled", function () { deferredPrompt = null; renderInstallCard(); });

  function renderInstallCard() {
    var slot = document.getElementById("install-slot"); if (!slot) return;
    var onSettings = current.name === "settings";
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (standalone() || (!onSettings && state.installDismissed) || (!deferredPrompt && !ios)) { slot.innerHTML = ""; return; }
    slot.innerHTML = '<section class="card install" aria-labelledby="inst-title"><h2 id="inst-title">' + esc(t("installTitle")) + "</h2>" +
      "<p>" + esc(deferredPrompt ? t("installText") : t("iosInstall")) + "</p>" +
      '<div class="btnrow">' + (deferredPrompt ? '<button type="button" class="btn primary" id="inst-go">' + I.install + esc(t("install")) + "</button>" : "") +
      (onSettings ? "" : '<button type="button" class="btn ghost" id="inst-no">' + esc(t("notNow")) + "</button>") + "</div></section>";
    var go = document.getElementById("inst-go");
    if (go) go.addEventListener("click", function () {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () { deferredPrompt = null; renderInstallCard(); });
    });
    var no = document.getElementById("inst-no");
    if (no) no.addEventListener("click", function () { state.installDismissed = true; save("installDismissed", true); renderInstallCard(); });
  }

  function shareApp() {
    var url = location.href.split("#")[0];
    if (navigator.share) { navigator.share({ title: "BePrepared", text: t("shareText"), url: url }).catch(function () { /* cancelled */ }); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(t("copied")); announce(t("copied")); }, function () { toast(url); });
    } else { toast(url); }
  }

  /* ---------- start ---------- */
  applyPrefs();
  render();
  if (!state.onboarded) showWelcome();
})();
