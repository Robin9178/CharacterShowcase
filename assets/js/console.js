/* ROBIN ARCHIVE — private console (no dependencies) */
(function () {
  "use strict";
  var KEY = "robin_console_unlocked";

  function isUnlocked() {
    try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }

  function lockAndReturn() {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    window.location.replace("index.html");
  }

  if (!isUnlocked()) {
    window.location.replace("index.html");
    return;
  }

  document.documentElement.classList.add("js");
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
  document.querySelectorAll("[data-console-exit]").forEach(function (btn) {
    btn.addEventListener("click", lockAndReturn);
  });
  window.addEventListener("pageshow", function (event) {
    if (event.persisted && !isUnlocked()) window.location.replace("index.html");
  });
})();
