/* Counts visits to axislabs.uk, using GoatCounter. No cookies. Nothing that says who anyone is.
   It sends the page's name, the site that linked here, and the screen width. It never sends what
   anyone types, searches or clicks, or anything after the "?" in the address, except a short label
   we put in our own links, such as ?from=linkedin.
   Nobody is counted if they press "Don't count my visits" on the privacy page, or if their browser
   asks sites not to track. Never add this file to the onboarding form or to a client's report. */
(function () {
  "use strict";
  var KEY = "axis-nocount", HOSTS = ["axislabs.uk", "www.axislabs.uk"];
  function out() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function asked() { return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1" || window.doNotTrack === "1"; }

  function count() {
    if (HOSTS.indexOf(location.hostname) < 0 || out() || asked() || !navigator.sendBeacon) return;
    var page = location.pathname.replace(/index\.html$/, "") || "/", from = "";
    var label = /[?&]from=([a-z0-9-]{1,20})(?:&|$)/.exec(location.search);
    if (label) from = label[1];
    else try { var r = new URL(document.referrer); if (HOSTS.indexOf(r.hostname) < 0) from = r.origin; } catch (e) { }
    var send = { p: page, t: document.title, r: from, s: screen.width, b: navigator.webdriver ? 153 : 0, rnd: Math.random().toString(36).slice(2, 7) };
    navigator.sendBeacon("https://axislabs.goatcounter.com/count?" + Object.keys(send).filter(function (k) { return send[k] !== ""; }).map(function (k) { return k + "=" + encodeURIComponent(send[k]); }).join("&"));
  }
  if (document.visibilityState === "prerender") document.addEventListener("visibilitychange", count, { once: true });
  else count();

  /* the switch on the privacy page */
  var b = document.getElementById("nocount"), say = document.getElementById("nocount-now");
  if (!b) return;
  function paint() {
    if (asked()) { b.parentNode.hidden = true; say.textContent = "Your browser asks sites not to track you, so your visits aren't counted."; return; }
    b.parentNode.hidden = false; b.textContent = out() ? "Count my visits again" : "Don't count my visits";
    say.textContent = out() ? "Your visits in this browser are not being counted." : "Your visits are being counted.";
  }
  b.addEventListener("click", function () {
    try { if (out()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, "1"); paint(); }
    catch (e) { say.textContent = "Your browser blocked this setting. Email founder@axislabs.uk and we'll help."; }
  });
  paint();
})();
