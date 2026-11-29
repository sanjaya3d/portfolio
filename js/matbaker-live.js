/* SANJAYA 3D — portfolio
   Part 17: the live Mat-Baker download count.
   A scheduled GitHub job (.github/workflows/matbaker-downloads.yml) copies the public "Downloads" number from your
   Blender Extensions page into matbaker.json on the "data" branch of this repository. This file reads that JSON
   (raw.githubusercontent.com allows it) and swaps the number on the page.
   If anything is missing or looks wrong, the number typed into index.html simply stays. Nothing here can break the page. */
(() => {
  "use strict";

  const num = document.getElementById("matbaker-downloads");
  const note = document.getElementById("matbaker-asof");
  const src = num && num.getAttribute("data-live-src");
  if (!num || !src || !("fetch" in window)) return;

  const base = Number(num.dataset.count);          // the number in index.html: the fallback, and also the lowest believable value
  if (!Number.isFinite(base) || base < 1) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let asked = false;

  function apply(data) {
    const n = data && data.downloads;
    // Downloads only go up, so a smaller or absurdly large number is ignored.
    if (typeof n !== "number" || !Number.isInteger(n) || n < base || n > base * 20) return;

    num.dataset.count = String(n);                 // main.js's count-up reads this while it runs
    const counterIdle = reduceMotion || !("IntersectionObserver" in window) || num.dataset.counted === "1";
    if (counterIdle) num.textContent = n.toLocaleString("en-US");

    const when = Date.parse(data.checked);
    if (note && Number.isFinite(when) && when <= Date.now() + 864e5) {
      note.textContent = "Updated " + new Date(when).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
      note.hidden = false;
    }
  }

  function load() {
    if (asked) return;
    asked = true;
    const ctrl = "AbortController" in window ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctrl) ctrl.abort(); }, 6000);
    fetch(src, { cache: "no-cache", credentials: "omit", referrerPolicy: "no-referrer", signal: ctrl ? ctrl.signal : undefined })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
      .then(apply)
      .catch(() => {})                             // any problem: keep the number already on the page
      .then(() => clearTimeout(timer));
  }

  // Ask only when the number is about to be seen, so visitors who never scroll that far cost nothing.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
    }, { rootMargin: "800px 0px" });
    io.observe(num);
  } else {
    load();
  }
})();
