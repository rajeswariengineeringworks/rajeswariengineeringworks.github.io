(function () {
  var root = document.documentElement;
  var KEY = "rew-lang";

  function setLang(lang) {
    root.classList.remove("lang-ta", "lang-en");
    root.classList.add("lang-" + lang);
    root.setAttribute("lang", lang);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "en" || saved === "ta") setLang(saved);

  var btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      setLang(root.classList.contains("lang-en") ? "ta" : "en");
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

// Gallery lightbox (falls back to opening the image link without JS / <dialog>)
(function () {
  var dlg = document.getElementById("lightbox");
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery .g-item"));
  if (!dlg || typeof dlg.showModal !== "function" || !links.length) return;
  var img = dlg.querySelector("img");
  var cap = dlg.querySelector(".lb-cap");
  var idx = 0;

  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx];
    var thumb = a.querySelector("img");
    img.src = a.getAttribute("href");
    img.alt = thumb.alt;
    var lang = document.documentElement.classList.contains("lang-en") ? "en" : "ta";
    var c = a.querySelector('.g-cap [lang="' + lang + '"]');
    cap.textContent = c ? c.textContent : thumb.alt;
  }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(i);
      dlg.showModal();
    });
  });
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  var x0 = null;
  dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
