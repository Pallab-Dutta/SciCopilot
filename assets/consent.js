/* SciCoagent consent + analytics: the ONE copy, loaded by scicoagent.com, /blog/,
   benjamin.scicoagent.com and eratost.scicoagent.com as
     <script async src="https://scicoagent.com/assets/consent.js" data-clarity="PROJECT_ID"></script>
   (leave data-clarity out on pages that should have Google Analytics only).

   Nothing is requested from Google or Microsoft until the visitor presses Accept. The choice is
   one cookie on .scicoagent.com, so it is asked once for all our sites. "Cookie settings" is
   added next to the footer's Privacy link; any [data-cookie-settings] element opens it too. */
(function () {
  "use strict";
  var GA = "G-6DGC5918YJ", COOKIE = "sc_consent", DAYS = 180;
  var tag = document.currentScript, clarityId = tag && tag.getAttribute("data-clarity");
  if (window.top !== window.self || window.__scConsent) return;   // not inside embeds, not twice
  window.__scConsent = true;

  var host = location.hostname, live = /(^|\.)scicoagent\.com$/.test(host);
  var domain = live ? "; domain=.scicoagent.com" : "";
  var started = false, box = null, opener = null;

  function read() {
    var m = document.cookie.match(/(?:^|; )sc_consent=(granted|denied)/);
    return m ? m[1] : "";
  }
  function save(v) {
    document.cookie = COOKIE + "=" + v + "; path=/; max-age=" + DAYS * 86400 + domain +
      "; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  }
  function load(src) {
    var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s);
  }
  /* Addresses can hold private things (report ids, sign-in codes, search text), so analytics
     only gets the page itself plus campaign tags. */
  function clean(url) {
    try {
      var u = new URL(url), keep = new URLSearchParams();
      u.searchParams.forEach(function (v, k) { if (/^(utm_\w+|gclid)$/.test(k)) keep.append(k, v); });
      var q = keep.toString();
      return u.origin + u.pathname + (q ? "?" + q : "");
    } catch (e) { return ""; }
  }

  function start() {
    if (!live) return;                                            // no analytics from local copies
    window["ga-disable-" + GA] = false;
    if (started) {
      window.gtag("consent", "update", { analytics_storage: "granted" });
    } else {
      started = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("set", { page_location: clean(location.href), page_referrer: clean(document.referrer) });
      window.gtag("js", new Date());
      window.gtag("config", GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
      load("https://www.googletagmanager.com/gtag/js?id=" + GA);
      if (clarityId) {
        window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
        load("https://www.clarity.ms/tag/" + clarityId);
      }
    }
    if (window.clarity) window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  }

  function stop() {
    window["ga-disable-" + GA] = true;
    if (started) window.gtag("consent", "update", { analytics_storage: "denied" });
    if (started && window.clarity) {
      window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      window.clarity("stop");
    }
    document.cookie.split("; ").forEach(function (c) {
      var n = c.split("=")[0];
      if (!/^(_ga|_ga_\w+|_clck|_clsk)$/.test(n)) return;
      ["", "; domain=" + host, domain].forEach(function (d) { document.cookie = n + "=; path=/; max-age=0" + d; });
    });
  }

  function choose(v) {
    var before = read();
    save(v);
    if (v === "granted") { if (before !== "granted" || !started) start(); } else stop();
    close();
  }
  function close() {
    if (box) { box.remove(); box = null; document.documentElement.classList.remove("sc-consent-open"); }
    if (opener && opener.focus) opener.focus();
    opener = null;
  }

  var CSS = "#sc-consent{position:fixed;left:12px;bottom:12px;z-index:2147483000;box-sizing:border-box;width:290px;" +
    "max-width:calc(100vw - 24px);padding:11px 13px;background:#fffdf8;color:#2c2416;border:1px solid #d9c9a6;" +
    "border-radius:10px;box-shadow:0 6px 22px rgba(44,36,22,.2);font:400 13px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif;text-align:left}" +
    "#sc-consent p{margin:0 0 9px;font:inherit;color:inherit}#sc-consent a{color:#3e5c85;text-decoration:underline}" +
    "#sc-consent div{display:flex;gap:8px}" +
    "#sc-consent button{flex:1;min-height:32px;margin:0;padding:5px 10px;border:1px solid #2c2416;border-radius:7px;" +
    "background:#2c2416;color:#fffdf8;font:600 13px/1.2 system-ui,-apple-system,'Segoe UI',sans-serif;cursor:pointer}" +
    "#sc-consent button:hover{background:#4a3f2a}#sc-consent button:focus-visible{outline:3px solid #5576a6;outline-offset:2px}" +
    // Phones: a full-width strip with finger-sized buttons; Eratost's "Scroll" hint moves up above it.
    "@media(max-width:760px){#sc-consent{width:calc(100vw - 24px)}#sc-consent button{min-height:40px}" +
    "html.sc-consent-open .scrollcue{bottom:calc(var(--sc-consent-h,120px) + 24px)}}" +
    "@media print{#sc-consent{display:none}}";

  function open(from) {
    if (box) return;
    opener = from || null;
    if (!document.getElementById("sc-consent-css")) {
      var st = document.createElement("style"); st.id = "sc-consent-css"; st.textContent = CSS; document.head.appendChild(st);
    }
    box = document.createElement("section");
    box.id = "sc-consent";
    box.setAttribute("aria-label", "Cookie choice");
    // Same button style for both answers on purpose: declining must be as easy as accepting.
    box.innerHTML = '<p>May we use analytics cookies (Google Analytics, Microsoft Clarity) to improve the site? Never for ads. ' +
      '<a href="https://scicoagent.com/privacy/#cookies">Details</a></p>' +
      '<div><button type="button" data-v="denied">Decline</button><button type="button" data-v="granted">Accept</button></div>';
    box.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (v) choose(v);
    });
    document.body.appendChild(box);
    document.documentElement.style.setProperty("--sc-consent-h", box.offsetHeight + "px");
    document.documentElement.classList.add("sc-consent-open");
    if (from) box.querySelector("button").focus();                // only when the visitor asked for it
  }

  function ready() {
    var links = document.querySelectorAll('footer a[href*="privacy"]'), last = links[links.length - 1];
    if (last && !document.querySelector("footer [data-cookie-settings]")) {
      var a = document.createElement("a");
      a.href = "#cookie-settings"; a.textContent = "Cookie settings"; a.className = last.className;
      a.setAttribute("data-cookie-settings", "");
      last.after(document.createTextNode(" · "), a);
    }
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-cookie-settings]");
      if (t) { e.preventDefault(); open(t); }
    });
    // Browsers that send Global Privacy Control have already said no; they can still opt in.
    if (!read() && !navigator.globalPrivacyControl) open();
  }

  if (read() === "granted") start();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
})();
