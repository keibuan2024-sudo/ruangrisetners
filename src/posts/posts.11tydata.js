// Pengaturan otomatis untuk semua artikel di folder src/posts
// - Alamat (URL) mengikuti pola Blogger: /TAHUN/BULAN/judul-artikel.html
// - Deskripsi, gambar utama, dan waktu baca dihitung otomatis bila tidak diisi

const TZ = "Asia/Jakarta";

function ym(date) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit" });
  const [y, m] = f.format(date).split("-");
  return { y, m };
}

function plain(raw) {
  return String(raw || "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`>|~]/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export default {
  layout: "layouts/post.njk",
  tags: [],
  permalink(data) {
    if (data.draft) return false;
    const slug = String(data.page.fileSlug).replace(/^\d{4}-\d{2}(-\d{2})?-/, "");
    const { y, m } = ym(data.page.date);
    return `/${y}/${m}/${slug}.html`;
  },
  eleventyComputed: {
    metaDescription(data) {
      if (data.description) return data.description;
      const t = plain(data.page.rawInput);
      return t.length > 160 ? t.slice(0, 157).replace(/\s+\S*$/, "") + "…" : t;
    },
    autoImage(data) {
      if (data.image) return data.image;
      const raw = String(data.page.rawInput || "");
      const html = raw.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (html) return html[1];
      const md = raw.match(/!\[[^\]]*\]\(([^)\s]+)/);
      return md ? md[1] : "";
    },
    readMinutes(data) {
      const words = plain(data.page.rawInput).split(/\s+/).filter(Boolean).length;
      return Math.max(1, Math.round(words / 200));
    },
  },
};
