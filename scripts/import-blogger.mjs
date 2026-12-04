// Impor artikel dari file backup Blogger (.xml / .atom) ke folder src/posts
//
// Cara pakai (di komputer yang sudah terpasang Node.js):
//   node scripts/import-blogger.mjs  path/ke/blog-backup.xml
//
// - Artikel disimpan sebagai file .html di src/posts (isi HTML asli Blogger tetap utuh)
// - Alamat (URL) sama persis dengan di Blogger, sehingga peringkat Google tetap terjaga
// - Halaman statis (misalnya /p/about.html) disimpan di src/p
// - Draf dan artikel terjadwal tidak ikut diimpor
// - Gambar tetap memakai server Google (blogger.googleusercontent.com)

import fs from "node:fs";
import path from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Pakai: node scripts/import-blogger.mjs <file-backup-blogger.xml>");
  process.exit(1);
}
const overwritePages = process.argv.includes("--timpa-halaman");
const xml = fs.readFileSync(file, "utf8");

const decode = (s) =>
  String(s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(parseInt(n, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&");

const tagText = (entry, name) => {
  const m = entry.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]).trim() : "";
};
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=(["'])([\\s\\S]*?)\\1`));
  return m ? decode(m[2]) : "";
};

const entries = xml.match(/<entry[\s>][\s\S]*?<\/entry>/g) || [];
const out = { posts: 0, pages: 0, skipped: 0, conflicts: [] };
const postsDir = path.join("src", "posts");
const pagesDir = path.join("src", "p");
fs.mkdirSync(postsDir, { recursive: true });
fs.mkdirSync(pagesDir, { recursive: true });

for (const e of entries) {
  // Jenis entri: format lama (category kind#post) atau format baru (blogger:type)
  const kindCat = (e.match(/<category[^>]+kind#(post|page|comment|settings|template)/) || [])[1];
  const typeNew = tagText(e, "blogger:type").toLowerCase();
  const kind = kindCat || typeNew;
  if (kind !== "post" && kind !== "page") continue;

  // Lewati draf / terjadwal / sampah
  const status = tagText(e, "blogger:status").toUpperCase();
  const isDraft = /<app:draft>\s*yes\s*<\/app:draft>/i.test(e) || (status && status !== "LIVE");
  if (isDraft) { out.skipped++; continue; }

  // Alamat asli
  let url = "";
  const alt = (e.match(/<link[^>]+rel=["']alternate["'][^>]*>/) || [])[0];
  if (alt) url = attr(alt, "href");
  if (!url) url = tagText(e, "blogger:filename");
  let p = url.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0];
  if (!p || !/\.html$/.test(p)) { out.skipped++; continue; }

  const title = tagText(e, "title") || "Tanpa judul";
  const published = tagText(e, "published");
  const updated = tagText(e, "updated");
  const content = tagText(e, "content");
  const author = tagText((e.match(/<author>[\s\S]*?<\/author>/) || [""])[0], "name");
  const labels = [...e.matchAll(/<category\s[^>]*>/g)]
    .map((m) => m[0])
    .filter((c) => {
      if (/kind#/.test(c)) return false;
      const scheme = attr(c, "scheme");
      return !scheme || scheme === "http://www.blogger.com/atom/ns#";
    })
    .map((c) => attr(c, "term"))
    .filter(Boolean);

  const fm = ["---", `title: ${JSON.stringify(title)}`];
  if (published) fm.push(`date: ${published}`);
  if (updated && updated.slice(0, 10) !== published.slice(0, 10)) fm.push(`updated: ${updated}`);

  if (kind === "post") {
    if (labels.length) fm.push("tags:", ...labels.map((l) => `  - ${JSON.stringify(l)}`));
    if (author && !/^(unknown|anonymous)$/i.test(author)) fm.push(`author: ${JSON.stringify(author)}`);
    fm.push(`permalink: ${JSON.stringify(p)}`);
    fm.push("---", "");
    const m = p.match(/^\/(\d{4})\/(\d{2})\/(.+)\.html$/);
    const name = m ? `${m[1]}-${m[2]}-${m[3]}.html` : path.basename(p);
    fs.writeFileSync(path.join(postsDir, name), fm.join("\n") + content + "\n");
    out.posts++;
  } else {
    const slug = path.basename(p, ".html");
    const target = path.join(pagesDir, `${slug}.html`);
    const existing = ["md", "njk", "html"].map((x) => path.join(pagesDir, `${slug}.${x}`)).filter((f) => fs.existsSync(f));
    if (existing.length && !overwritePages) { out.conflicts.push(p); continue; }
    existing.forEach((f) => fs.unlinkSync(f));
    fm.push("---", "");
    fs.writeFileSync(target, fm.join("\n") + content + "\n");
    out.pages++;
  }
}

console.log(`Selesai: ${out.posts} artikel, ${out.pages} halaman diimpor. ${out.skipped} draf/lainnya dilewati.`);
if (out.conflicts.length) {
  console.log("Halaman berikut sudah ada dan TIDAK ditimpa (tambahkan --timpa-halaman untuk menimpa):");
  out.conflicts.forEach((c) => console.log("  " + c));
}
