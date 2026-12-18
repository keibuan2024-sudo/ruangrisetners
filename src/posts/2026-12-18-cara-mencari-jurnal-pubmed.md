---
title: "Cara Mencari Jurnal di PubMed: Panduan Langkah untuk Pemula"
description: "Panduan cara mencari jurnal di PubMed untuk pemula: memecah PICO, memakai MeSH dan operator Boolean, filter, menyimpan hasil, plus contoh search string."
date: 2026-12-18T12:00
tags:
  - Metodologi Penelitian
author: "Redaksi Ruang Riset Ners"
image: /images/cara-mencari-jurnal-pubmed.jpg
imageAlt: "Ilustrasi laptop yang menampilkan halaman pencarian PubMed dengan judul Cara Mencari Jurnal di PubMed, panduan langkah demi langkah untuk pemula"
imageCaption: "Ilustrasi dibuat dengan AI"
disclaimer: false
draft: false
---

**Ringkasan:** Banyak mahasiswa membuka PubMed, mengetik satu kata kunci, lalu kewalahan dengan puluhan ribu hasil. Ada juga yang sebaliknya, tidak menemukan apa pun. Masalahnya bukan pada PubMed, melainkan pada strategi pencarian. Artikel ini memandu Anda langkah demi langkah, mulai dari memecah pertanyaan PICO menjadi kata kunci, memakai MeSH dan operator Boolean, menerapkan filter, sampai menyimpan dan mencatat hasil pencarian, lengkap dengan satu contoh kasus keperawatan.

*Seri "Penelusuran Literatur" #1 · Ditinjau oleh: Ns. Hafizs Nasirun, S.Kep., M.Kep.*

Cara Anda mencari menentukan artikel apa yang Anda temukan, dan artikel itulah yang kelak menjadi dasar latar belakang hingga pembahasan penelitian Anda. Kabar baiknya, strategi pencarian bisa dipelajari dalam satu sore.

## Mengenal PubMed Sebentar

[PubMed](https://pubmed.ncbi.nlm.nih.gov/) adalah basis data gratis yang dikelola oleh National Library of Medicine (NLM) Amerika Serikat. Isinya **lebih dari 40 juta sitasi dan abstrak** literatur biomedis dan kesehatan, termasuk keperawatan.

Bagian terbesarnya adalah **MEDLINE**, yaitu artikel dari jurnal terseleksi yang diberi indeks istilah baku bernama **MeSH** (*Medical Subject Headings*). Bagian lainnya adalah PubMed Central (PMC) dan buku di NCBI Bookshelf.

Satu hal yang perlu dipahami sejak awal: **PubMed adalah katalog, bukan perpustakaan teks lengkap.** PubMed menampilkan judul, abstrak, dan tautan. Teks lengkapnya ada di situs penerbit atau di PMC.

## Contoh Kasus yang Kita Pakai

Seorang mahasiswa keperawatan ingin menjawab pertanyaan:

> "Pada pasien pascastroke, apakah latihan *range of motion* (ROM) meningkatkan kekuatan otot dibandingkan perawatan standar?"

Bila dipecah dengan format [PICO](/2026/12/pico):

| Unsur | Isi |
|---|---|
| **P** (populasi) | Pasien pascastroke |
| **I** (intervensi) | Latihan *range of motion* |
| **C** (pembanding) | Perawatan standar |
| **O** (luaran) | Kekuatan otot |

## Langkah 1: Pecah Pertanyaan Menjadi Konsep

Ambil **2–3 konsep inti** saja, biasanya P, I, dan kadang O. Unsur C jarang dimasukkan karena sering ditulis dengan istilah yang tidak seragam. Pendekatan berbasis konsep ini juga dianjurkan dalam buku metodologi keperawatan (Polit dan Beck, 2021).

Untuk kasus kita, konsepnya adalah **stroke**, **range of motion**, dan **muscle strength**.

Kesalahan pemula yang paling sering adalah mengetik seluruh kalimat pertanyaan ke kolom pencarian. Hasilnya hampir selalu terlalu sedikit atau tidak relevan.

## Langkah 2: Kumpulkan Sinonim dan Istilah MeSH

Satu konsep bisa ditulis dengan banyak cara, dan penulis artikel tidak selalu memakai istilah yang sama dengan Anda. Karena itu, siapkan dua jenis istilah untuk setiap konsep:

1. **Istilah MeSH**, yaitu kosakata baku yang dipakai pengindeks NLM. Anda bisa mencarinya di menu **MeSH Database**. Contoh: *Stroke*, *Range of Motion, Articular*, dan *Muscle Strength*.
2. **Kata bebas** (*text words*), yaitu sinonim yang mungkin muncul di judul atau abstrak. Contoh: *cerebrovascular accident*, *ROM exercise*, *passive exercise*, dan *hemiparesis*.

| Konsep | MeSH | Kata bebas |
|---|---|---|
| Stroke | Stroke[mh] | stroke, cerebrovascular accident, post-stroke, hemiparesis |
| Latihan ROM | Range of Motion, Articular[mh] | range of motion, ROM exercise, passive exercise |
| Kekuatan otot | Muscle Strength[mh] | muscle strength, motor function |

Mengapa perlu keduanya? MeSH membuat pencarian lebih tepat. Namun, artikel yang baru terbit sering **belum diberi indeks MeSH**. Kata bebas membantu menangkap artikel terbaru tersebut. Panduan Cochrane juga menganjurkan kombinasi kosakata baku dan kata bebas agar pencarian lebih lengkap (Lefebvre dan kolega, 2023).

## Langkah 3: Gabungkan dengan Operator Boolean

Operator Boolean ditulis dengan **huruf kapital**:

- **OR** untuk sinonim dalam satu konsep. Hasil menjadi **lebih luas**.
- **AND** untuk menggabungkan konsep yang berbeda. Hasil menjadi **lebih sempit** dan fokus.
- **NOT** untuk mengecualikan istilah. Gunakan dengan hati-hati, karena bisa membuang artikel relevan tanpa sengaja.

Aturan praktisnya: **kelompokkan sinonim dalam tanda kurung dengan OR, lalu gabungkan antarkonsep dengan AND.** Bayangkan setiap konsep sebagai sebuah lingkaran. OR memperbesar lingkaran, sedangkan AND hanya mengambil bagian yang beririsan.

## Langkah 4: Pakai Tanda Kutip, Tanda Bintang, dan Field Tag

Beberapa trik penting menurut panduan resmi PubMed:

- **Tanda kutip** untuk frasa, misalnya `"range of motion"`, agar dicari sebagai satu kesatuan.
- **Tanda bintang (\*)** untuk pemotongan kata. Misalnya, `exercis*` akan menemukan *exercise*, *exercises*, dan *exercising*. PubMed mensyaratkan **minimal 4 huruf** sebelum tanda bintang.
- **Field tag** untuk membatasi lokasi pencarian, misalnya `[tiab]` untuk judul dan abstrak, `[mh]` untuk MeSH, `[au]` untuk penulis, dan `[pt]` untuk jenis publikasi.

Perlu diketahui, bila Anda mengetik kata biasa, PubMed menjalankan **Automatic Term Mapping**, yaitu mencocokkan kata Anda dengan MeSH secara otomatis. Fitur ini membantu pemula, tetapi tanda kutip dan field tag akan mematikannya. Untuk melihat bagaimana PubMed menerjemahkan pencarian Anda, buka bagian **Details** di **Advanced Search**.

## Langkah 5: Susun Search String Lengkap

Gabungan langkah 2 sampai 4 untuk contoh kasus kita menjadi seperti ini:

```
("Stroke"[mh] OR stroke[tiab] OR "cerebrovascular accident"[tiab] OR hemiparesis[tiab])
AND ("Range of Motion, Articular"[mh] OR "range of motion"[tiab] OR "ROM exercis*"[tiab] OR "passive exercis*"[tiab])
AND ("Muscle Strength"[mh] OR "muscle strength"[tiab] OR "motor function"[tiab])
```

Setiap baris berisi satu konsep, dan antarbaris dihubungkan dengan AND.

Anda juga bisa mencari setiap konsep secara terpisah, lalu menggabungkannya di Advanced Search melalui riwayat pencarian, misalnya `#1 AND #2 AND #3`. Perlu dicatat, riwayat pencarian PubMed hanya menyimpan **100 pencarian terakhir** dan akan hilang setelah **8 jam tidak aktif**.

## Langkah 6: Terapkan Filter Secara Bijak

Di sisi kiri halaman hasil terdapat filter, antara lain:

- **Publication date**, misalnya 5 tahun terakhir, sesuai syarat banyak institusi.
- **Article type**, misalnya *Randomized Controlled Trial*, *Systematic Review*, atau *Meta-Analysis*.
- **Text availability**, termasuk *Free full text*.
- **Language** dan **Age**.

Hati-hati dengan filter *Free full text*. Filter ini memudahkan, tetapi bisa membuang penelitian penting yang teks lengkapnya sebenarnya tersedia melalui perpustakaan kampus. Gunakan untuk latihan, bukan sebagai saringan utama untuk skripsi atau tinjauan sistematis.

## Langkah 7: Saring Hasil dan Kembangkan Pencarian

1. **Baca judul, lalu abstrak**, untuk menilai kesesuaiannya dengan PICO Anda.
2. **Manfaatkan fitur *Similar articles* dan *Cited by*** pada artikel yang sangat relevan untuk menemukan artikel serupa.
3. **Lihat istilah MeSH** pada artikel yang relevan. Bila ada istilah yang belum Anda pakai, tambahkan ke search string.
4. **Sesuaikan jumlah hasil.** Bila terlalu banyak, tambahkan konsep atau pakai `[tiab]`. Bila terlalu sedikit, tambah sinonim atau kurangi konsep.

Setelah mendapatkan artikel, gunakan panduan [7 Langkah Membaca Jurnal Penelitian](/2026/11/cara-membaca-jurnal-penelitian) untuk membacanya secara sistematis. Artikel yang Anda temukan juga akan membantu menyusun [kerangka teori dan kerangka konsep](/2026/12/kerangka-konsep) serta menentukan [variabel independen, dependen, dan perancu](/2026/12/jenis-variabel-penelitian).

## Langkah 8: Simpan dan Catat Hasilnya

- **Clipboard** untuk menyimpan sementara hingga **500 artikel**. Isinya hilang setelah 8 jam tidak aktif.
- **Send to → Citation manager** untuk mengekspor file `.nbib` ke Zotero atau Mendeley.
- **My NCBI** untuk menyimpan pencarian dan koleksi secara permanen, serta mengatur notifikasi bila ada artikel baru.

Catat juga **nama basis data, tanggal pencarian, search string lengkap, filter yang dipakai, dan jumlah hasil**. Pedoman PRISMA-S, yang disusun melalui proses Delphi dan memuat 16 butir, menegaskan bahwa pencarian literatur harus dilaporkan lengkap agar dapat diulang orang lain (Rethlefsen dan kolega, 2021). Kebiasaan ini sangat membantu saat Anda menulis bab metode atau ditanya penguji.

## Hati-hati Mengandalkan Chatbot AI untuk Mencari Referensi

Chatbot AI dapat membantu memikirkan sinonim, tetapi jangan memakainya sebagai mesin pencari referensi.

Suppadungsuk dan kolega (2023) menguji **610 referensi** yang diberikan ChatGPT untuk topik nefrologi. Hasilnya, hanya **62%** yang benar-benar ada, **31%** merupakan referensi palsu, dan hanya **20%** yang sepenuhnya autentik. Audit Tiller dan kolega (2026) terhadap lima chatbot populer juga menemukan bahwa **tidak satu pun** mampu menghasilkan daftar referensi yang sepenuhnya akurat.

Karena itu, selalu cek setiap referensi langsung di PubMed menggunakan judul, PMID, atau DOI.

## Kesalahan yang Sering Terjadi

| Kesalahan | Perbaikan |
|---|---|
| Mengetik seluruh kalimat pertanyaan | Pecah menjadi 2–3 konsep inti |
| Hanya memakai satu kata kunci | Tambahkan sinonim dengan OR |
| Menulis "and" atau "or" dengan huruf kecil | Gunakan AND dan OR dengan huruf kapital |
| Hanya memakai MeSH | Kombinasikan dengan kata bebas [tiab] |
| Langsung memakai filter *Free full text* | Cek akses melalui perpustakaan kampus |
| Tidak mencatat strategi pencarian | Simpan string, tanggal, filter, dan jumlah hasil |

## Latih Keterampilan Ini Sejak Dini

Tinjauan cakupan oleh Palonen dan kolega (2025) menemukan bahwa mahasiswa keperawatan cenderung menilai keterampilan literasi informasinya cukup tinggi, tetapi kemampuan yang benar-benar diterapkan berada pada tingkat sedang. Artinya, kemampuan menelusur literatur perlu dilatih, bukan hanya dipahami.

Mulailah dengan satu pertanyaan PICO, susun search string, lalu bandingkan hasilnya dengan teman atau pustakawan kampus.

## Intinya

- PubMed memuat lebih dari 40 juta sitasi dan bisa diakses gratis.
- Mulailah dari pertanyaan PICO dan pecah menjadi 2–3 konsep inti.
- Gabungkan MeSH dan kata bebas. Gunakan OR untuk sinonim dan AND antarkonsep.
- Pakai tanda kutip, tanda bintang, field tag, dan filter secara bijak.
- Catat strategi pencarian dan periksa setiap referensi, terutama yang berasal dari chatbot AI.

## Pertanyaan yang Sering Diajukan

### Apakah PubMed bisa dipakai untuk penelitian keperawatan?

Bisa. PubMed mencakup banyak jurnal keperawatan. Namun, untuk tinjauan yang lengkap, PubMed sebaiknya dilengkapi basis data lain seperti CINAHL atau Garuda.

### Apa bedanya PubMed dan Google Scholar?

PubMed berisi literatur biomedis terkurasi dengan indeks MeSH, sedangkan Google Scholar mencakup sumber yang lebih luas tetapi kurang terkontrol. Pembahasan lengkap Google Scholar akan hadir di artikel berikutnya.

### Bagaimana jika artikel yang saya butuhkan tidak gratis?

Cek versi gratisnya di PMC, akses melalui perpustakaan kampus, atau kirim email sopan kepada penulis korespondensi untuk meminta salinan.

### Berapa jumlah hasil pencarian yang ideal?

Tidak ada angka baku. Untuk skripsi, ratusan hasil yang relevan biasanya masih bisa disaring. Yang terpenting adalah strateginya jelas dan dapat diulang.

*Artikel Metodologi berikutnya: "Menggunakan Google Scholar Secara Efektif: Operator Pencarian" (Senin, 21 Desember 2026, pukul 12.00 WIB).*

## Rujukan

1. National Library of Medicine. About PubMed. https://pubmed.ncbi.nlm.nih.gov/about/
2. National Library of Medicine. PubMed User Guide. https://pubmed.ncbi.nlm.nih.gov/help/
3. Rethlefsen ML, Kirtley S, Waffenschmidt S, Ayala AP, Moher D, Page MJ, Koffel JB; PRISMA-S Group. PRISMA-S: an extension to the PRISMA Statement for Reporting Literature Searches in Systematic Reviews. *Syst Rev*. 2021;10(1):39. https://doi.org/10.1186/s13643-020-01542-z
4. Suppadungsuk S, Thongprayoon C, Krisanapan P, et al. Examining the validity of ChatGPT in identifying relevant nephrology literature: findings and implications. *J Clin Med*. 2023;12(17):5550. https://doi.org/10.3390/jcm12175550
5. Tiller NB, Marcon AR, Zenone M, et al. Generative artificial intelligence-driven chatbots and medical misinformation: an accuracy, referencing and readability audit. *BMJ Open*. 2026;16(4):e112695. https://doi.org/10.1136/bmjopen-2025-112695
6. Palonen M, Elomaa-Krapu M, Keiski P. Higher education nursing students' literacy skills: an scoping review. *Int J Nurs Educ Scholarsh*. 2025;22(1). https://doi.org/10.1515/ijnes-2024-0096
7. Lefebvre C, Glanville J, Briscoe S, et al. Chapter 4: Searching for and selecting studies. In: Higgins JPT, Thomas J, Chandler J, et al., editors. *Cochrane Handbook for Systematic Reviews of Interventions* version 6.4. Cochrane; 2023. https://training.cochrane.org/handbook
8. Polit DF, Beck CT. *Nursing Research: Generating and Assessing Evidence for Nursing Practice*. 11th ed. Philadelphia: Wolters Kluwer; 2021.
