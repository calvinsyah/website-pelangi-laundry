import { siteConfig } from "../config/site";

export type Lang = "id" | "en";

export const WHATSAPP_NUMBER = siteConfig.whatsappNumber;

export const company = {
  name: "Pelangi Laundry",
  legalName: "CV. Pelangi Sepuluh Bersaudara",
  established: 2017,
  address: "Jl. Kertajaya II No. 8, Surabaya",
  city: "Surabaya",
  mapsEmbed:
    "https://www.google.com/maps?q=Jl.+Kertajaya+II+No.+8,+Surabaya&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Kertajaya+II+No.+8,+Surabaya",
  email: "info@pelangilaundry.id",
  phone: siteConfig.phoneDisplay,
  hours: {
    id: "Senin – Sabtu, 07.00 – 18.00 WIB",
    en: "Monday – Saturday, 07:00 – 18:00 WIB",
  },
  activeClients: siteConfig.activeClients,
  experienceYears: new Date().getFullYear() - 2017,
};

export const clients = [
  { id: "c1", name: "Hotel Majapahit", segment: "hotel" },
  { id: "c2", name: "Shangri-La Surabaya", segment: "hotel" },
  { id: "c3", name: "JW Marriott", segment: "hotel" },
  { id: "c4", name: "Hotel Bumi Surabaya", segment: "hotel" },
  { id: "c5", name: "Santika Premiere", segment: "hotel" },
  { id: "c6", name: "Restoran Gubug Makan", segment: "restaurant" },
  { id: "c7", name: "De Soematra 1910", segment: "restaurant" },
  { id: "c8", name: "Steak House 21", segment: "restaurant" },
  { id: "c9", name: "Spa & Wellness Club", segment: "spa" },
  { id: "c10", name: "Bali Spa Surabaya", segment: "spa" },
  { id: "c11", name: "The Trans Resort", segment: "hotel" },
  { id: "c12", name: "Novotel Surabaya", segment: "hotel" },
];

export const gallery = [
  {
    id: "g1",
    src: "https://images.pexels.com/photos/8774400/pexels-photo-8774400.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Fasilitas laundry industri", en: "Industrial laundry facility" },
  },
  {
    id: "g2",
    src: "https://images.pexels.com/photos/8774395/pexels-photo-8774395.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Mesin cuci komersial", en: "Commercial washing machines" },
  },
  {
    id: "g3",
    src: "https://images.pexels.com/photos/8774443/pexels-photo-8774443.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Proses penataan linen", en: "Linen sorting process" },
  },
  {
    id: "g4",
    src: "https://images.pexels.com/photos/8774451/pexels-photo-8774451.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Staf operasional", en: "Operations staff" },
  },
  {
    id: "g5",
    src: "https://images.pexels.com/photos/4455836/pexels-photo-4455836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Linen hotel siap pakai", en: "Fresh hotel linen" },
  },
  {
    id: "g6",
    src: "https://images.pexels.com/photos/18071807/pexels-photo-18071807.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Handuk hotel premium", en: "Premium hotel towels" },
  },
  {
    id: "g7",
    src: "https://images.pexels.com/photos/3770291/pexels-photo-3770291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Housekeeping hospitality", en: "Hospitality housekeeping" },
  },
  {
    id: "g8",
    src: "https://images.pexels.com/photos/3940696/pexels-photo-3940696.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Jubah spa premium", en: "Premium spa robes" },
  },
  {
    id: "g9",
    src: "https://images.pexels.com/photos/31452625/pexels-photo-31452625.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Seragam dapur restoran", en: "Restaurant kitchen uniforms" },
  },
  {
    id: "g10",
    src: "https://images.pexels.com/photos/34636330/pexels-photo-34636330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200",
    alt: { id: "Kamar hotel rapi", en: "Neat hotel room setup" },
  },
];

export const services = [
  {
    id: "hotel",
    icon: "building" as const,
    image:
      "https://images.pexels.com/photos/18071807/pexels-photo-18071807.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1100",
    items: {
      id: [
        "Linen kamar (seprai, sarung bantal, duvet)",
        "Handuk mandi & face towel",
        "Seragam staf & housekeeping",
        "Table linen restoran hotel",
      ],
      en: [
        "Room linen (sheets, pillowcases, duvet covers)",
        "Bath towels & face towels",
        "Staff & housekeeping uniforms",
        "Hotel restaurant table linen",
      ],
    },
    workflow: {
      id: ["Pickup terjadwal", "Sortir & cuci higienis", "Finishing & QC", "Delivery tepat waktu"],
      en: ["Scheduled pickup", "Sort & hygienic wash", "Finishing & QC", "On-time delivery"],
    },
  },
  {
    id: "restaurant",
    icon: "utensils" as const,
    image:
      "https://images.pexels.com/photos/4253303/pexels-photo-4253303.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1100",
    items: {
      id: [
        "Seragam chef & staf dapur",
        "Linen meja & napkin",
        "Apron & lap dapur",
        "Seragam FO / waitstaff",
      ],
      en: [
        "Chef & kitchen staff uniforms",
        "Table linen & napkins",
        "Aprons & kitchen cloths",
        "FO / waitstaff uniforms",
      ],
    },
    workflow: {
      id: ["Pickup harian/berkala", "Proses noda & sanitasi", "Setrika rapi", "Pengiriman cepat"],
      en: ["Daily/periodic pickup", "Stain treatment & sanitation", "Neat pressing", "Fast turnaround"],
    },
  },
  {
    id: "spa",
    icon: "sparkles" as const,
    image:
      "https://images.pexels.com/photos/6634854/pexels-photo-6634854.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1100",
    items: {
      id: [
        "Handuk spa premium",
        "Jubah / bathrobe",
        "Handuk wajah & body wrap",
        "Kain halus & material sensitif",
      ],
      en: [
        "Premium spa towels",
        "Bathrobes",
        "Face towels & body wraps",
        "Delicate & sensitive fabrics",
      ],
    },
    workflow: {
      id: ["Pickup terjadwal", "Perawatan kain halus", "Higienitas tinggi", "Packaging rapi"],
      en: ["Scheduled pickup", "Delicate fabric care", "High hygiene standard", "Neat packaging"],
    },
  },
];

export const copy = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      services: "Layanan",
      clients: "Klien Kami",
      contact: "Kontak",
    },
    tagline: "Bukan Sekadar Bersih. Operasional Tetap Jalan.",
    heroTitle: "Laundry Komersial yang Menjaga Operasional Tetap Jalan",
    heroSubtitle:
      "Pelangi Laundry membantu hotel, restoran, dan spa mengatasi linen terlambat, noda berulang, volume peak season, dan biaya yang sulit dikendalikan — dengan proses B2B yang terjadwal dan terukur.",
    ctaWhatsapp: "Hubungi via WhatsApp",
    ctaInquiry: "Kirim Pertanyaan",
    ctaProposal: "Minta Proposal Detail",
    ctaLearnMore: "Pelajari Lebih Lanjut",
    ctaViewAll: "Lihat Selengkapnya",
    problemLabel: "Masalah yang Kami Selesaikan",
    problemsTitle: "Jangan Biarkan Laundry Menjadi Bottleneck Operasional",
    problemsSubtitle:
      "Masalah laundry bukan hanya soal cucian. Saat linen terlambat, noda kembali, atau stok tidak siap, housekeeping, service, dan pengalaman tamu ikut terdampak.",
    problemWord: "Masalah di lapangan",
    solutionWord: "Cara Pelangi membantu",
    outcomeWord: "Nilai untuk Anda",
    problemClosing:
      "Ceritakan bottleneck laundry Anda. Kami bantu petakan ritme pickup, volume, dan SOP yang paling masuk akal untuk properti Anda.",
    ctaProblem: "Bahas Masalah Operasional",
    stats: {
      established: "Berdiri Sejak",
      clients: "Klien Aktif",
      experience: "Tahun Pengalaman",
      focus: "Fokus B2B",
    },
    servicesTitle: "Lini Layanan Kami",
    servicesSubtitle:
      "Solusi laundry khusus segmen hospitality — dirancang untuk operasional harian yang menuntut kebersihan dan keandalan.",
    serviceNames: {
      hotel: "Laundry Hotel",
      restaurant: "Laundry Restoran",
      spa: "Laundry Spa",
    },
    serviceShort: {
      hotel:
        "Linen kamar, handuk, seragam staf, dan table linen dengan turnaround yang dapat diandalkan.",
      restaurant:
        "Seragam dapur, linen meja, dan apron — bersih, rapi, siap operasional setiap shift.",
      spa: "Handuk & jubah premium dengan penanganan kain halus dan higienitas tinggi.",
    },
    serviceBenefits: {
      hotel: [
        "Kapasitas volume hotel harian",
        "Standar kebersihan hospitality",
        "Jadwal pickup & delivery tetap",
        "QC sebelum pengiriman",
      ],
      restaurant: [
        "Turnaround cepat antar shift",
        "Penanganan noda dapur",
        "Seragam selalu rapi & siap pakai",
        "Kontrak volume fleksibel",
      ],
      spa: [
        "Perawatan kain premium",
        "Higienitas tingkat spa",
        "Aroma & finishing lembut",
        "Packaging profesional",
      ],
    },
    clientsTitle: "Dipercaya Mitra Hospitality",
    clientsSubtitle:
      "Kami mendukung operasional laundry harian hotel, restoran, dan spa di Surabaya dan sekitarnya.",
    galleryTitle: "Galeri Operasional",
    gallerySubtitle:
      "Cuplikan fasilitas, proses, dan hasil kerja kami di lapangan.",
    aboutTitle: "Tentang Pelangi Laundry",
    aboutLead:
      "CV. Pelangi Sepuluh Bersaudara — mitra laundry B2B berbasis Surabaya sejak 2017.",
    visiLabel: "Visi",
    visi:
      "Menjadi pilihan utama dalam layanan laundry dengan memberikan kemudahan serta menghasilkan sumber daya manusia yang handal melalui penerapan manajemen modern.",
    misiLabel: "Misi",
    misi:
      "Memberikan jasa laundry yang profesional dengan pelayanan penuh perhatian, tulus, ramah, serta berorientasi pada kepuasan pelanggan, kesempurnaan, dan hubungan yang erat serta berkelanjutan.",
    misiPoints: [
      { id: "Perhatian penuh", en: "Full attention" },
      { id: "Pelayanan tulus & ramah", en: "Sincere & friendly service" },
      { id: "Kepuasan pelanggan", en: "Customer satisfaction" },
      { id: "Kesempurnaan layanan", en: "Service excellence" },
      { id: "Hubungan berkelanjutan", en: "Lasting partnership" },
      { id: "Manajemen modern", en: "Modern management" },
    ],
    legalEyebrow: "Legalitas Perusahaan",
    legalTitle: "Siap untuk Proses Procurement & Due Diligence",
    legalSubtitle:
      "Pelangi Laundry memiliki dokumen legalitas perusahaan yang dapat diberikan kepada calon klien untuk kebutuhan verifikasi vendor, procurement, dan administrasi kerja sama.",
    legalPrivacyNote:
      "Untuk menjaga keamanan data perusahaan, salinan dokumen tidak dipublikasikan secara terbuka dan akan diberikan kepada pihak klien yang meminta.",
    legalCta: "Minta Dokumen Legalitas",
    legalDocumentCount: "dokumen tersedia",
    legalAvailable: "Tersedia",
    legalProcessNote:
      "Hubungi tim kami melalui WhatsApp untuk proses permintaan dokumen.",
    aboutBody: [
      "Pelangi Laundry lahir dari komitmen untuk menyediakan layanan laundry komersial yang andal bagi industri hospitality. Beroperasi sebagai CV. Pelangi Sepuluh Bersaudara, kami fokus melayani hotel, restoran, dan spa — bukan segmen ritel.",
      "Dengan pengalaman bertahun-tahun di Surabaya, kami memahami tuntutan operasional klien B2B: volume stabil, higienitas konsisten, dan pengiriman yang tepat waktu agar operasional properti Anda tidak terganggu.",
      "Setiap proses dikelola dengan SOP yang jelas — dari pickup terjadwal, sortir, cuci, finishing, hingga quality control sebelum delivery.",
    ],
    valuesTitle: "Keunggulan Operasional",
    values: [
      {
        title: "Treatment & Spotting Noda",
        desc: "Kemampuan khusus menangani spot noda membandel — dari noda minyak dapur, saus, darah, hingga kosmetik — dengan formula dan alur yang sesuai jenis noda.",
      },
      {
        title: "Chemical Original Diversey",
        desc: "Menggunakan chemical laundry ORIGINAL dari Diversey — standar global yang dipakai jaringan hotel internasional untuk higienitas dan keawetan tekstil.",
      },
      {
        title: "Higienitas Tinggi",
        desc: "Proses cuci dengan standar kebersihan yang sesuai kebutuhan hospitality dan spa.",
      },
      {
        title: "Keandalan Jadwal",
        desc: "Pickup dan delivery terjadwal agar linen dan seragam selalu siap saat dibutuhkan.",
      },
      {
        title: "Pengalaman B2B",
        desc: "Fokus penuh pada kontrak komersial hotel, restoran, dan spa sejak 2017.",
      },
      {
        title: "Kapasitas Stabil",
        desc: "Siap menangani volume harian properti hospitality tanpa mengorbankan kualitas.",
      },
    ],
    signatureLabel: "Signature Capabilities",
    signatureTitle: "Dua Kelebihan Teknis yang Membedakan Kami",
    signatureSubtitle:
      "Kombinasi keahlian penanganan noda dan penggunaan chemical berstandar global — yang jarang dimiliki laundry konvensional.",
    signature: {
      spotting: {
        tag: "Treatment & Spotting",
        title: "Noda Membandel? Kami Punya Alur Khusus.",
        desc: "Setiap noda punya karakter berbeda — minyak dapur restoran, saus, darah, tinta, hingga kosmetik dari kamar hotel dan spa. Kami tidak mencuci semua noda dengan cara yang sama.",
        points: [
          "Identifikasi jenis noda sebelum wash utama",
          "Pre-treatment dengan formula yang sesuai",
          "Spot cleaning manual untuk noda membandel",
          "QC ulang — jika belum hilang, diproses lagi",
        ],
        outcome: "Linen kembali tanpa jejak, tanpa merusak serat.",
      },
      diversey: {
        tag: "Chemical Original Diversey",
        title: "Kami Pakai Chemical yang Dipakai Hotel Bintang 5.",
        desc: "Diversey adalah pemasok chemical laundry & hygiene berskala global — dipakai oleh jaringan hotel internasional. Kami menggunakan produk ORIGINAL Diversey, bukan tiruan atau repack.",
        points: [
          "Formula teruji untuk linen hospitality",
          "Aman untuk kain halus & warna",
          "Higienitas terukur (bukan sekadar wangi)",
          "Ramah pada mesin & lingkungan",
        ],
        outcome: "Standar chemical setara jaringan hotel internasional.",
      },
    },
    workflowTitle: "Alur Kerja",
    itemsHandled: "Jenis Item",
    benefitsTitle: "Manfaat untuk Segmen Ini",
    whyTitle: "Kenapa Pelangi Laundry",
    whySubtitle:
      "Empat pilar yang membuat properti hospitality memilih kami sebagai mitra laundry jangka panjang.",
    whyTabs: [
      {
        id: "hygiene",
        label: "Higienitas",
        title: "Standar Kebersihan Hospitality",
        desc: "Proses cuci dengan suhu terkontrol, deterjen tersertifikasi, dan pemisahan alur sesuai jenis linen. Setiap batch melalui quality check sebelum packing.",
        points: [
          "Suhu cuci terkontrol untuk disinfeksi",
          "Pemisahan linen kotor & bersih (no cross-contamination)",
          "Deterjen food-grade & ramah linen halus",
          "QC visual sebelum setiap delivery",
        ],
      },
      {
        id: "reliability",
        label: "Keandalan",
        title: "Jadwal yang Bisa Diandalkan",
        desc: "Pickup & delivery terjadwal dengan armada sendiri. Tidak ada hari tanpa linen siap pakai — ritme operasional properti Anda tetap mulus.",
        points: [
          "Armada pickup & delivery milik sendiri",
          "Jadwal tetap (fixed slot) per properti",
          "Backup plan untuk peak season",
          "Notifikasi status pickup real-time",
        ],
      },
      {
        id: "capacity",
        label: "Kapasitas",
        title: "Skala untuk Volume Harian",
        desc: "Mesin industri berkapasitas besar menangani ratusan kg linen per hari tanpa mengorbankan kualitas finishing atau ketepatan waktu.",
        points: [
          "Mesin cuci & pengering industri",
          "Kapasitas > 5 ton / hari",
          "Finishing otomatis (flatwork & tunnel)",
          "Skalabilitas untuk event & peak season",
        ],
      },
      {
        id: "partnership",
        label: "Kemitraan",
        title: "Bukan Vendor — Mitra Operasional",
        desc: "Kami bekerja seperti extension housekeeping Anda: SLA jelas, laporan konsumsi bulanan, dan account manager dedicat untuk properti mitra.",
        points: [
          "SLA tertulis per kontrak",
          "Laporan konsumsi & biaya bulanan",
          "Account manager dedicat",
          "Konsultasi optimasi linen lifecycle",
        ],
      },
    ],
    compareTitle: "Pelangi Laundry vs. Laundry Konvensional",
    compareSubtitle:
      "Perbandingan jujur agar Anda paham apa yang didapat dari kemitraan B2B yang serius.",
    compareRows: [
      {
        label: "Fokus segmen",
        pelangi: "Khusus hospitality B2B",
        others: "Campur retail & komersial",
      },
      {
        label: "SLA & kontrak",
        pelangi: "Tertulis & terukur",
        others: "Verbal / ad-hoc",
      },
      {
        label: "Kapasitas volume",
        pelangi: "Tonase harian stabil",
        others: "Terbatas / sharing",
      },
      {
        label: "Higienitas",
        pelangi: "SOP suhu & deterjen terkontrol",
        others: "Standar umum",
      },
      {
        label: "Jadwal pickup",
        pelangi: "Fixed slot & backup plan",
        others: "Tergantung antrian",
      },
      {
        label: "Pelaporan",
        pelangi: "Bulanan (konsumsi & biaya)",
        others: "Tidak ada",
      },
      {
        label: "Account manager",
        pelangi: "Dedicat per properti",
        others: "Call center umum",
      },
    ],
    trustTitle: "Standar & SOP Operasional",
    trustSubtitle:
      "Setiap proses didokumentasikan dan diaudit internal agar konsistensi tidak bergantung pada individu.",
    trustBadges: [
      {
        title: "SOP Terdokumentasi",
        desc: "Prosedur cuci, sortir, finishing, dan delivery tertulis per segmen.",
      },
      {
        title: "Higienitas Terukur",
        desc: "Kontrol suhu, pH, dan pemakaian deterjen per jenis linen.",
      },
      {
        title: "Audit Internal",
        desc: "QC sampling per batch sebelum delivery ke properti.",
      },
      {
        title: "K3 Operasional",
        desc: "Protokol keselamatan kerja untuk staf & lingkungan pabrik.",
      },
    ],
    processTitle: "Dari Linen Kotor ke Siap Pakai",
    processSubtitle:
      "Enam tahap yang menjamin konsistensi — dari jemputan hingga pengantaran kembali ke properti Anda.",
    processSteps: [
      {
        title: "Pickup Terjadwal",
        desc: "Armada menjemput linen sesuai slot waktu yang disepakati.",
      },
      {
        title: "Sortir & Labeling",
        desc: "Pemisahan per jenis, warna, dan tingkat kekotoran.",
      },
      {
        title: "Wash & Sanitize",
        desc: "Suhu & deterjen terkontrol sesuai SOP segmen.",
      },
      {
        title: "Finishing",
        desc: "Press, fold, dan tunnel finish untuk tampilan rapi.",
      },
      {
        title: "Quality Control",
        desc: "Sampling & inspeksi visual sebelum packing.",
      },
      {
        title: "Delivery Tepat Waktu",
        desc: "Pengantaran kembali ke properti sesuai jadwal.",
      },
    ],
    contactTitle: "Hubungi Kami",
    contactSubtitle:
      "Siap membahas kebutuhan laundry komersial properti Anda? Tim kami siap membantu.",
    faqTitle: "Pertanyaan yang Sering Diajukan",
    faqSubtitle: "Hal-hal yang biasanya ditanyakan calon klien B2B sebelum kerja sama.",
    faqs: [
      {
        q: "Apakah Pelangi Laundry melayani laundry retail (perorangan)?",
        a: "Tidak. Kami fokus penuh pada segmen B2B — hotel, restoran, dan spa — agar kualitas & kapasitas tetap konsisten untuk kebutuhan komersial.",
      },
      {
        q: "Berapa kapasitas minimum untuk kontrak B2B?",
        a: "Kami melayani kontrak dengan kebutuhan cuci mingguan mulai dari 50 kg. Untuk volume di bawahnya, silakan hubungi kami untuk evaluasi kebutuhan.",
      },
      {
        q: "Bagaimana sistem pickup & delivery-nya?",
        a: "Armada kami menjemput & mengantar sesuai jadwal tetap (fixed slot) yang disepakati di awal kontrak, dengan backup plan untuk peak season.",
      },
      {
        q: "Apakah ada laporan konsumsi & biaya berkala?",
        a: "Ya. Setiap bulan kami kirim laporan konsumsi linen, berat cuci, dan biaya — transparan untuk kebutuhan budgeting & audit properti.",
      },
      {
        q: "Apakah bisa menangani kain halus (spa, jubah premium)?",
        a: "Bisa. Kami punya alur khusus untuk kain halus dengan deterjen lembut, suhu terkontrol, dan finishing manual agar tekstil premium tetap awet.",
      },
      {
        q: "Apakah ada account manager dedicat?",
        a: "Untuk kontrak tahunan, kami sediakan account manager dedicat sebagai single point of contact operasional properti Anda.",
      },
    ],
    addressLabel: "Alamat",
    hoursLabel: "Jam Operasional",
    phoneLabel: "Telepon / WhatsApp",
    emailLabel: "Email",
    mapTitle: "Lokasi Kami",
    ctaBannerTitle: "Siap menjadi mitra laundry properti Anda",
    ctaBannerSubtitle:
      "Diskusikan kapasitas, jadwal, dan proposal kerja sama — langsung via WhatsApp.",
    footerTagline:
      "Mitra laundry B2B untuk hotel, restoran, dan spa di Surabaya.",
    footerRights: "Hak cipta dilindungi.",
    mockupBadge: "Mockup Desain v1",
    openItemsNote:
      "Konten placeholder — logo klien, nomor WA, dan foto final akan diganti aset resmi.",
    waMessages: {
      general:
        "Halo Pelangi Laundry, saya ingin menanyakan layanan laundry B2B untuk properti kami.",
      proposal:
        "Halo Pelangi Laundry, saya ingin meminta proposal detail layanan laundry komersial untuk hotel/restoran/spa kami.",
      hotel:
        "Halo Pelangi Laundry, saya tertarik dengan layanan Laundry Hotel. Mohon informasinya.",
      restaurant:
        "Halo Pelangi Laundry, saya tertarik dengan layanan Laundry Restoran. Mohon informasinya.",
      spa: "Halo Pelangi Laundry, saya tertarik dengan layanan Laundry Spa. Mohon informasinya.",
      legal:
        "Halo Pelangi Laundry, kami sedang melakukan proses verifikasi vendor/procurement dan ingin meminta dokumen legalitas CV. Pelangi Sepuluh Bersaudara. Mohon informasinya.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      clients: "Our Clients",
      contact: "Contact",
    },
    tagline: "More Than Clean. Operations Keep Moving.",
    heroTitle: "Commercial Laundry That Keeps Operations Moving",
    heroSubtitle:
      "Pelangi Laundry helps hotels, restaurants, and spas solve late linen, recurring stains, peak-season volume, and unpredictable costs with scheduled, measurable B2B processes.",
    ctaWhatsapp: "Contact via WhatsApp",
    ctaInquiry: "Send Inquiry",
    ctaProposal: "Request Detailed Proposal",
    ctaLearnMore: "Learn More",
    ctaViewAll: "View All",
    problemLabel: "Problems We Solve",
    problemsTitle: "Do Not Let Laundry Become Your Operational Bottleneck",
    problemsSubtitle:
      "Laundry problems are not just about washing. When linen is late, stains return, or stock runs low, housekeeping, service, and guest experience are affected too.",
    problemWord: "The field problem",
    solutionWord: "How Pelangi helps",
    outcomeWord: "Your operational value",
    problemClosing:
      "Tell us about your laundry bottleneck. We will help map the pickup rhythm, volume, and SOP that makes sense for your property.",
    ctaProblem: "Discuss Your Bottleneck",
    stats: {
      established: "Established",
      clients: "Active Clients",
      experience: "Years of Experience",
      focus: "B2B Focus",
    },
    servicesTitle: "Our Service Lines",
    servicesSubtitle:
      "Laundry solutions tailored for hospitality — built for daily operations that demand cleanliness and reliability.",
    serviceNames: {
      hotel: "Hotel Laundry",
      restaurant: "Restaurant Laundry",
      spa: "Spa Laundry",
    },
    serviceShort: {
      hotel:
        "Room linen, towels, staff uniforms, and table linen with dependable turnaround.",
      restaurant:
        "Kitchen uniforms, table linen, and aprons — clean, pressed, ready every shift.",
      spa: "Premium towels & robes with delicate fabric care and high hygiene standards.",
    },
    serviceBenefits: {
      hotel: [
        "Daily hotel-volume capacity",
        "Hospitality hygiene standards",
        "Fixed pickup & delivery schedule",
        "QC before every delivery",
      ],
      restaurant: [
        "Fast turnaround between shifts",
        "Kitchen stain treatment",
        "Uniforms always crisp & ready",
        "Flexible volume contracts",
      ],
      spa: [
        "Premium fabric care",
        "Spa-grade hygiene",
        "Soft finish & scent",
        "Professional packaging",
      ],
    },
    clientsTitle: "Trusted by Hospitality Partners",
    clientsSubtitle:
      "We support daily laundry operations for hotels, restaurants, and spas across Surabaya and beyond.",
    galleryTitle: "Operations Gallery",
    gallerySubtitle: "A look at our facility, process, and on-the-ground results.",
    aboutTitle: "About Pelangi Laundry",
    aboutLead:
      "CV. Pelangi Sepuluh Bersaudara — a Surabaya-based B2B laundry partner since 2017.",
    visiLabel: "Vision",
    visi:
      "To be the first choice in laundry services by delivering convenience and developing capable people through the application of modern management.",
    misiLabel: "Mission",
    misi:
      "To provide professional laundry services with attentive, sincere, and friendly care — oriented toward customer satisfaction, service excellence, and close, lasting relationships.",
    misiPoints: [
      { id: "Full attention", en: "Full attention" },
      { id: "Sincere & friendly service", en: "Sincere & friendly service" },
      { id: "Customer satisfaction", en: "Customer satisfaction" },
      { id: "Service excellence", en: "Service excellence" },
      { id: "Lasting partnership", en: "Lasting partnership" },
      { id: "Modern management", en: "Modern management" },
    ],
    legalEyebrow: "Company Legality",
    legalTitle: "Ready for Procurement & Due Diligence",
    legalSubtitle:
      "Pelangi Laundry maintains company legal documents that can be provided to prospective clients for vendor verification, procurement, and partnership administration.",
    legalPrivacyNote:
      "To protect company data, document copies are not published publicly and will be provided to requesting client representatives.",
    legalCta: "Request Legal Documents",
    legalDocumentCount: "documents available",
    legalAvailable: "Available",
    legalProcessNote:
      "Contact our team via WhatsApp to request the documents.",
    aboutBody: [
      "Pelangi Laundry was built to deliver reliable commercial laundry for the hospitality industry. Operating as CV. Pelangi Sepuluh Bersaudara, we serve hotels, restaurants, and spas — not the retail segment.",
      "With years of experience in Surabaya, we understand B2B operational demands: stable volume, consistent hygiene, and punctual delivery so your property operations stay uninterrupted.",
      "Every process follows clear SOPs — from scheduled pickup and sorting to washing, finishing, and quality control before delivery.",
    ],
    valuesTitle: "Operational Strengths",
    values: [
      {
        title: "Stain Treatment & Spotting",
        desc: "Specialized handling for stubborn stains — kitchen oil, sauce, blood, cosmetics — with formulas and flows matched to each stain type.",
      },
      {
        title: "Original Diversey Chemicals",
        desc: "We use ORIGINAL Diversey laundry chemicals — the global standard used by international hotel chains for hygiene and fabric longevity.",
      },
      {
        title: "High Hygiene",
        desc: "Wash processes aligned with hospitality and spa cleanliness requirements.",
      },
      {
        title: "Schedule Reliability",
        desc: "Scheduled pickup and delivery so linen and uniforms are ready when needed.",
      },
      {
        title: "B2B Experience",
        desc: "Full focus on commercial contracts for hotels, restaurants, and spas since 2017.",
      },
      {
        title: "Stable Capacity",
        desc: "Built to handle daily hospitality volumes without compromising quality.",
      },
    ],
    signatureLabel: "Signature Capabilities",
    signatureTitle: "Two Technical Edges That Set Us Apart",
    signatureSubtitle:
      "A combination of expert stain handling and globally-standardized chemicals — rarely found in conventional laundries.",
    signature: {
      spotting: {
        tag: "Treatment & Spotting",
        title: "Stubborn Stain? We Have a Dedicated Flow.",
        desc: "Every stain behaves differently — restaurant kitchen oil, sauce, blood, ink, or cosmetics from hotel rooms and spas. We don't wash them all the same way.",
        points: [
          "Stain identification before the main wash",
          "Pre-treatment with the right formula",
          "Manual spot cleaning for stubborn stains",
          "Re-check — if not gone, we reprocess",
        ],
        outcome: "Linen returns without a trace, without fabric damage.",
      },
      diversey: {
        tag: "Original Diversey Chemicals",
        title: "The Same Chemicals 5-Star Hotels Use.",
        desc: "Diversey is a global supplier of laundry & hygiene chemicals used by international hotel chains. We use ORIGINAL Diversey products — no counterfeit, no repack.",
        points: [
          "Formulas proven for hospitality linen",
          "Safe for delicate fabrics & colors",
          "Measurable hygiene (not just fragrance)",
          "Gentle on machines & the environment",
        ],
        outcome: "Chemical standard equal to international hotel chains.",
      },
    },
    workflowTitle: "Workflow",
    itemsHandled: "Items Handled",
    benefitsTitle: "Benefits for This Segment",
    whyTitle: "Why Pelangi Laundry",
    whySubtitle:
      "Four pillars that make hospitality properties choose us as a long-term laundry partner.",
    whyTabs: [
      {
        id: "hygiene",
        label: "Hygiene",
        title: "Hospitality Cleanliness Standards",
        desc: "Temperature-controlled wash, certified detergents, and separated flows per linen type. Every batch passes quality check before packing.",
        points: [
          "Controlled wash temperature for sanitation",
          "Separated dirty & clean linen (no cross-contamination)",
          "Food-grade & delicate-fabric detergents",
          "Visual QC before every delivery",
        ],
      },
      {
        id: "reliability",
        label: "Reliability",
        title: "A Schedule You Can Rely On",
        desc: "Scheduled pickup & delivery with our own fleet. No day without ready-to-use linen — your property's operational rhythm stays smooth.",
        points: [
          "Own pickup & delivery fleet",
          "Fixed slots per property",
          "Backup plan for peak season",
          "Real-time pickup status notifications",
        ],
      },
      {
        id: "capacity",
        label: "Capacity",
        title: "Scale for Daily Volume",
        desc: "Large-capacity industrial machines handle hundreds of kg of linen daily without compromising finishing quality or timeliness.",
        points: [
          "Industrial washers & dryers",
          "Capacity > 5 tons / day",
          "Automated finishing (flatwork & tunnel)",
          "Scalable for events & peak season",
        ],
      },
      {
        id: "partnership",
        label: "Partnership",
        title: "Not a Vendor — an Operations Partner",
        desc: "We work like an extension of your housekeeping: clear SLAs, monthly consumption reports, and a dedicated account manager.",
        points: [
          "Written, measurable SLAs",
          "Monthly consumption & cost reports",
          "Dedicated account manager",
          "Linen lifecycle optimization consulting",
        ],
      },
    ],
    compareTitle: "Pelangi Laundry vs. Conventional Laundry",
    compareSubtitle:
      "An honest comparison so you understand what a serious B2B partnership delivers.",
    compareRows: [
      {
        label: "Segment focus",
        pelangi: "Hospitality B2B only",
        others: "Mixed retail & commercial",
      },
      {
        label: "SLA & contracts",
        pelangi: "Written & measurable",
        others: "Verbal / ad-hoc",
      },
      {
        label: "Volume capacity",
        pelangi: "Stable daily tonnage",
        others: "Limited / shared",
      },
      {
        label: "Hygiene",
        pelangi: "Controlled temp & detergent SOP",
        others: "Generic standard",
      },
      {
        label: "Pickup schedule",
        pelangi: "Fixed slot & backup plan",
        others: "Queue-dependent",
      },
      {
        label: "Reporting",
        pelangi: "Monthly (usage & cost)",
        others: "None",
      },
      {
        label: "Account manager",
        pelangi: "Dedicated per property",
        others: "General call center",
      },
    ],
    trustTitle: "Standards & Operational SOPs",
    trustSubtitle:
      "Every process is documented and internally audited so consistency doesn't depend on individuals.",
    trustBadges: [
      {
        title: "Documented SOPs",
        desc: "Wash, sort, finish, and delivery procedures written per segment.",
      },
      {
        title: "Measurable Hygiene",
        desc: "Temperature, pH, and detergent control per linen type.",
      },
      {
        title: "Internal Audit",
        desc: "QC sampling per batch before delivery to the property.",
      },
      {
        title: "Workplace Safety",
        desc: "Work safety protocols for staff & plant environment.",
      },
    ],
    processTitle: "From Dirty Linen to Ready-to-Use",
    processSubtitle:
      "Six stages that guarantee consistency — from pickup back to delivery at your property.",
    processSteps: [
      {
        title: "Scheduled Pickup",
        desc: "Fleet collects linen per agreed time slot.",
      },
      {
        title: "Sorting & Labeling",
        desc: "Separation by type, color, and soil level.",
      },
      {
        title: "Wash & Sanitize",
        desc: "Controlled temp & detergent per segment SOP.",
      },
      {
        title: "Finishing",
        desc: "Press, fold, and tunnel finish for a crisp look.",
      },
      {
        title: "Quality Control",
        desc: "Sampling & visual inspection before packing.",
      },
      {
        title: "On-Time Delivery",
        desc: "Returned to the property per schedule.",
      },
    ],
    contactTitle: "Contact Us",
    contactSubtitle:
      "Ready to discuss commercial laundry for your property? Our team is here to help.",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "What B2B prospects typically ask before partnering.",
    faqs: [
      {
        q: "Does Pelangi Laundry serve retail (individual) laundry?",
        a: "No. We focus entirely on the B2B segment — hotels, restaurants, and spas — so quality & capacity stay consistent for commercial needs.",
      },
      {
        q: "What is the minimum volume for a B2B contract?",
        a: "We serve contracts with weekly wash needs starting from 50 kg. For lower volumes, please reach out so we can evaluate your needs.",
      },
      {
        q: "How does pickup & delivery work?",
        a: "Our fleet picks up & delivers per a fixed schedule agreed at contract start, with a backup plan for peak season.",
      },
      {
        q: "Do you provide periodic usage & cost reports?",
        a: "Yes. Monthly we send linen consumption, wash weight, and cost reports — transparent for property budgeting & audit needs.",
      },
      {
        q: "Can you handle delicate fabrics (spa, premium robes)?",
        a: "Yes. We have a dedicated flow for delicate fabrics with mild detergents, controlled temperature, and manual finishing to keep premium textiles durable.",
      },
      {
        q: "Is there a dedicated account manager?",
        a: "For annual contracts, we provide a dedicated account manager as a single point of contact for your property operations.",
      },
    ],
    addressLabel: "Address",
    hoursLabel: "Operating Hours",
    phoneLabel: "Phone / WhatsApp",
    emailLabel: "Email",
    mapTitle: "Our Location",
    ctaBannerTitle: "Ready to be your property's laundry partner",
    ctaBannerSubtitle:
      "Discuss capacity, schedules, and partnership proposals — directly via WhatsApp.",
    footerTagline:
      "B2B laundry partner for hotels, restaurants, and spas in Surabaya.",
    footerRights: "All rights reserved.",
    mockupBadge: "Design Mockup v1",
    openItemsNote:
      "Placeholder content — client logos, WA number, and final photos will be replaced with official assets.",
    waMessages: {
      general:
        "Hello Pelangi Laundry, I would like to inquire about B2B laundry services for our property.",
      proposal:
        "Hello Pelangi Laundry, I would like to request a detailed proposal for commercial laundry services for our hotel/restaurant/spa.",
      hotel:
        "Hello Pelangi Laundry, I am interested in Hotel Laundry services. Please share more information.",
      restaurant:
        "Hello Pelangi Laundry, I am interested in Restaurant Laundry services. Please share more information.",
      spa: "Hello Pelangi Laundry, I am interested in Spa Laundry services. Please share more information.",
      legal:
        "Hello Pelangi Laundry, we are conducting a vendor verification/procurement process and would like to request the legal documents of CV. Pelangi Sepuluh Bersaudara. Please share the procedure.",
    },
  },
} as const;

export type Copy = (typeof copy)["id"];

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function pathFor(lang: Lang, page: string) {
  const routes: Record<Lang, Record<string, string>> = {
    id: {
      home: "/",
      about: "/tentang",
      services: "/layanan",
      clients: "/klien",
      contact: "/kontak",
    },
    en: {
      home: "/en",
      about: "/en/about",
      services: "/en/services",
      clients: "/en/clients",
      contact: "/en/contact",
    },
  };
  return routes[lang][page] ?? (lang === "en" ? "/en" : "/");
}

export function switchLangPath(currentPath: string, target: Lang) {
  const map: Record<string, string> = {
    "/": "/en",
    "/tentang": "/en/about",
    "/layanan": "/en/services",
    "/klien": "/en/clients",
    "/kontak": "/en/contact",
    "/en": "/",
    "/en/about": "/tentang",
    "/en/services": "/layanan",
    "/en/clients": "/klien",
    "/en/contact": "/kontak",
  };
  if (target === "en") {
    return map[currentPath] && currentPath.startsWith("/en") === false
      ? map[currentPath]
      : currentPath.startsWith("/en")
        ? currentPath
        : "/en";
  }
  return map[currentPath] && currentPath.startsWith("/en")
    ? map[currentPath]
    : currentPath.startsWith("/en")
      ? "/"
      : currentPath;
}
