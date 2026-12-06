// Ruang Riset Ners — penghitung jumlah pembaca artikel
// Worker ini HANYA menangani alamat /api/views/... .
// Semua halaman lain tetap disajikan langsung sebagai file statis.

const PATH_RE = /^\d{4}\/\d{2}\/[a-z0-9-]{1,150}$/; // contoh: 2026/12/dbd-musim-hujan
const BOT_RE = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|headless|lighthouse/i;

const CREATE_TABLE =
  "CREATE TABLE IF NOT EXISTS views (path TEXT PRIMARY KEY, count INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

async function readCount(db, path) {
  const row = await db.prepare("SELECT count FROM views WHERE path = ?").bind(path).first();
  return row ? row.count : 0;
}

async function addOne(db, path) {
  const row = await db
    .prepare(
      "INSERT INTO views (path, count) VALUES (?, 1) " +
        "ON CONFLICT(path) DO UPDATE SET count = count + 1 RETURNING count"
    )
    .bind(path)
    .first();
  return row ? row.count : 1;
}

// Jalankan perintah; bila tabel belum ada, buat dulu lalu ulangi sekali.
async function withTable(db, fn) {
  try {
    return await fn();
  } catch (err) {
    if (String(err && err.message).includes("no such table")) {
      await db.prepare(CREATE_TABLE).run();
      return await fn();
    }
    throw err;
  }
}

// Pastikan alamat itu benar-benar artikel yang ada di situs (mencegah data sampah).
async function articleExists(env, origin, path) {
  const res = await env.ASSETS.fetch(new Request(origin + "/" + path, { method: "GET" }));
  return res.ok;
}

async function handleViews(request, env, url) {
  const path = decodeURIComponent(url.pathname.slice("/api/views/".length)).replace(/\/+$/, "");
  if (!PATH_RE.test(path)) return json({ error: "alamat tidak valid" }, 400);
  if (!env.DB) return json({ views: null });

  try {
    if (request.method === "POST") {
      // Hanya terima dari situs sendiri dan bukan dari robot.
      const origin = request.headers.get("origin");
      const ua = request.headers.get("user-agent") || "";
      const sameSite = !origin || new URL(origin).host === url.host;
      if (sameSite && !BOT_RE.test(ua) && (await articleExists(env, url.origin, path))) {
        const views = await withTable(env.DB, () => addOne(env.DB, path));
        return json({ views });
      }
    }
    if (request.method === "GET" || request.method === "POST") {
      const views = await withTable(env.DB, () => readCount(env.DB, path));
      return json({ views });
    }
    return json({ error: "metode tidak didukung" }, 405);
  } catch (err) {
    // Bila kuota harian habis atau terjadi gangguan, artikel tetap tampil normal.
    return json({ views: null });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/views/")) {
      return handleViews(request, env, url);
    }
    return env.ASSETS.fetch(request);
  },
};
