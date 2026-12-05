// Konfigurasi Eleventy untuk website Ruang Riset Ners.
// Anda TIDAK perlu mengubah file ini untuk pemakaian sehari-hari.
// Pengaturan situs (judul, menu, AdSense, media sosial) ada di: src/_data/site.json

const TZ = "Asia/Jakarta";
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

function toDate(d) {
  if (!d) return null;
  const x = d instanceof Date ? d : new Date(d);
  return isNaN(x) ? null : x;
}

// Ambil tahun/bulan/tanggal menurut zona waktu Jakarta
function partsJakarta(d) {
  const x = toDate(d);
  if (!x) return null;
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
  const [y, m, dd] = f.format(x).split("-");
  return { y, m, d: dd };
}

function slugify(str) {
  return String(str || "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " dan ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "bagian";
}

function stripTags(html) {
  return String(html || "")
    .replace(/<(script|style|ins)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeAttr(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// URL "cantik": /2024/05/judul.html -> /2024/05/judul , /x/index.html -> /x/
function pretty(url) {
  if (!url) return "/";
  return String(url).replace(/index\.html$/, "").replace(/\.html$/, "");
}

export default function (eleventyConfig) {
  // ---------- File yang disalin apa adanya ----------
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  eleventyConfig.addWatchTarget("src/assets/");

  // ---------- Markdown: beri id otomatis pada judul (untuk Daftar Isi) ----------
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, linkify: true, typographer: false, breaks: false });
    md.core.ruler.push("heading_ids", (state) => {
      const used = new Set();
      const tokens = state.tokens;
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.type !== "heading_open" || !/^h[23]$/.test(t.tag)) continue;
        if (t.attrGet("id")) continue;
        const inline = tokens[i + 1];
        const text = inline && inline.children ? inline.children.map((c) => c.content).join("") : "";
        let id = slugify(text);
        let n = 2;
        while (used.has(id)) id = `${slugify(text)}-${n++}`;
        used.add(id);
        t.attrSet("id", id);
      }
    });
  });

  // Judul h2/h3 di artikel HTML (misalnya hasil impor dari Blogger) juga diberi id
  eleventyConfig.addFilter("headingIds", (html) => {
    const used = new Set();
    return String(html || "").replace(/<(h[23])((?:\s[^>]*)?)>([\s\S]*?)<\/\1>/gi, (m, tag, attrs, inner) => {
      const existing = (attrs || "").match(/\sid=["']([^"']+)["']/);
      if (existing) { used.add(existing[1]); return m; }
      const base = slugify(stripTags(inner));
      let id = base, n = 2;
      while (used.has(id)) id = `${base}-${n++}`;
      used.add(id);
      return `<${tag}${attrs || ""} id="${id}">${inner}</${tag}>`;
    });
  });

  // ---------- Filter ----------
  eleventyConfig.addFilter("pretty", pretty);
  eleventyConfig.addFilter("slug", slugify);
  eleventyConfig.addFilter("striptags", stripTags);
  eleventyConfig.addFilter("attr", escapeAttr);

  eleventyConfig.addFilter("abs", function (url, base) {
    if (!url) return base;
    if (/^https?:\/\//.test(url)) return url;
    return String(base || "").replace(/\/$/, "") + pretty(url);
  });

  eleventyConfig.addFilter("tanggal", (d) => {
    const p = partsJakarta(d);
    if (!p) return "";
    return `${parseInt(p.d, 10)} ${BULAN[parseInt(p.m, 10) - 1]} ${p.y}`;
  });
  eleventyConfig.addFilter("tanggalPendek", (d) => {
    const p = partsJakarta(d);
    if (!p) return "";
    return `${parseInt(p.d, 10)} ${BULAN[parseInt(p.m, 10) - 1].slice(0, 3)} ${p.y}`;
  });
  eleventyConfig.addFilter("isoDate", (d) => {
    const x = toDate(d);
    return x ? x.toISOString() : "";
  });
  eleventyConfig.addFilter("rfc822", (d) => {
    const x = toDate(d);
    return x ? x.toUTCString() : "";
  });
  eleventyConfig.addFilter("tahun", (d) => {
    const p = partsJakarta(d || new Date());
    return p ? p.y : "";
  });
  eleventyConfig.addFilter("apaDate", (d) => {
    const p = partsJakarta(d);
    if (!p) return "";
    return `${p.y}, ${parseInt(p.d, 10)} ${BULAN[parseInt(p.m, 10) - 1]}`;
  });

  eleventyConfig.addFilter("readingTime", (html) => {
    const words = stripTags(html).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  });

  eleventyConfig.addFilter("excerpt", (html, n = 160) => {
    const t = stripTags(html);
    if (t.length <= n) return t;
    return t.slice(0, n).replace(/\s+\S*$/, "") + "…";
  });

  // Gambar pertama di isi artikel (dipakai bila 'image' tidak diisi)
  eleventyConfig.addFilter("firstImage", (html) => {
    const m = String(html || "").match(/<img[^>]+src=["']([^"']+)["']/i);
    return m ? m[1] : "";
  });

  // Daftar isi dari judul h2/h3 yang sudah punya id
  eleventyConfig.addFilter("toc", (html) => {
    const items = [];
    const re = /<(h[23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi;
    let m;
    while ((m = re.exec(String(html || "")))) {
      items.push({ level: m[1] === "h2" ? 2 : 3, id: m[2], text: stripTags(m[3]) });
    }
    return items;
  });

  // Sisipkan blok (iklan / "Baca Juga") di tengah artikel berdasarkan urutan paragraf
  eleventyConfig.addFilter("sisipkan", (html, blocks) => {
    const src = String(html || "");
    const parts = src.split(/(<\/p>)/i);
    const paraEnds = [];
    for (let i = 0; i < parts.length; i++) if (/^<\/p>$/i.test(parts[i])) paraEnds.push(i);
    const total = paraEnds.length;
    if (total < 4 || !blocks) return src;
    const inserts = {};
    for (const b of blocks) {
      if (!b || !b.html || !String(b.html).trim()) continue;
      let idx = Math.floor((total * b.persen) / 100);
      idx = Math.min(Math.max(idx, 1), total - 1);
      while (inserts[idx] !== undefined && idx < total - 1) idx++;
      inserts[idx] = (inserts[idx] || "") + b.html;
    }
    let count = 0;
    let out = "";
    for (let i = 0; i < parts.length; i++) {
      out += parts[i];
      if (/^<\/p>$/i.test(parts[i])) {
        count++;
        if (inserts[count]) out += inserts[count];
      }
    }
    return out;
  });

  // Gambar di isi artikel lama Blogger: pakai versi lebih tajam, muat bertahap
  eleventyConfig.addFilter("bloggerImages", (html) =>
    String(html || "").replace(/<img\b[^>]*>/gi, (tag) => {
      const m = tag.match(/\ssrc=["']([^"']+)["']/i);
      if (!m || !/(googleusercontent\.com|bp\.blogspot\.com)/.test(m[1])) {
        return /\sloading=/.test(tag) ? tag : tag.replace(/^<img/i, '<img loading="lazy" decoding="async"');
      }
      let src = m[1]
        .replace(/\/(s\d+|w\d+(-h\d+)?)[^/]*\/([^/]+)$/, "/w1000/$3")
        .replace(/=[sw]\d+[^/]*$/, "=w1000");
      let t = tag.replace(m[0], ` src="${src}"`).replace(/\s(width|height)=["']?\d+["']?/gi, "");
      if (!/\sloading=/.test(t)) t = t.replace(/^<img/i, '<img loading="lazy" decoding="async"');
      return t;
    })
  );

  // Warna kategori yang konsisten
  // Perkecil gambar Blogger otomatis (lebih cepat dimuat di HP)
  eleventyConfig.addFilter("thumb", (url, w = 640) => {
    if (!url) return "";
    const u = String(url);
    if (!/(googleusercontent\.com|bp\.blogspot\.com)/.test(u)) return u;
    if (/\/(s\d+|w\d+(-h\d+)?)[^/]*\/[^/]+$/.test(u)) return u.replace(/\/(s\d+|w\d+(-h\d+)?)[^/]*\/([^/]+)$/, `/w${w}/$3`);
    if (/=[sw]\d+[^/]*$/.test(u)) return u.replace(/=[sw]\d+[^/]*$/, `=w${w}`);
    return u;
  });

  eleventyConfig.addFilter("hue", (s) => {
    let h = 0;
    for (const ch of String(s || "")) h = (h * 31 + ch.charCodeAt(0)) % 360;
    return h;
  });

  eleventyConfig.addFilter("initial", (s) => String(s || "R").trim().charAt(0).toUpperCase());

  // Artikel terkait: berdasarkan kesamaan kategori, lalu terbaru
  eleventyConfig.addFilter("related", (posts, current, n = 4) => {
    if (!posts || !current) return [];
    const tags = new Set((current.data.tags || []).filter((t) => t !== "post"));
    return posts
      .filter((p) => p.url !== current.url)
      .map((p) => ({ p, score: (p.data.tags || []).filter((t) => tags.has(t)).length }))
      .sort((a, b) => b.score - a.score || b.p.date - a.p.date)
      .slice(0, n)
      .map((x) => x.p);
  });

  eleventyConfig.addFilter("findByUrl", (posts, url) => (posts || []).find((p) => p.url === url));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("skip", (arr, n) => (arr || []).slice(n));
  eleventyConfig.addFilter("without", (arr, list) => {
        const urls = new Set((list || []).filter(Boolean).map((p) => p.url));
    return (arr || []).filter((p) => !urls.has(p.url));
  });
  eleventyConfig.addFilter("withTag", (arr, tag) => (arr || []).filter((p) => (p.data.tags || []).includes(tag)));
  eleventyConfig.addFilter("featured", (arr) => (arr || []).filter((p) => p.data.featured));
  eleventyConfig.addFilter("cleanTags", (tags) => (tags || []).filter((t) => t && t !== "post"));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));

  // ---------- Koleksi ----------
  const isLive = (p) => !p.data.draft && p.data.permalink !== false;

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/**/*.{md,html}").filter(isLive).sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addCollection("tagList", (api) => {
    const counts = new Map();
    api.getFilteredByGlob("src/posts/**/*.{md,html}").filter(isLive).forEach((p) => {
      (p.data.tags || []).forEach((t) => {
        if (!t || t === "post") return;
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id"))
      .map(([name, count]) => ({ name, count, slug: slugify(name) }));
  });

  // Artikel dikelompokkan per tahun (untuk halaman arsip)
  eleventyConfig.addCollection("postsByYear", (api) => {
    const posts = api.getFilteredByGlob("src/posts/**/*.{md,html}").filter(isLive).sort((a, b) => b.date - a.date);
    const groups = [];
    for (const p of posts) {
      const y = partsJakarta(p.date).y;
      let g = groups.find((x) => x.year === y);
      if (!g) { g = { year: y, posts: [] }; groups.push(g); }
      g.posts.push(p);
    }
    return groups;
  });

  // Halaman kategori (dengan halaman 1, 2, 3, ...)
  eleventyConfig.addCollection("tagPages", (api) => {
    const perPage = 12;
    const posts = api.getFilteredByGlob("src/posts/**/*.{md,html}").filter(isLive).sort((a, b) => b.date - a.date);
    const map = new Map();
    posts.forEach((p) =>
      (p.data.tags || []).forEach((t) => {
        if (!t || t === "post") return;
        if (!map.has(t)) map.set(t, []);
        map.get(t).push(p);
      })
    );
    const pages = [];
    for (const [tag, list] of map) {
      const total = Math.ceil(list.length / perPage);
      for (let i = 0; i < total; i++) {
        pages.push({
          tag,
          slug: slugify(tag),
          posts: list.slice(i * perPage, (i + 1) * perPage),
          pageNumber: i,
          totalPages: total,
          count: list.length,
        });
      }
    }
    return pages;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md", "html", "11ty.js"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: false,
  };
}
