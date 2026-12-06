// Ruang Riset Ners — menampilkan "x kali dibaca" di halaman artikel.
(function () {
  // Angka baru ditampilkan bila sudah mencapai jumlah ini.
  // Ubah, misalnya, menjadi 50 agar angka kecil tidak tampil dulu.
  var MIN_TAMPIL = 1;
  // Satu pembaca dihitung sekali per artikel dalam rentang waktu ini.
  var JEDA_JAM = 12;

  var el = document.querySelector("[data-views-path]");
  if (!el || !window.fetch) return;

  var path = (el.getAttribute("data-views-path") || "")
    .replace(/^\/+/, "")
    .replace(/\.html$/, "")
    .replace(/\/+$/, "");
  if (!path) return;

  var key = "rrn-dibaca:" + path;
  var sudahDihitung = false;
  try {
    var last = parseInt(localStorage.getItem(key) || "0", 10);
    sudahDihitung = Date.now() - last < JEDA_JAM * 3600 * 1000;
  } catch (e) {}

  fetch("/api/views/" + path, {
    method: sudahDihitung ? "GET" : "POST",
    headers: { accept: "application/json" },
    credentials: "same-origin",
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || typeof data.views !== "number") return;
      if (!sudahDihitung) {
        try { localStorage.setItem(key, String(Date.now())); } catch (e) {}
      }
      if (data.views < MIN_TAMPIL) return;
      var num = el.querySelector(".views-num");
      if (num) num.textContent = new Intl.NumberFormat("id-ID").format(data.views);
      el.style.display = "";
    })
    .catch(function () {});
})();
