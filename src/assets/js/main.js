/* Ruang Riset Ners — interaksi halaman (tanpa library tambahan) */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Notifikasi kecil ---------- */
  var toastEl = $(".toast"), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ---------- Mode terang / gelap ---------- */
  var themeBtn = $(".theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store.set("rrn-theme", next);
      toast(next === "dark" ? "Mode gelap aktif" : "Mode terang aktif");
    });
  }

  /* ---------- Header sembunyi saat scroll ke bawah ---------- */
  var header = $(".site-header"), lastY = window.scrollY, ticking = false;
  var bar = $(".progress span"), toTop = $(".to-top"), article = $(".post-body");
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      var open = doc.body.classList.contains("no-scroll");
      if (!open && y > 160 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 160) header.classList.remove("is-hidden");
    }
    if (bar && article) {
      var r = article.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.6;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      bar.style.width = (p * 100).toFixed(1) + "%";
    }
    if (toTop) toTop.hidden = y < 700;
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });

  /* ---------- Panel (menu & pencarian) ---------- */
  var lastFocus = null;
  function openPanel(el, focusSel) {
    if (!el) return;
    lastFocus = doc.activeElement;
    el.hidden = false;
    doc.body.classList.add("no-scroll");
    doc.body.style.overflow = "hidden";
    var f = focusSel ? $(focusSel, el) : null;
    setTimeout(function () { (f || el).focus && (f || el).focus(); }, 30);
  }
  function closePanel(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    doc.body.classList.remove("no-scroll");
    doc.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-close]").forEach(function (b) {
    b.addEventListener("click", function () { closePanel(b.closest(".drawer, .search-panel")); });
  });

  var drawer = $("#drawer"), menuBtn = $(".menu-btn");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      openPanel(drawer, ".drawer-head .icon-btn");
      menuBtn.setAttribute("aria-expanded", "true");
    });
  }

  var panel = $("#search-panel"), input = $("#search-q"), results = $(".search-panel .search-results");
  $$(".search-btn").forEach(function (b) {
    b.addEventListener("click", function () { openPanel(panel, "#search-q"); });
  });

  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closePanel(panel); closePanel(drawer);
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
    var tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "/" && tag !== "input" && tag !== "textarea" && !e.target.isContentEditable) {
      e.preventDefault();
      openPanel(panel, "#search-q");
    }
  });

  /* ---------- Pencarian ---------- */
  var indexData = null, indexPromise = null;
  function loadIndex() {
    if (indexData) return Promise.resolve(indexData);
    if (!indexPromise) {
      indexPromise = fetch("/search.json").then(function (r) { return r.json(); }).then(function (d) { indexData = d; return d; })
        .catch(function () { indexPromise = null; return []; });
    }
    return indexPromise;
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function highlight(text, terms) {
    var out = esc(text);
    terms.forEach(function (t) {
      if (t.length < 2) return;
      out = out.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>");
    });
    return out;
  }
  function search(q, data) {
    var terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return { terms: terms, items: [] };
    var items = data.map(function (p) {
      var t = norm(p.t), d = norm(p.d), c = norm((p.c || []).join(" "));
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var w = terms[i], s = 0;
        if (t.indexOf(w) > -1) s += 10;
        if (c.indexOf(w) > -1) s += 5;
        if (d.indexOf(w) > -1) s += 2;
        if (!s) return null;
        score += s;
      }
      return { p: p, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });
    return { terms: terms, items: items.map(function (x) { return x.p; }) };
  }
  function itemHtml(p, terms) {
    var img = p.i ? '<img src="' + esc(p.i) + '" alt="" loading="lazy" width="64" height="44">' : '<span class="sr-ph" aria-hidden="true"></span>';
    return '<a class="sr-item" href="' + esc(p.u) + '">' + img +
      '<span><strong>' + highlight(p.t, terms) + '</strong><small>' + esc((p.c || [])[0] || "Artikel") + " · " + esc(p.dt) + "</small></span></a>";
  }

  if (input && results) {
    var active = -1, timer;
    input.addEventListener("focus", loadIndex, { once: true });
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = input.value.trim();
        if (!q) { results.innerHTML = ""; return; }
        loadIndex().then(function (data) {
          var r = search(q, data);
          active = -1;
          results.innerHTML = r.items.length
            ? r.items.slice(0, 8).map(function (p) { return itemHtml(p, r.terms); }).join("") +
              (r.items.length > 8 ? '<a class="sr-item" href="/search?q=' + encodeURIComponent(q) + '"><span><strong>Lihat semua ' + r.items.length + " hasil →</strong></span></a>" : "")
            : '<p class="sr-empty">Tidak ada artikel yang cocok dengan “' + esc(q) + "”.</p>";
        });
      }, 120);
    });
    input.addEventListener("keydown", function (e) {
      var links = $$(".sr-item", results);
      if (!links.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (l, i) { l.classList.toggle("is-active", i === active); });
        links[active].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && active > -1) {
        e.preventDefault();
        window.location.href = links[active].href;
      }
    });
  }

  var pageResults = $(".search-page-results");
  if (pageResults) {
    var q = new URLSearchParams(window.location.search).get("q") || "";
    var pageInput = $("#sp-q"), summary = $(".search-summary");
    if (pageInput) pageInput.value = q;
    if (q.trim()) {
      doc.title = "Hasil pencarian: " + q + " - Ruang Riset Ners";
      loadIndex().then(function (data) {
        var r = search(q, data);
        summary.textContent = r.items.length ? r.items.length + " artikel ditemukan untuk “" + q + "”" : "Tidak ada artikel yang cocok dengan “" + q + "”. Coba kata kunci lain.";
        pageResults.innerHTML = r.items.map(function (p) { return itemHtml(p, r.terms); }).join("");
      });
    } else if (summary) {
      summary.textContent = "Ketik kata kunci untuk mencari artikel.";
    }
  }

  /* ---------- Ukuran huruf artikel ---------- */
  var scale = parseFloat(store.get("rrn-fs")) || 1;
  $$(".fs-btn[data-fs]").forEach(function (b) {
    b.addEventListener("click", function () {
      scale = Math.min(1.4, Math.max(0.85, Math.round((scale + parseInt(b.getAttribute("data-fs"), 10) * 0.075) * 1000) / 1000));
      root.style.setProperty("--article-scale", scale);
      store.set("rrn-fs", scale);
      toast("Ukuran teks " + Math.round(scale * 100) + "%");
    });
  });

  /* ---------- Salin & bagikan ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res) {
      var t = doc.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      doc.body.appendChild(t); t.select();
      try { doc.execCommand("copy"); } catch (e) {}
      doc.body.removeChild(t); res();
    });
  }
  $$("[data-copy], [data-copy-target]").forEach(function (b) {
    b.addEventListener("click", function () {
      var target = b.getAttribute("data-copy-target");
      var text = target ? ($(target) || {}).innerText : b.getAttribute("data-copy");
      copyText(text || "").then(function () { toast("Berhasil disalin"); });
    });
  });
  var nativeShare = $(".share-native");
  if (nativeShare) {
    nativeShare.addEventListener("click", function () {
      var data = { title: doc.title, url: ($("link[rel=canonical]") || {}).href || location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else copyText(data.url).then(function () { toast("Tautan artikel disalin"); });
    });
  }

  /* ---------- Daftar isi aktif ---------- */
  var tocLinks = $$(".toc-side a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[decodeURIComponent(a.hash.slice(1))] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
          map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    $$(".post-body h2[id], .post-body h3[id]").forEach(function (h) { obs.observe(h); });
  }
  // Di HP: tutup daftar isi setelah memilih bagian
  $$(".toc-inline a").forEach(function (a) {
    a.addEventListener("click", function () { var d = a.closest("details"); if (d) d.open = false; });
  });

  /* ---------- Tautan luar dibuka di tab baru ---------- */
  $$(".prose a[href^='http']").forEach(function (a) {
    if (a.hostname && a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
})();
