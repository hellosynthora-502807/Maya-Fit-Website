/* Builds every page from data.js. To change words, prices or pictures, edit data.js instead. */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) {
    document.body.insertAdjacentHTML("beforeend",
      '<p style="padding:24px">The site content could not be loaded. If you just edited data.js, check for a missing quote or comma.</p>');
    return;
  }

  var S = D.settings || {};
  var pageName = document.body.getAttribute("data-page");
  var P = D[pageName] || {};

  /* ---------- helpers ---------- */
  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^[a-z][a-z0-9+.-]*:/i.test(u) && !/^(https?|mailto|tel):/i.test(u) ? "#" : u;
  }
  function link(text, url, cls) {
    url = safeUrl(url);
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="' + esc(url) + '"' +
      (/^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(text) + "</a>";
  }
  function emailLink(cls) {
    /* <wbr> lets the address wrap just before the @ on very narrow screens */
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="mailto:' + esc(S.email) + '" data-email>' +
      esc(S.email).replace("@", "<wbr>@") + "</a>";
  }
  /* text with **bold**, [words](link), {email} and {instagram} */
  function rich(t) {
    return String(t == null ? "" : t)
      .split(/(\[[^\]]+\]\([^)\s]+\)|\{email\}|\{instagram\}|\*\*.+?\*\*)/)
      .map(function (part) {
        var m;
        if (part === "{email}") return emailLink();
        if (part === "{instagram}") return link(S.instagramName, S.instagramLink);
        if ((m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part))) return link(m[1], m[2]);
        if ((m = /^\*\*(.+)\*\*$/.exec(part))) return "<b>" + rich(m[1]) + "</b>";
        return esc(part);
      }).join("");
  }
  function each(list, fn) { return (list || []).map(fn).join(""); }
  function p(t, cls) { return t ? "<p" + (cls ? ' class="' + cls + '"' : "") + ">" + rich(t) + "</p>" : ""; }
  function img(pic, attrs) {
    return pic && pic.file
      ? '<img src="' + esc(pic.file) + '" alt="' + esc(pic.description) + '"' + (attrs || "") + ">" : "";
  }
  function moreLink(l) { return l && l.text ? link(l.text, l.link, "more") : ""; }

  /* ---------- shared parts ---------- */
  function buyButton(text, cls) {
    var ok = /^https?:\/\//i.test(S.buyLink || "");
    var url = ok ? S.buyLink : (pageName === "guide" ? "contact.html" : "guide.html#buy");
    return '<a class="btn' + (cls ? " " + cls : "") + '" href="' + esc(url) + '" data-buy>' + esc(text) + "</a>";
  }
  var hasLaunch = String(S.launchPrice || "").trim() !== "";
  function price() {
    return '<p class="price"><span>$' + esc(hasLaunch ? S.launchPrice : S.price) + "</span>" +
      (hasLaunch ? " <s>$" + esc(S.price) + "</s>" : "") + "</p>";
  }
  function priceNote() { return p(((hasLaunch ? (S.launchNote || "") + " " : "") + (S.taxNote || "")).trim(), "fine"); }
  function brand() {
    return '<a class="brand" href="index.html">' + esc(D.brand.first) + "<span>" + esc(D.brand.highlighted) + "</span></a>";
  }
  function notice() { return '<div class="notice">' + p(D.healthNotice) + "</div>"; }
  function tick(items) { return '<ul class="tick">' + each(items, function (t) { return "<li>" + rich(t) + "</li>"; }) + "</ul>"; }
  function pageHead(extra) {
    return '<section class="page-head"><div class="wrap"><h1>' + esc(P.heading) + "</h1>" + p(P.intro, "lead") + (extra || "") + "</div></section>";
  }
  function buyStrip() {
    var b = D.buyStrip;
    return '<section class="band"><div class="wrap split"><div><h2>' + esc(b.heading) + "</h2>" + p(b.text) +
      '</div><div class="band-buy">' + price() + buyButton(b.button, "dark") + priceNote() + "</div></div></section>";
  }
  function moves(list, tag, cls) {
    return '<ul class="moves ' + cls + '">' + each(list, function (m) {
      return '<li class="move">' + img(m.picture, ' width="540" height="440"') +
        "<" + tag + ">" + esc(m.name) + "</" + tag + ">" + p(m.text) + "</li>";
    }) + "</ul>";
  }
  function sections(list) {
    return each(list, function (s) {
      return "<h2>" + esc(s.heading) + "</h2>" + img(s.picture, ' class="portrait"') +
        each([].concat(s.text || []), function (t) {
          return t && t.list ? "<ul>" + each(t.list, function (i) { return "<li>" + rich(i) + "</li>"; }) + "</ul>" : p(t);
        });
    });
  }
  function weekPicture(pic) {
    var o = '<svg class="sun" viewBox="16 12 448 420" role="img" aria-label="' + esc(pic.description) + '">' +
      '<defs><clipPath id="sun-clip"><circle cx="240" cy="250" r="160"/></clipPath></defs>' +
      '<circle cx="240" cy="250" r="174" fill="#ffc928"/>' +
      '<image href="' + esc(pic.file) + '" x="80" y="90" width="320" height="320" preserveAspectRatio="xMidYMid slice" clip-path="url(#sun-clip)"/>';
    for (var i = 0; i < 7; i++) {
      var a = Math.PI * (180 - i * 30) / 180;
      var x = Math.round(240 + 200 * Math.cos(a)), y = Math.round(250 - 200 * Math.sin(a));
      o += '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#fff" stroke="#ffc928" stroke-width="4"/>' +
        '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#2b2310">' + (i + 1) + "</text>";
    }
    return o + "</svg>";
  }
  function legalPage() {
    return '<section class="legal"><div class="wrap prose"><h1>' + esc(P.heading) + "</h1>" +
      p(P.updated, "updated") + p(P.intro) + sections(P.sections) + "</div></section>";
  }

  /* ---------- pages ---------- */
  var pages = {
    home: function () {
      return '<section class="hero"><div class="wrap split"><div><h1>' + esc(P.heading) + "</h1>" + p(P.intro, "lead") +
        '<div class="cta">' + buyButton(P.buyButton) + link(P.secondButton.text, P.secondButton.link, "btn ghost") + "</div>" +
        p(P.smallText, "fine") + "</div>" + weekPicture(P.picture) + "</div></section>" +

        '<section class="pale"><div class="wrap"><h2>' + esc(P.planHeading) + '</h2><dl class="facts">' +
        each(P.plan, function (f) { return "<div><dt>" + esc(f.title) + "</dt><dd>" + rich(f.text) + "</dd></div>"; }) +
        "</dl></div></section>" +

        '<section><div class="wrap"><div class="head-row"><h2>' + esc(P.movesHeading) + "</h2>" + moreLink(P.movesLink) + "</div>" +
        moves((D.moves || []).filter(function (m) { return m.onHome; }), "h3", "four") + "</div></section>" +

        '<section class="pale"><div class="wrap split">' + img(P.mayaPicture, ' class="portrait"') +
        "<div><h2>" + esc(P.mayaHeading) + "</h2>" + p(P.mayaText) + "<p>" + moreLink(P.mayaLink) + "</p>" + notice() +
        "</div></div></section>" + buyStrip();
    },
    guide: function () {
      return pageHead() + '<section class="tight"><div class="wrap product"><div><h2>' + esc(P.insideHeading) + '</h2><div class="rows">' +
        each(P.inside, function (r) { return "<div><h3>" + esc(r.title) + "</h3>" + p(r.text) + "</div>"; }) + "</div>" +
        '<div class="pair">' + each(P.pictures, function (i) { return img(i, ' width="800" height="1000" loading="lazy"'); }) + "</div>" +
        "<h2>" + esc(P.whoHeading) + "</h2>" + tick(P.who) + "</div>" +
        '<aside class="buy" id="buy"><h2>' + esc(P.buyHeading) + "</h2>" + price() + priceNote() + tick(P.buyPoints) +
        buyButton(P.buyButton) + p(P.buySmallText, "fine") + "</aside></div></section>" +
        '<section class="pale"><div class="wrap narrow">' + notice() + "</div></section>";
    },
    gallery: function () {
      function group(g) { return (D.moves || []).filter(function (m) { return m.group === g; }); }
      var photos = (P.photos || []).length
        ? '<section class="tight"><div class="wrap"><ul class="photos">' + each(P.photos, function (i) {
            return "<li>" + img(i, ' width="800" height="1000" loading="lazy"') + p(i.caption) + "</li>";
          }) + "</ul>" + p(P.photosNote, "fine") + "</div></section>" : "";
      return pageHead() + photos + '<section class="tight"><div class="wrap"><h2>' + esc(P.movesHeading) + "</h2>" +
        '<h3 class="group">' + esc(P.feetHeading) + "</h3>" + moves(group("feet"), "h4", "three") +
        '<h3 class="group">' + esc(P.floorHeading) + "</h3>" + moves(group("floor"), "h4", "five") +
        p(P.movesNote, "fine") + "</div></section>" + buyStrip();
    },
    about: function () {
      return pageHead() + '<section class="tight"><div class="wrap prose">' + sections(P.sections) + notice() +
        p(P.closingText) + "</div></section>" + buyStrip();
    },
    faq: function () {
      return pageHead() + '<section class="tight"><div class="wrap prose">' + each(P.questions, function (q) {
        return "<details><summary>" + esc(q.question) + "</summary>" + p(q.answer) + "</details>";
      }) + p(P.closingText) + "</div></section>" + buyStrip();
    },
    contact: function () {
      return pageHead("<p>" + emailLink("btn") + "</p>") +
        '<section class="tight"><div class="wrap prose">' + sections(P.sections) + "</div></section>";
    },
    terms: legalPage,
    privacy: legalPage,
    notFound: function () { return pageHead("<p>" + link(P.button.text, P.button.link, "btn") + "</p>"); }
  };

  /* ---------- put the page together ---------- */
  var here = { home: "index.html", notFound: "" }[pageName];
  if (here === undefined) here = pageName + ".html";

  if (P.browserTitle) document.title = P.browserTitle;
  var desc = document.querySelector('meta[name="description"]');
  if (desc && P.searchDescription) desc.setAttribute("content", P.searchDescription);

  document.body.insertAdjacentHTML("afterbegin",
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site"><div class="wrap">' + brand() +
    '<button class="nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav"><span class="bars" aria-hidden="true"></span></button>' +
    '<nav class="site" id="site-nav">' + each(D.menu, function (l) {
      var a = link(l.text, l.link);
      return l.link === here ? a.replace("<a", '<a aria-current="page"') : a;
    }) + buyButton(D.menuButton, "small") + "</nav></div></header>" +
    '<main id="main">' + pages[pageName]() + "</main>" +
    '<footer><div class="wrap"><div class="cols"><div>' + brand() + p(D.footer.tagline) + "</div>" +
    '<nav aria-label="Footer">' + each(D.footer.links, function (l) { return link(l.text, l.link); }) + "</nav></div>" +
    p(D.footer.smallPrint, "legal-line") + "</div></footer>");

  /* ---------- phone menu: opens and closes the links ---------- */
  var btn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function isOpen() { return btn.getAttribute("aria-expanded") === "true"; }
  function setOpen(open) { btn.setAttribute("aria-expanded", String(open)); }

  btn.addEventListener("click", function () { setOpen(!isOpen()); });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (isOpen() && !btn.contains(e.target) && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { setOpen(false); btn.focus(); }
  });
})();
