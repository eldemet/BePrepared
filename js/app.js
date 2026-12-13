/* BePrepared — app logic (no dependencies, works offline) */
(function () {
  "use strict";

  var VERSION = "1.1.0";
  var C = window.BP_CONTENT;
  var COUNTRIES = window.BP_COUNTRIES;
  var main = document.getElementById("main");

  /* ---------- storage (guarded: storage can be unavailable) ---------- */
  function load(key, fallback) {
    try { var v = localStorage.getItem("bp." + key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem("bp." + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  function defaultLang() {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) { if (/^el\b/i.test(list[i])) return "el"; }
    return "en";
  }

  var state = {
    lang: load("lang", null) || defaultLang(),
    people: clamp(load("people", 2), 1, 20),
    days: load("days", 3) === 7 ? 7 : 3,
    checks: load("checks", []),
    size: ["m", "l", "xl"].indexOf(load("size", "m")) >= 0 ? load("size", "m") : "m",
    resetArmed: false
  };
  if (!C[state.lang]) state.lang = "en";

  function clamp(n, lo, hi) { n = parseInt(n, 10); if (isNaN(n)) n = lo; return Math.max(lo, Math.min(hi, n)); }
  function L() { return C[state.lang]; }
  function t(k) { return L().ui[k]; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(str, vals) { return str.replace(/\{(\w+)\}/g, function (_, k) { return vals[k]; }); }
  function water() { return state.people * 3 * state.days; }
  function rations() { return state.people * state.days; }
  function num(n) { return n.toLocaleString(state.lang === "el" ? "el-GR" : "en-GB"); }

  /* ---------- icons ---------- */
  var ICON = {
    guide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    now: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18V11a6 6 0 0 1 12 0v7"/><path d="M4 18h16v3H4z"/><path d="M12 2v2M3.5 6l1.5 1.2M20.5 6 19 7.2"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 6.5 2 2 3.5-4"/><path d="m3.5 15.5 2 2 3.5-4"/><path d="M12 7h9M12 16h9"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    eu: '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill="currentColor">' +
        [0,1,2,3,4,5,6,7,8,9,10,11].map(function (i) {
          var a = i * Math.PI / 6; return '<circle cx="' + (8 + 6 * Math.sin(a)).toFixed(2) + '" cy="' + (8 - 6 * Math.cos(a)).toFixed(2) + '" r="1.1"/>';
        }).join("") + '</g></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.5 3 3 6-6.5"/></svg>',
    wait: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" stroke-dasharray="3 3.2"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 4.5-2.8M10 5.1A15 15 0 0 1 22 8.5M5 12a10 10 0 0 1 3.2-2M13 9.6a10 10 0 0 1 6 2.4M8.5 15.5a5 5 0 0 1 6.5-.4"/><path d="M12 19.5v.01"/><path d="m3 3 18 18"/></svg>',
    ext: '<svg class="ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2.5h4.5V7M13.5 2.5 7 9M11.5 9.5v4h-9v-9h4"/></svg>',
    fi: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 2.5h7l3 3v8H3z"/><path d="M5.5 8h5M5.5 10.5h5"/></svg>'
  };
  var SIGN = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" fill="#F47B20"/><polygon points="50,14 91.6,86 8.4,86" fill="#1C4FA0"/></svg>';

  /* ---------- screen-reader announcements ---------- */
  var announceTimer;
  function announce(msg) {
    var el = document.getElementById("sr-live"); if (!el) return;
    el.textContent = "";
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () { el.textContent = msg; }, 60);
  }

  function applySize() { document.documentElement.dataset.size = state.size; }
  function extLink(url, label, cls) {
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) +
      ICON.ext + '<span class="sr-only"> ' + esc(t("newTab")) + "</span></a>";
  }

  /* ---------- chrome (header, tabs, footer) ---------- */
  var TABS = [
    { href: "#guide", key: "navHome", icon: "guide", route: "home" },
    { href: "#now", key: "navNow", icon: "now", route: "now", cls: "now-tab" },
    { href: "#checklist", key: "navList", icon: "list", route: "checklist" },
    { href: "#countries", key: "navCountries", icon: "globe", route: "countries" },
    { href: "#about", key: "navAbout", icon: "info", route: "about" }
  ];

  function renderChrome(route) {
    document.documentElement.lang = state.lang;
    document.querySelector(".skip").textContent = t("skip");
    document.getElementById("lang-group").setAttribute("aria-label", t("langLabel"));
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang));
    });
    var nav = document.getElementById("tabs");
    nav.setAttribute("aria-label", state.lang === "el" ? "Κύρια πλοήγηση" : "Main navigation");
    nav.innerHTML = TABS.map(function (tab) {
      var active = tab.route === route || (route === "topic" && tab.route === "home");
      return '<a href="' + tab.href + '"' + (tab.cls ? ' class="' + tab.cls + '"' : "") +
        (active ? ' aria-current="page"' : "") + ">" + ICON[tab.icon] + "<span>" + esc(t(tab.key)) + "</span></a>";
    }).join("");
    document.getElementById("foot").innerHTML =
      '<div class="textsize" role="group" aria-labelledby="ts-label"><span id="ts-label">' + esc(t("textSize")) + "</span>" +
        '<div class="seg">' + [["m", "sizeM"], ["l", "sizeL"], ["xl", "sizeXL"]].map(function (s) {
          return '<button type="button" data-size="' + s[0] + '" aria-pressed="' + (state.size === s[0]) + '">A<span class="sr-only"> ' + esc(t(s[1])) + "</span></button>";
        }).join("") + "</div></div>" +
      "<p>" + esc(t("footer")) + '</p><p><a href="#about">' + esc(t("footerLink")) + "</a></p>";
    var langNames = { en: "English", el: "Ελληνικά" };
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.querySelector(".sr-only").textContent = " " + langNames[b.dataset.lang];
    });
    updateStatus();
  }

  /* ---------- shared pieces ---------- */
  function callBlock() {
    return '<a class="call" href="tel:112"><b aria-hidden="true">112</b><span><strong>' + esc(t("call112")) +
      "</strong><small>" + esc(t("call112Note")) + "</small></span></a>";
  }
  function topicIndex(group) {
    var items = L().topics.filter(function (x) { return x.group === group; });
    return '<ul class="index ' + group + '">' + items.map(function (x) {
      return '<li><a href="#t-' + x.id + '"><b>' + esc(x.title) + "</b><span>" + esc(x.summary) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  /* ---------- screens ---------- */
  function renderHome() {
    document.title = "BePrepared";
    main.innerHTML =
      '<section class="alertbar"><p>' + esc(t("alertQ")) + '</p><a class="btn-dark" href="#now">' + esc(t("alertBtn")) + "</a></section>" +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<h1 id="hero-title">' + esc(t("heroTitle")) + "</h1>" +
        '<p class="lead">' + esc(t("heroText")) + "</p>" +
        '<div class="calc">' +
          '<div class="calc-controls">' +
            '<div><span class="field-label" id="lbl-people">' + esc(t("people")) + "</span>" +
              '<div class="stepper" role="group" aria-labelledby="lbl-people">' +
                '<button type="button" data-step="-1" aria-label="' + esc(t("fewer")) + '">−</button>' +
                '<output id="people-out">' + state.people + "</output>" +
                '<button type="button" data-step="1" aria-label="' + esc(t("more")) + '">+</button>' +
              "</div></div>" +
            '<div><span class="field-label" id="lbl-days">' + esc(t("days")) + "</span>" +
              '<div class="seg" role="group" aria-labelledby="lbl-days">' +
                '<button type="button" data-days="3">3</button><button type="button" data-days="7">7</button>' +
              "</div></div>" +
          "</div>" +
          '<div class="totals">' +
            '<p class="total"><span class="num" id="water-out"></span><span class="unit">' + esc(t("waterOut")) + "</span></p>" +
            '<p class="total"><span class="num" id="food-out"></span><span class="unit">' + esc(t("foodOut")) + "</span></p>" +
          "</div>" +
          '<div class="strip" id="strip" aria-hidden="true"></div>' +
          '<p class="small">' + esc(t("calcNote")) + "</p>" +
          '<p class="more"><a href="#checklist">' + esc(t("calcLink")) + "</a></p>" +
        "</div>" +
      "</section>" +
      "<h2>" + esc(t("groupDuring")) + "</h2>" + topicIndex("during") +
      callBlock() +
      "<h2>" + esc(t("groupBefore")) + "</h2>" + topicIndex("before");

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
    var perDay = state.people * 3, html = "";
    for (var d = 1; d <= state.days; d++) {
      html += "<div><span>" + esc(t("day")) + " " + d + "</span><b>" + num(perDay) + " " + esc(t("litre")) + "</b></div>";
    }
    document.getElementById("strip").innerHTML = html;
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
      return '<aside class="note note-' + kind + '"><p class="note-label">' + ICON[kind] + esc(t(kind + "Label")) + "</p><p>" +
        esc(b[kind]) + "</p>" + (b.more ? '<p class="more"><a href="#' + b.more + '">' + esc(t("moreCountries")) + "</a></p>" : "") + "</aside>";
    }
    if (b.sign) return '<figure class="cd-sign">' + SIGN + "<figcaption>" + esc(t("signCaption")) + "</figcaption></figure>";
    if (b.call) return callBlock();
    return "";
  }

  function renderTopic(id) {
    var list = L().topics, i = -1;
    for (var k = 0; k < list.length; k++) if (list[k].id === id) i = k;
    if (i < 0) { location.replace("#guide"); return; }
    var x = list[i], prev = list[i - 1], next = list[i + 1];
    document.title = x.title + " — BePrepared";
    main.innerHTML =
      '<article class="topic">' +
        '<a class="crumb" href="#guide">' + esc(t("allTopics")) + "</a>" +
        '<p class="group-tag ' + x.group + '">' + esc(t(x.group === "during" ? "groupDuring" : "groupBefore")) + "</p>" +
        "<h1>" + esc(x.title) + "</h1>" +
        x.blocks.map(renderBlock).join("") +
        '<nav class="pager" aria-label="' + esc(t("allTopics")) + '">' +
          (prev ? '<a class="prev" href="#t-' + prev.id + '"><small>' + esc(t("prev")) + "</small><b>" + esc(prev.title) + "</b></a>" : "") +
          (next ? '<a class="next" href="#t-' + next.id + '"><small>' + esc(t("next")) + "</small><b>" + esc(next.title) + "</b></a>" : "") +
        "</nav>" +
      "</article>";
  }

  function renderNow() {
    document.title = t("nowTitle") + " — BePrepared";
    main.innerHTML =
      '<section class="now">' +
        '<div class="now-head"><h1>' + esc(t("nowTitle")) + "</h1></div>" +
        '<ol class="steps">' + t("nowSteps").map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
        callBlock() +
        "<h2>" + esc(t("nowIf")) + "</h2>" +
        '<ul class="jump">' + t("nowLinks").map(function (l) {
          return '<li><a href="#t-' + l[0] + '">' + esc(l[1]) + "</a></li>";
        }).join("") + "</ul>" +
        '<p class="key">' + esc(t("nowAllClear")) + "</p>" +
      "</section>";
  }

  function renderChecklist() {
    var items = L().checklist;
    document.title = t("listTitle") + " — BePrepared";
    main.innerHTML =
      "<h1>" + esc(t("listTitle")) + "</h1>" +
      "<p>" + esc(t("listIntro")) + "</p>" +
      '<div class="progress"><div class="bar" aria-hidden="true"><i id="bar"></i></div><p id="progress-text" aria-live="polite"></p></div>' +
      '<ul class="checks">' + items.map(function (label, i) {
        var extra = i === 1 ? "<em>" + esc(fmt(t("listHousehold"), { w: num(water()), d: state.days })) + "</em>" : "";
        return '<li><label><input type="checkbox" data-i="' + i + '"' + (state.checks[i] ? " checked" : "") +
          "><span>" + esc(label) + extra + "</span></label></li>";
      }).join("") + "</ul>" +
      '<div class="actions"><button type="button" class="btn primary" id="print">' + esc(t("listPrint")) + "</button>" +
      '<button type="button" class="btn" id="reset">' + esc(t("listReset")) + "</button></div>" +
      '<p class="small">' + esc(t("listSaved")) + "</p>";

    main.querySelector(".checks").addEventListener("change", function (e) {
      var i = Number(e.target.dataset.i); state.checks[i] = e.target.checked; save("checks", state.checks); updateProgress();
    });
    document.getElementById("print").addEventListener("click", function () { try { window.print(); } catch (e) { /* not available */ } });
    var reset = document.getElementById("reset");
    reset.addEventListener("click", function () {
      if (!state.resetArmed) {
        state.resetArmed = true; reset.textContent = t("listResetConfirm"); reset.classList.add("armed"); announce(t("listResetConfirm"));
        setTimeout(function () { state.resetArmed = false; if (reset.isConnected) { reset.textContent = t("listReset"); reset.classList.remove("armed"); } }, 4000);
        return;
      }
      state.resetArmed = false; state.checks = []; save("checks", []); renderChecklist(); announce(t("listCleared"));
      var r2 = document.getElementById("reset"); if (r2) r2.focus();
    });
    updateProgress();
  }

  function updateProgress() {
    var total = L().checklist.length, n = 0;
    for (var i = 0; i < total; i++) if (state.checks[i]) n++;
    document.getElementById("bar").style.width = (100 * n / total) + "%";
    document.getElementById("progress-text").textContent = fmt(t("listProgress"), { n: n, t: total });
  }

  function linkUrl(l) { return typeof l.url === "string" ? l.url : (l.url[state.lang] || l.url.en); }

  function renderCountries() {
    document.title = t("ctyTitle") + " — BePrepared";
    var lang = state.lang;
    var eu = COUNTRIES.filter(function (c) { return c.id === "eu"; });
    var rest = COUNTRIES.filter(function (c) { return c.id !== "eu"; })
      .sort(function (a, b) { return a.name[lang].localeCompare(b.name[lang], lang); });
    main.innerHTML =
      "<h1>" + esc(t("ctyTitle")) + "</h1>" +
      "<p>" + esc(t("ctyIntro")) + "</p>" +
      callBlock() +
      '<ul class="countries">' + eu.concat(rest).map(function (c) {
        var links = c.links.map(function (l) {
          return "<li>" + extLink(linkUrl(l), l.label[lang]) + "</li>";
        }).join("");
        var tel = (c.tel || []).map(function (x) {
          return "<p>" + esc(x.label[lang]) + ": " + x.nums.map(function (n, i) {
            return '<a href="tel:' + n + '">' + esc(x.show[i]) + "</a>";
          }).join(", ") + "</p>";
        }).join("");
        return '<li><details><summary><b>' + esc(c.name[lang]) + "</b><span>" + esc(c.org[lang]) + "</span></summary>" +
          '<div class="body"><ul>' + links + "</ul>" + tel + (c.note ? '<p class="small">' + esc(c.note[lang]) + "</p>" : "") +
          "</div></details></li>";
      }).join("") + "</ul>" +
      '<p class="small">' + esc(t("ctyLinks")) + "</p>" +
      '<p class="small">' + esc(t("ctyMissing")) + "</p>";
  }

  function renderAbout() {
    document.title = t("aboutTitle");
    main.innerHTML =
      '<section class="about">' +
        "<h1>" + esc(t("aboutTitle")) + "</h1>" +
        "<p>" + esc(t("aboutText")) + "</p>" +
        '<p class="warn">' + esc(t("aboutWarn")) + "</p>" +
        '<p class="state-line" id="state-line"></p>' +
        '<div class="install-row" id="install-row"></div>' +
        "<h2>" + esc(t("srcTitle")) + "</h2>" +
        "<p>" + esc(t("srcText")) + "</p>" +
        '<ul class="list"><li>' + extLink("https://suomi.fi/preparedness", t("srcGuide")) + "</li>" +
        "<li>" + extLink("https://72tuntia.fi/en/", t("src72")) + "</li></ul>" +
        "<h2>" + esc(t("licTitle")) + "</h2>" +
        "<p>" + esc(t("licText")) + "</p>" +
        '<p class="more">' + extLink("https://creativecommons.org/licenses/by-sa/4.0/", t("licLink")) + "</p>" +
        "<h2>" + esc(t("chgTitle")) + "</h2>" +
        '<ul class="list">' + t("chgList").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        "<p>" + esc(t("chgEndorse")) + "</p>" +
        "<h2>" + esc(t("a11yTitle")) + "</h2>" +
        "<p>" + esc(t("a11yText")) + "</p>" +
        "<h2>" + esc(t("privTitle")) + "</h2>" +
        "<p>" + esc(t("privText")) + "</p>" +
        '<p class="small">' + esc(t("fontsText")) + "<br>" + esc(t("version")) + " " + VERSION + "</p>" +
      "</section>";
    renderInstall();
    updateStatus();
  }

  /* ---------- router ---------- */
  /* Routes are plain hash names (#now, #checklist, #t-water …) so they also work inside embedded viewers. */
  function route() {
    var h = location.hash.replace(/^#\/?/, "").replace(/^t\//, "t-");
    if (h.indexOf("t-") === 0) { renderChrome("topic"); renderTopic(h.slice(2)); }
    else if (h === "now") { renderChrome("now"); renderNow(); }
    else if (h === "checklist") { renderChrome("checklist"); renderChecklist(); }
    else if (h === "countries") { renderChrome("countries"); renderCountries(); }
    else if (h === "about") { renderChrome("about"); renderAbout(); }
    else { renderChrome("home"); renderHome(); }
  }

  document.querySelector(".skip").addEventListener("click", function (e) {
    e.preventDefault(); main.focus();
  });

  window.addEventListener("hashchange", function () {
    route();
    window.scrollTo(0, 0);
    var h1 = main.querySelector("h1") || main;
    h1.setAttribute("tabindex", "-1");
    h1.focus({ preventScroll: true });
  });

  document.querySelector(".lang").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.dataset.lang === state.lang) return;
    state.lang = b.dataset.lang; save("lang", state.lang);
    var y = window.scrollY; route(); window.scrollTo(0, y);
    announce(state.lang === "el" ? "Ελληνικά" : "English");
  });

  document.getElementById("foot").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-size]"); if (!b) return;
    state.size = b.dataset.size; save("size", state.size); applySize();
    Array.prototype.forEach.call(document.querySelectorAll(".textsize button"), function (x) {
      x.setAttribute("aria-pressed", String(x.dataset.size === state.size));
    });
    announce(t("textSize") + ": " + t({ m: "sizeM", l: "sizeL", xl: "sizeXL" }[state.size]));
  });

  /* ---------- offline status, service worker, install ---------- */
  var swState = "preparing";
  function updateStatus() {
    var el = document.getElementById("status");
    var bar = document.getElementById("netbar");
    var offline = !navigator.onLine;
    var kind = offline ? "off" : swState === "ready" ? "ok" : swState === "none" ? "" : "wait";
    var msg = offline ? t("offline") : kind === "ok" ? t("ready") : kind === "wait" ? t("preparing") : "";
    bar.hidden = !offline;
    bar.innerHTML = offline ? ICON.off + "<span>" + esc(t("offline")) + "</span>" : "";
    el.hidden = !kind;
    el.dataset.state = offline ? "offline" : kind === "ok" ? "ready" : "";
    el.title = msg;
    el.innerHTML = kind ? ICON[kind] + '<span class="sr-only">' + esc(msg) + "</span>" : "";
    var line = document.getElementById("state-line");
    if (line) line.innerHTML = kind ? ICON[kind] + "<span>" + esc(msg) + "</span>" : "";
  }
  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);

  function toast(msg, actionLabel, action) {
    var el = document.getElementById("toast");
    el.innerHTML = "<span>" + esc(msg) + "</span>" + (actionLabel ? '<button type="button">' + esc(actionLabel) + "</button>" : "");
    el.hidden = false;
    if (actionLabel) el.querySelector("button").addEventListener("click", action);
  }

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").then(function (reg) {
      if (navigator.serviceWorker.controller === null && !reg.active) { swState = "preparing"; }
      navigator.serviceWorker.ready.then(function () { swState = "ready"; updateStatus(); });
      reg.addEventListener("updatefound", function () {
        var nw = reg.installing; if (!nw) return;
        nw.addEventListener("statechange", function () {
          if (nw.state === "installed" && navigator.serviceWorker.controller) {
            toast(t("updated"), t("reload"), function () { location.reload(); });
          }
        });
      });
    }).catch(function () { swState = "none"; updateStatus(); });
  } else { swState = "none"; }

  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; renderInstall(); });
  window.addEventListener("appinstalled", function () { deferredPrompt = null; renderInstall(); });

  function renderInstall() {
    var row = document.getElementById("install-row"); if (!row) return;
    var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    if (standalone) { row.innerHTML = ""; return; }
    if (deferredPrompt) {
      row.innerHTML = '<button type="button" class="btn primary" id="install">' + esc(t("install")) + "</button>";
      document.getElementById("install").addEventListener("click", function () {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(function () { deferredPrompt = null; renderInstall(); });
      });
    } else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      row.innerHTML = '<p class="small">' + esc(t("iosInstall")) + "</p>";
    } else { row.innerHTML = ""; }
  }

  applySize();
  route();
})();
