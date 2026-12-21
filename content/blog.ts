type BlogImage = { src: string; alt: string; width: number; height: number; caption: string };

type ArticleFields = {
  title: string;
  slug: string;
  summary: string;
  category: string;
};

export type DraftArticle = ArticleFields & { status: "draft"; date: null; image: null };
export type PublishedArticle = ArticleFields & {
  status: "published";
  keyword: string;
  breadcrumbLabel?: string;
  date: string;
  updatedAt?: string;
  image: BlogImage;
  ogImage: string;
  ogAlt: string;
  sections: readonly {
    id: string;
    title: string;
    paragraphs: readonly string[];
    image?: BlogImage;
    links?: readonly { href: `/${string}`; label: string }[];
  }[];
  faq: { question: string; answer: string }[];
  sources: readonly { href: string; label: string }[];
  relatedSlugs?: readonly string[];
  relatedArea?: { href: `/area/${string}`; label: string };
};

export type BlogArticle = DraftArticle | PublishedArticle;

// Materi yang belum siap dibaca publik tidak disimpan di rute draf ini.
export const ARTICLES: readonly BlogArticle[] = [
  {
    slug: "perbedaan-cctv-2mp-dan-5mp",
    title: "CCTV 2MP atau 5MP: Mana yang Cukup untuk Rumah?",
    summary: "CCTV 2MP atau 5MP untuk rumah? Pilih 2MP untuk memantau aktivitas di titik dekat. Pertimbangkan 5MP jika butuh detail tambahan saat memperbesar rekaman.",
    category: "Memilih kamera",
    status: "published",
    keyword: "cctv 2mp atau 5mp",
    breadcrumbLabel: "Perbedaan CCTV 2MP dan 5MP",
    date: "2026-12-22",
    image: {
      src: "/images/kamera-dome-di-sudut-ruangan.webp",
      alt: "Kamera dome putih terpasang di pertemuan dinding dan plafon ruangan",
      width: 960,
      height: 540,
      caption: "Contoh posisi kamera di sudut ruangan. Foto ini bukan sampel hasil rekaman 2MP atau 5MP.",
    },
    ogImage: "/og/home.png",
    ogAlt: "PasangCCTV, jasa pasang CCTV Jabodetabek",
    sections: [
      {
        id: "perbedaan-detail",
        title: "Apa yang berubah saat beralih dari 2MP ke 5MP?",
        paragraphs: [
          "Pada sudut pandang dan kondisi yang sama, kamera 5MP punya lebih banyak piksel untuk menggambarkan bagian yang sama dibanding kamera 2MP. Selisihnya biasanya lebih terasa saat Anda memperbesar bagian kecil dari rekaman daripada saat hanya melihat seluruh ruangan di layar HP. Kalau tujuan Anda sekadar melihat ada orang yang lewat atau tidak, detail tambahan itu belum tentu diperlukan.",
          "Resolusi tidak menentukan seberapa lebar area yang terlihat. Arah kamera dan lensanya ikut menentukan isi gambar. Kamera yang menghadap seluruh halaman, misalnya, mengalokasikan sebagian kecil gambar untuk gerbang. Kamera yang diarahkan lebih khusus ke gerbang memberi bagian gambar yang lebih besar untuk titik itu. Membandingkan dua kamera tanpa menyamakan area yang terlihat bisa membuat perbedaan posisi terlihat seperti perbedaan resolusi.",
          "Bedakan juga gambar di layar saat melihat langsung dengan rekaman yang tersimpan. Kalau membandingkan kualitas, buka rekaman dari masing-masing kamera dan lihat titik yang sama. Jangan menilai satu kamera dari tampilan langsung dan yang lain dari potongan rekaman yang sudah diperbesar.",
        ],
      },
      {
        id: "pilih-per-titik",
        title: "Kapan 2MP cukup, dan kapan 5MP berguna?",
        paragraphs: [
          "Untuk pemantauan rumah sehari-hari, kami biasanya mulai dari 2MP. Contohnya pintu yang dekat dengan posisi kamera, lorong dalam rumah, atau ruangan yang ingin dilihat aktivitas umumnya. Pertanyaannya sederhana: ketika membuka rekaman, Anda ingin tahu apa yang terjadi atau melihat detail kecil dari kejadian itu? Untuk kebutuhan pertama, resolusi yang lebih tinggi bukan langkah awal yang wajib.",
          "Pertimbangkan 5MP ketika Anda perlu melihat bagian tertentu dari gambar dengan lebih mendetail, misalnya area di sekitar gerbang yang tampak kecil dari posisi pemasangan. Sebelum memilih, lihat apakah kamera bisa diarahkan lebih dekat ke area yang penting tanpa mengorbankan pantauan yang Anda butuhkan. Jika framing sudah sesuai tetapi detail pada rekaman masih kurang, penambahan resolusi lebih masuk akal untuk dibandingkan.",
          "Pintu yang dekat dan halaman yang lebar punya tugas berbeda. Tulis kebutuhan masing-masing sebelum membaca spesifikasi paket. Setelah itu, bandingkan seri dalam jumlah kamera yang sama agar selisih pilihan resolusi tidak tercampur dengan selisih karena jumlah perangkat dan pemasangan.",
        ],
        links: [
          { href: "/paket-cctv/hilook-2mp/", label: "Paket CCTV HiLook 2MP" },
          { href: "/paket-cctv/hilook-5mp/", label: "Paket CCTV HiLook 5MP" },
        ],
      },
      {
        id: "cek-posisi-dan-cahaya",
        title: "Uji posisi dan pencahayaan sebelum membeli",
        paragraphs: [
          "Mulai dari gambar yang Anda butuhkan di tempat kamera akan dipasang. Cek apakah pintu, kolom, atau benda di depan kamera menutup area penting. Jika sudut yang dipilih hanya memperlihatkan bagian atas kepala atau gerbang tidak masuk ke gambar, menambah resolusi tidak mengembalikan bagian yang tidak terlihat. Ubah arah atau posisi lebih dulu.",
          "Coba lihat lokasi pada jam yang paling penting bagi Anda. Pintu bisa terang saat siang, lalu gelap setelah lampu teras dimatikan. Cahaya dari luar juga bisa membuat bagian dalam terlihat lebih gelap ketika kamera menghadap pintu. Jika hasil malam hari menjadi alasan utama membeli kamera baru, minta contoh rekaman yang diambil pada pencahayaan serupa, bukan hanya contoh di siang hari.",
          "Saat mencoba dua pilihan, gunakan area pantau yang sama dan minta orang berjalan melewati titik itu. Lihat rekaman ketika orang tersebut bergerak, bukan hanya gambar diam. Baru setelah itu perbesar bagian yang perlu dilihat. Dengan cara ini Anda menilai apakah detail tambahan membantu kebutuhan sehari-hari, bukan sekadar apakah gambar terlihat lebih tajam saat objek diam.",
        ],
        image: {
          src: "/images/ilustrasi-sudut-pantau-kamera-dome.webp",
          alt: "Ilustrasi kamera dome di plafon menghadap area meja dalam ruangan",
          width: 960,
          height: 524,
          caption: "Ilustrasi posisi kamera di atas area yang dipantau, bukan perbandingan hasil rekaman.",
        },
      },
      {
        id: "penyimpanan-dan-perekam",
        title: "Periksa penyimpanan dan perekam yang sudah ada",
        paragraphs: [
          "Rekaman beresolusi lebih tinggi umumnya membutuhkan ruang penyimpanan lebih besar apabila pengaturan lain sebanding. Kecepatan data video, kompresi, dan pengaturan perekaman ikut memengaruhi ukuran file. Karena itu, angka megapiksel saja tidak cukup untuk mengetahui berapa lama rekaman akan tersimpan. Bandingkan pengaturan yang akan Anda pakai, bukan hanya kapasitas hard disk pada penawaran.",
          "Jika Anda sudah memiliki perekam, catat modelnya sebelum membeli kamera. Perekam perlu mendukung tipe sinyal dan resolusi kamera pada pengaturan yang Anda inginkan. Periksa spesifikasinya atau tanyakan kecocokan perangkat yang sudah ada. Jangan berasumsi kamera baru pasti bisa direkam pada resolusi penuhnya hanya karena bisa disambungkan.",
          "Jika membandingkan penawaran terpasang, tanyakan perangkat mana yang dipakai untuk merekam dan menyimpan video. Saat sistem sudah siap, coba buka rekaman yang tersimpan di HP. Yang perlu Anda ketahui bukan sekadar gambar bisa dilihat langsung, tetapi juga apakah Anda dapat menemukan dan melihat kembali bagian yang dibutuhkan.",
        ],
      },
      {
        id: "kapan-tidak-perlu-ganti",
        title: "Kapan tidak perlu mengganti kamera atau membeli paket?",
        paragraphs: [
          "Kalau kamera yang ada sudah memperlihatkan aktivitas yang ingin Anda pantau, tidak perlu menggantinya hanya karena ada pilihan megapiksel lebih tinggi. Jika ada satu titik yang kurang jelas, cek dulu apakah masalahnya gelap, arah kamera meleset, atau bagian yang penting terlalu kecil di gambar. Pembelian kamera baru tidak selalu menyelesaikan tiga masalah itu dengan cara yang sama.",
          "Jika Anda hanya perlu satu kamera di dalam ruangan, tidak perlu menyimpan rekaman di DVR, dan bisa mengatur perangkat sendiri, kamera WiFi sudah cukup. Anda tidak perlu memesan paket pemasangan hanya untuk satu kebutuhan tersebut. Saat menimbang CCTV 2MP atau 5MP, gunakan catatan tentang titik pantau, kondisi cahaya, dan rekaman yang Anda perlukan untuk memutuskan apakah ada yang perlu diubah.",
        ],
      },
    ],
    faq: [
      { question: "Apakah CCTV 2MP cukup untuk rumah?", answer: "Biasanya cukup untuk memantau aktivitas umum di titik dekat. Jika perlu melihat detail kecil di area yang lebih jauh, cek dulu sudut dan pencahayaan sebelum membandingkan dengan 5MP." },
      { question: "Apakah CCTV 5MP selalu lebih jelas?", answer: "Tidak. Resolusi yang lebih tinggi bisa memberi detail tambahan, tetapi lensa, jarak, arah kamera, dan pencahayaan tetap memengaruhi apa yang terlihat di rekaman." },
      { question: "Apakah CCTV 5MP membutuhkan lebih banyak ruang penyimpanan?", answer: "Umumnya ya jika pengaturan lain sebanding. Ukuran rekaman juga dipengaruhi pengaturan video dan kompresi, jadi resolusi saja tidak menentukan lama penyimpanan." },
    ],
    sources: [
      { label: "Imou: perbandingan kamera CCTV 2MP dan 5MP", href: "https://www.imou.com/id/blog/cctv-2mp-vs-5mp" },
      { label: "TP-Link: panduan memilih resolusi kamera CCTV untuk rumah", href: "https://www.tp-link.com/id/blog/3018/1080p-2k-3k-hingga-4k-apa-bedanya-resolusi-kamera-cctv-dan-mana-yang-paling-pas-untuk-rumah-/" },
    ],
  },
  {
    slug: "contoh-draf",
    title: "Contoh Draf Artikel",
    category: "Contoh template",
    summary: "Halaman ini dipakai untuk memeriksa template blog. Belum ada artikel yang diterbitkan di sini.",
    status: "draft",
    date: null,
    image: null,
  },
];

const PAGE_SIZE = 9;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function articlePath(slug: string) {
  return `/blog/${slug}/`;
}

export function blogPagePath(page: number) {
  return page === 1 ? "/blog/" : `/blog/halaman/${page}/`;
}

export function publishedArticles(articles: readonly BlogArticle[] = ARTICLES) {
  return articles.filter((entry): entry is PublishedArticle => entry.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getBlogPage(page: number, articles: readonly BlogArticle[] = ARTICLES) {
  const published = publishedArticles(articles);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (!Number.isSafeInteger(page) || page < 1 || page > totalPages) return null;
  return { page, totalPages, articles: published.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) };
}

export function blogStaticParams(articles: readonly BlogArticle[] = ARTICLES) {
  const slugs = new Set<string>();
  for (const { slug } of articles) {
    if (!SLUG.test(slug) || slug === "halaman" || slugs.has(slug)) {
      throw new Error(`Slug blog tidak valid, dicadangkan, atau duplikat: ${slug}`);
    }
    slugs.add(slug);
  }
  const totalPages = getBlogPage(1, articles)?.totalPages ?? 1;
  return [
    ...articles.map(({ slug }) => ({ segments: [slug] })),
    ...Array.from({ length: totalPages - 1 }, (_, index) => ({ segments: ["halaman", String(index + 2)] })),
  ];
}

export function resolveBlogRoute(segments: string[], articles: readonly BlogArticle[] = ARTICLES) {
  if (segments.length === 1) {
    const article = articles.find(({ slug }) => slug === segments[0]);
    return article ? { kind: "article" as const, article } : null;
  }
  if (segments.length === 2 && segments[0] === "halaman" && /^[1-9]\d*$/.test(segments[1])) {
    const page = Number(segments[1]);
    const listing = page > 1 ? getBlogPage(page, articles) : null;
    if (listing) return { kind: "listing" as const, listing };
  }
  return null;
}

export function relatedArticles(article: BlogArticle, articles: readonly BlogArticle[] = ARTICLES) {
  if (article.status !== "published") return [];
  const candidates = publishedArticles(articles).filter(({ slug }) => slug !== article.slug);
  const chosen = new Set(article.relatedSlugs ?? []);
  return candidates.filter(({ slug, category }) => chosen.size ? chosen.has(slug) : category === article.category).slice(0, 3);
}

export function blogSitemapEntries(articles: readonly BlogArticle[] = ARTICLES) {
  return publishedArticles(articles).map(({ slug, date, updatedAt }) => ({ path: articlePath(slug), lastModified: updatedAt ?? date }));
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });
export function formatBlogDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}
