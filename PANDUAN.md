# Panduan Website Ruang Riset Ners

Website ini dibuat untuk **GitHub + Cloudflare Pages**. Tampilannya sudah menyesuaikan HP, tablet, laptop, dan desktop, serta mendukung mode terang dan gelap.

---

## A. Upload ke GitHub (sekali saja)

1. **Ekstrak** file ZIP di komputer Anda: klik kanan → *Extract All* / *Ekstrak Semua*.
2. Buka repository **ruangrisetners** di GitHub.
3. Klik **Add file** → **Upload files**.
4. Buka folder hasil ekstrak, **pilih SEMUA isinya** (Ctrl + A), lalu **seret** ke halaman GitHub.
   - Yang diseret adalah *isi* folder (`src`, `scripts`, `package.json`, dan lainnya), **bukan** file ZIP-nya.
   - File yang namanya diawali titik (`.pages.yml`, `.gitignore`, `.nvmrc`) kadang tersembunyi di Windows. Kalau tidak ikut terupload, website tetap jalan. `.pages.yml` hanya dibutuhkan untuk editor Pages CMS.
5. Tunggu semua file selesai terupload, lalu klik tombol hijau **Commit changes**.

## B. Sambungkan ke Cloudflare Pages (sekali saja)

1. Buka dash.cloudflare.com → **Workers & Pages** → **Create application** → pilih **Pages** → **Connect to Git**.
2. Izinkan akses GitHub, lalu pilih repository **ruangrisetners**.
3. Isi pengaturan build:

| Kolom | Isi |
|---|---|
| Framework preset | **Eleventy** (atau *None*) |
| Build command | `npm run build` |
| Build output directory | `_site` |

4. Klik **Save and Deploy**. Tunggu 1–2 menit, lalu buka alamat `….pages.dev` untuk mengecek hasilnya.

Setelah itu, **setiap perubahan di GitHub otomatis tayang** dalam 1–2 menit.

## C. Hubungkan domain www.ruangrisetners.com

Lakukan setelah situs di `….pages.dev` sudah terlihat benar (lihat Tahap 5–6 di percakapan):
1. Tambahkan domain ke Cloudflare, lalu ganti nameserver di tempat Anda membeli domain.
2. Di project Pages → **Custom domains** → tambahkan `www.ruangrisetners.com` dan `ruangrisetners.com`.

> **Penting:** jangan hapus blog Blogger Anda. Gambar-gambar artikel lama masih disimpan di server Blogger.

---

## D. Mengatur situs: file `src/_data/site.json`

Buka file ini di GitHub → klik ikon pensil ✏️ → ubah → **Commit changes**.

| Bagian | Fungsi |
|---|---|
| `title`, `tagline`, `description` | Nama, slogan, dan deskripsi situs |
| `author.email` | Email redaksi (muncul di halaman Kontak) |
| `menu` | Menu atas |
| `categoriesHighlight` | Kategori yang ditampilkan per bagian di beranda |
| `social` | Tautan media sosial (kosongkan jika tidak dipakai) |
| `adsense.client` | **ID penerbit AdSense**, contoh `ca-pub-1234567890123456` |
| `adsense.slots` | ID unit iklan (opsional) |
| `googleAnalyticsId` | ID Google Analytics, contoh `G-XXXXXXX` (opsional) |

Hal yang perlu diperhatikan saat mengedit:
- Jangan menghapus tanda kutip `" "`, koma `,`, atau kurung `{ }`.
- Contoh isi yang benar: `"client": "ca-pub-1234567890123456",`

### Tentang AdSense
- Cukup isi `adsense.client`, maka **Iklan Otomatis (Auto ads)** dan file `ads.txt` aktif sendiri. Aktifkan juga *Auto ads* di dasbor AdSense.
- Kalau ingin posisi iklan seperti di tema lama (atas, tengah 1, tengah 2, bawah, in-feed, multiplex, samping), buat unit iklan di AdSense → **Iklan** → **Menurut unit iklan**, lalu salin angka `data-ad-slot` ke `adsense.slots`.
- Iklan yang belum terisi akan tersembunyi otomatis, jadi tidak meninggalkan ruang kosong.

---

## E. Menulis artikel baru

### Cara 1 — Pages CMS (paling mudah, mirip Blogger)
1. Buka **app.pagescms.org** → login dengan akun GitHub → pilih repository **ruangrisetners**.
2. Menu **Artikel** → **Add an entry**.
3. Isi judul, ringkasan, kategori, gambar, dan isi artikel → klik **Save**.
4. Artikel tayang otomatis dalam 1–2 menit.

### Cara 2 — Langsung di GitHub
Buat file baru di folder `src/posts` dengan nama seperti `2026-12-10-judul-artikel.md`, lalu isi seperti ini:

```
---
title: "Judul Artikel"
description: "Ringkasan 1–2 kalimat untuk Google."
date: 2026-12-10T08:00:00+07:00
tags:
  - Berita Kesehatan
image: /images/nama-gambar.jpg
imageAlt: Keterangan gambar
---

Paragraf pembuka artikel...

## Subjudul pertama
Isi...

## Referensi
- Sumber 1
```

Keterangan:
- Alamat artikel dibuat otomatis: `/2026/12/judul-artikel`.
- **Daftar isi** dibuat otomatis dari subjudul `##`.
- Kategori pertama di `tags` menjadi kategori utama.
- Tambahkan `featured: true` agar artikel menjadi headline di beranda.
- Tambahkan `draft: true` agar artikel belum ditampilkan.
- Gambar bisa diupload ke folder `src/images`.

---

## F. Artikel contoh

Di folder `src/posts` ada **5 artikel contoh** (nama file berawalan `2026-11-…` dan `2026-12-…`, bertanda `contoh: true`). Artikel ini dibuat untuk memperlihatkan tampilan. Silakan **dibaca dan diperiksa ulang** sebelum dipertahankan, atau **hapus** setelah artikel asli dari Blogger diimpor.

## G. Memindahkan artikel lama dari Blogger

1. Blogger → **Setelan** → **Kelola blog** → **Cadangkan konten** → **Download**.
2. Kirim file `.xml` tersebut ke asisten Anda untuk dikonversi.
   Bagi yang terbiasa memakai Node.js, bisa juga menjalankan sendiri: `node scripts/import-blogger.mjs file-backup.xml`
3. Alamat artikel lama (`/2024/05/judul.html`) tetap sama. Cloudflare otomatis mengarahkannya ke versi tanpa `.html`, sehingga peringkat Google tetap terjaga. Alamat label lama (`/search/label/…`) dan feed (`/feeds/posts/default`) juga sudah diarahkan otomatis.

---

## Fitur yang sudah tersedia
- Tampilan responsif (HP, tablet, laptop, desktop), mode gelap/terang, dan bar progres baca
- Pencarian instan (tekan `/` di laptop), menu samping di HP, serta bar kategori yang bisa digeser
- Daftar isi otomatis (melekat di samping pada desktop), waktu baca, dan pengatur ukuran huruf
- "Baca Juga" di tengah artikel, artikel terkait, serta tombol bagikan WhatsApp/Telegram/Facebook/X/LinkedIn
- Kotak **"Cara mengutip artikel ini"** (format APA 7) yang berguna bagi mahasiswa
- Catatan kesehatan (disclaimer) otomatis di setiap artikel. Bisa dimatikan per artikel dengan `disclaimer: false`
- SEO: meta tag, Open Graph, data terstruktur (BlogPosting, Breadcrumb), sitemap.xml, robots.txt, dan RSS
- Halaman Tentang, Kontak, Kebijakan Privasi (sudah memuat ketentuan AdSense), Disclaimer, Arsip, dan 404
