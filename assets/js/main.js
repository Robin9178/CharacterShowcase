/* ROBIN ARCHIVE — progressive enhancement (no dependencies) */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  /* ---------- Footer year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Header scroll state ---------- */
  var header = doc.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 14) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("primary-nav");
  var mobileQuery = window.matchMedia("(max-width: 960px)");

  function setNav(open) {
    if (!navToggle || !nav) return;
    doc.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    if (open) {
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    } else if (doc.activeElement && nav.contains(doc.activeElement)) {
      navToggle.focus();
    }
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNav(!doc.body.classList.contains("nav-open"));
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (link) setNav(false);
    });

    doc.addEventListener("click", function (event) {
      if (!doc.body.classList.contains("nav-open")) return;
      if (!event.target.closest) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setNav(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && doc.body.classList.contains("nav-open")) {
        setNav(false);
      }
    });

    mobileQuery.addEventListener("change", function (event) {
      if (!event.matches) setNav(false);
    });

    window.addEventListener("focusin", function (event) {
      if (!doc.body.classList.contains("nav-open")) return;
      if (!event.target.closest || (!nav.contains(event.target) && !navToggle.contains(event.target))) {
        setNav(false);
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll("[data-reveal]"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ---------- Gallery filter + lightbox ---------- */
  var gallery = doc.getElementById("gallery");
  if (!gallery) return;

  var filterButtons = Array.prototype.slice.call(gallery.querySelectorAll(".filter-btn"));
  var groups = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-group"));
  var countEl = gallery.querySelector("[data-filter-count]");
  var currentGroup = "all";

  function visibleTiles() {
    var tiles = [];
    groups.forEach(function (group) {
      if (group.hidden) return;
      Array.prototype.forEach.call(group.querySelectorAll(".tile"), function (tile) {
        tiles.push(tile);
      });
    });
    return tiles;
  }

  function updateCount() {
    var tiles = visibleTiles();
    if (countEl) {
      var totalTiles = gallery ? gallery.querySelectorAll(".tile").length : 0;
      countEl.textContent = "显示 " + tiles.length + " 张 · 共 " + totalTiles + " 张";
    }
    return tiles;
  }

  function applyFilter(group) {
    currentGroup = group;
    filterButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === group ? "true" : "false");
    });
    groups.forEach(function (section) {
      section.hidden = !(group === "all" || section.dataset.group === group);
    });
    updateCount();
    var url = new URL(window.location.href);
    if (group === "all") {
      url.searchParams.delete("group");
    } else {
      url.searchParams.set("group", group);
    }
    window.history.replaceState({}, "", url.toString());
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.dataset.filter || "all");
    });
  });

  var initialGroup = new URLSearchParams(window.location.search).get("group");
  if (initialGroup === "robin" || initialGroup === "sp" || initialGroup === "zzz") {
    applyFilter(initialGroup);
  } else {
    applyFilter("all");
  }

  var lightbox = doc.getElementById("lightbox");
  if (!lightbox) return;

  var lbImage = doc.getElementById("lightbox-img");
  var lbTitle = doc.getElementById("lightbox-title");
  var lbDesc = doc.getElementById("lightbox-desc");
  var lbIndex = doc.getElementById("lightbox-index");
  var lbSource = doc.getElementById("lightbox-source");
  var lbClose = lightbox.querySelector(".lightbox__close");
  var lbPrev = lightbox.querySelector(".lightbox__nav--prev");
  var lbNext = lightbox.querySelector(".lightbox__nav--next");
  var activeTiles = [];
  var activeIndex = 0;

  function fillLightbox(tile) {
    var index = activeTiles.indexOf(tile);
    if (index === -1) return;
    activeIndex = index;
    var img = tile.querySelector("img");
    lbImage.src = tile.dataset.full || (img ? img.currentSrc || img.src : "");
    lbImage.alt = tile.dataset.alt || (img ? img.alt : "");
    lbImage.width = Number(tile.dataset.width || (img ? img.naturalWidth : 0) || 0);
    lbImage.height = Number(tile.dataset.height || (img ? img.naturalHeight : 0) || 0);
    lbTitle.textContent = tile.dataset.title || "";
    lbDesc.textContent = tile.dataset.desc || "";
    lbIndex.textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(activeTiles.length).padStart(2, "0");
    lbSource.href = tile.dataset.source || "sources.html#images";
    lbSource.setAttribute("aria-label", "查看这张图片的来源：" + (tile.dataset.title || "图片来源"));
  }

  function stepLightbox(direction) {
    if (!activeTiles.length) return;
    var next = (activeIndex + direction + activeTiles.length) % activeTiles.length;
    fillLightbox(activeTiles[next]);
  }

  function openLightbox(tile) {
    activeTiles = visibleTiles();
    if (!activeTiles.length) return;
    fillLightbox(tile);
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    doc.body.classList.add("no-scroll");
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (typeof lightbox.close === "function") {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
  }

  doc.addEventListener("click", function (event) {
    if (!event.target.closest) return;
    var tile = event.target.closest(".tile");
    if (!tile || !gallery.contains(tile)) return;
    openLightbox(tile);
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
  if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("close", function () {
    doc.body.classList.remove("no-scroll");
  });

  lightbox.addEventListener("cancel", function () {
    doc.body.classList.remove("no-scroll");
  });

  doc.addEventListener("keydown", function (event) {
    if (!lightbox.open) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    }
  });
})();

// Hidden image dialog for the special-thanks easter egg.
(function () {
  var dialog = document.getElementById("wangnidi-dialog");
  if (!dialog) return;
  var triggers = document.querySelectorAll("[data-mystery-trigger]");
  var closeBtn = dialog.querySelector("[data-mystery-close]");

  triggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
  }

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  });
})();

/* ---------- Private console gate ---------- */
(function () {
  "use strict";
  var STORAGE_KEY = "robin_console_unlocked";
  var GATE_PASSWORD = "DB4886";
  var gate = document.getElementById("console-gate");
  if (!gate) return;
  var form = gate.querySelector("form");
  var input = gate.querySelector("input");
  var triggers = document.querySelectorAll("[data-console-trigger]");
  var closeBtn = gate.querySelector("[data-gate-close]");

  function isUnlocked() {
    try { return sessionStorage.getItem(STORAGE_KEY) === "1"; } catch (e) { return false; }
  }

  function openGate() {
    if (isUnlocked()) {
      window.location.href = "console.html";
      return;
    }
    gate.classList.remove("is-error");
    if (input) {
      input.value = "";
      input.removeAttribute("aria-invalid");
    }
    if (typeof gate.showModal === "function") gate.showModal();
    else gate.setAttribute("open", "");
    if (input) {
      window.setTimeout(function () { input.focus(); }, 60);
    }
  }

  function closeGate() {
    if (typeof gate.close === "function") gate.close();
    else gate.removeAttribute("open");
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      openGate();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeGate);

  gate.addEventListener("click", function (event) {
    if (event.target === gate) closeGate();
  });

  gate.addEventListener("cancel", function () {
    gate.classList.remove("is-error");
  });

  if (form && input) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (input.value.trim() === GATE_PASSWORD) {
        try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch (e) {}
        closeGate();
        window.location.href = "console.html";
      } else {
        gate.classList.remove("is-error");
        void gate.offsetWidth;
        gate.classList.add("is-error");
        input.value = "";
        input.setAttribute("aria-invalid", "true");
        input.focus();
      }
    });
    input.addEventListener("input", function () {
      gate.classList.remove("is-error");
      input.removeAttribute("aria-invalid");
    });
  }
})();
