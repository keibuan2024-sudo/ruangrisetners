// Halaman statis (Tentang, Kontak, dll). Alamat mengikuti Blogger: /p/nama-halaman.html
export default {
  layout: "layouts/page.njk",
  tags: ["halaman"],
  permalink(data) {
    return `/p/${data.page.fileSlug}.html`;
  },
};
