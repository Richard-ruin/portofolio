/**
 * SUMBER KEBENARAN ISI SITUS
 * ------------------------------------------------------------------
 * Semua teks, data proyek, dan kontak ada di file ini. Komponen tidak
 * menyimpan teks sendiri. Isi diambil dari INFO-RICHARD.md; jangan
 * menambah klaim, angka, atau teknologi yang tidak tertulis di sana.
 *
 * Penanda TODO(KONFIRMASI) menandai data yang belum dipastikan Richard.
 * Jangan menghapus penanda itu sebelum datanya benar.
 */

export const profile = {
  name: "Richard Johannes Pakpahan",
  shortName: "R. J. Pakpahan",
  role: { id: "Junior AI Developer", en: "Junior AI Developer" },
  // TODO(KONFIRMASI): email ini masih perlu dicocokkan dengan profil GitHub.
  email: "richardpakpahan9383@gmail.com",
  github: "https://github.com/Richard-ruin",
  githubUser: "Richard-ruin",
  // TODO(KONFIRMASI): URL LinkedIn belum dipastikan.
  linkedin: "https://www.linkedin.com/in/richard-joe-30b7a9336",
  cvFile: "/cv-richard.pdf",
  // TODO(KONFIRMASI): domisili (INFO-RICHARD menulis Sleman, GitHub menulis Bandung)
  // sengaja tidak ditampilkan di situs sampai dikonfirmasi.
};

/** Label kecil yang dipakai berulang di banyak komponen. */
const L = (id, en) => ({ id, en });

export const languages = [
  { code: "id", label: "ID" },
  { code: "en", label: "EN" },
];

export const ui = {
  id: {
    html: {
      skip: "Lewati ke konten",
      navLabel: "Navigasi utama",
      homeLabel: "Kembali ke atas",
      languageLabel: "Pilih bahasa",
      themeToNight: "Aktifkan mode malam",
      themeToDay: "Aktifkan mode siang",
    },
    nav: {
      projects: "Proyek",
      skills: "Keterampilan",
      contact: "Kontak",
    },
    hero: {
      eyebrow: "Portofolio",
      tagline:
        "Mahasiswa Informatika yang membangun aplikasi full-stack dan sedang mendalami AI.",
      availability: "Terbuka untuk magang",
      ctaProjects: "Lihat proyek",
      ctaCv: "Unduh CV",
    },
    about: {
      kicker: "Zona cahaya",
      title: "Tentang saya",
      body: "Saya mahasiswa S1 Informatika yang berfokus pada pengembangan aplikasi dan integrasi AI. Saya sudah membangun aplikasi full-stack dengan React, Express, dan MongoDB, serta aplikasi mobile dengan Flutter. Sekarang saya memperdalam Python dan cara memakai model AI di aplikasi nyata. Di luar coding, saya suka berenang.",
      experienceTitle: "Pengalaman",
      educationTitle: "Pendidikan",
      present: "sekarang",
    },
    projects: {
      kicker: "Zona senja",
      title: "Proyek",
      intro:
        "Aplikasi yang saya bangun: satu proyek keuangan berbasis AI, satu toko audio multiplatform, dan satu aplikasi manajemen toko.",
      featured: "Proyek utama",
      role: "Peran",
      status: "Status",
      stack: "Teknologi",
      detail: "Lihat detail",
      repo: "Repo",
      openRepo: "Buka repo",
    },
    skills: {
      kicker: "Zona gelap",
      title: "Keterampilan",
      intro: "Bahasa, framework, dan alat yang saya pakai untuk membangun aplikasi.",
      learningTitle: "Sedang dipelajari",
      learningNote: "Dipisahkan dari keterampilan utama karena masih dalam proses.",
    },
    github: {
      title: "Aktivitas GitHub",
      intro: "Repo publik terbaru dari GitHub saya, di luar tiga proyek di atas.",
      loading: "Memuat aktivitas GitHub…",
      error: "Aktivitas GitHub tidak bisa dimuat sekarang.",
      errorHint: "Kamu tetap bisa melihat repo terbaru langsung di profil GitHub.",
      empty: "Belum ada repo publik lain untuk ditampilkan.",
      noDescription: "Tanpa deskripsi.",
      updated: "Diperbarui",
      openProfile: "Buka profil GitHub",
      stars: "bintang",
    },
    contact: {
      kicker: "Dasar laut",
      title: "Kontak",
      body: "Terbuka untuk magang dan posisi junior di bidang AI dan pengembangan software.",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "CV",
      resumeAction: "Unduh CV (PDF)",
    },
    detail: {
      back: "Kembali ke Proyek",
      overview: "Ringkasan",
      features: "Fitur",
      tech: "Teknologi",
      status: "Status",
      role: "Peran",
      pendingTitle: "Detail teknis sedang diverifikasi",
      pendingBody:
        "Kontribusi dan teknologi proyek ini belum diverifikasi langsung di kode, jadi belum ditampilkan sebagai fakta. Ringkasan dan tautan repo tetap tersedia.",
      notFoundTitle: "Proyek tidak ditemukan",
      notFoundBody: "Tautan mungkin salah, atau proyek ini belum ditambahkan.",
      backHome: "Kembali ke beranda",
    },
    depth: {
      label: "Kedalaman",
      unit: "m",
      zones: ["Permukaan", "Zona cahaya", "Zona senja", "Zona gelap", "Dasar laut"],
    },
    footer: {
      built: "Dibangun dengan React dan Tailwind CSS.",
      rights: "Semua hak dilindungi.",
    },
  },

  en: {
    html: {
      skip: "Skip to content",
      navLabel: "Main navigation",
      homeLabel: "Back to top",
      languageLabel: "Choose language",
      themeToNight: "Switch to night mode",
      themeToDay: "Switch to day mode",
    },
    nav: {
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Portfolio",
      tagline: "Informatics student building full-stack applications and diving into AI.",
      availability: "Open to internships",
      ctaProjects: "View projects",
      ctaCv: "Download CV",
    },
    about: {
      kicker: "Sunlight zone",
      title: "About me",
      body: "I’m an Informatics undergraduate focused on application development and AI integration. I’ve built full-stack apps with React, Express, and MongoDB, and mobile apps with Flutter. Right now I’m deepening my Python skills and learning how to use AI models in real applications. Outside of coding, I enjoy swimming.",
      experienceTitle: "Experience",
      educationTitle: "Education",
      present: "present",
    },
    projects: {
      kicker: "Twilight zone",
      title: "Projects",
      intro:
        "Applications I’ve built: an AI-powered finance app, a multiplatform audio store, and a store management app.",
      featured: "Main project",
      role: "Role",
      status: "Status",
      stack: "Stack",
      detail: "View details",
      repo: "Repo",
      openRepo: "Open repo",
    },
    skills: {
      kicker: "Midnight zone",
      title: "Skills",
      intro: "Languages, frameworks, and tools I use to build applications.",
      learningTitle: "Currently learning",
      learningNote: "Kept separate from core skills because these are still in progress.",
    },
    github: {
      title: "GitHub activity",
      intro: "Recent public repositories from my GitHub, excluding the three projects above.",
      loading: "Loading GitHub activity…",
      error: "GitHub activity can’t be loaded right now.",
      errorHint: "You can still see the latest repositories on my GitHub profile.",
      empty: "No other public repositories to show yet.",
      noDescription: "No description.",
      updated: "Updated",
      openProfile: "Open GitHub profile",
      stars: "stars",
    },
    contact: {
      kicker: "Seafloor",
      title: "Contact",
      body: "Open to internships and junior roles in AI and software development.",
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "Resume",
      resumeAction: "Download CV (PDF)",
    },
    detail: {
      back: "Back to Projects",
      overview: "Overview",
      features: "Features",
      tech: "Tech",
      status: "Status",
      role: "Role",
      pendingTitle: "Technical details are being verified",
      pendingBody:
        "My contribution and the technology of this project haven’t been verified in the code yet, so they aren’t presented as fact. The summary and repository link are available.",
      notFoundTitle: "Project not found",
      notFoundBody: "The link may be wrong, or this project hasn’t been added yet.",
      backHome: "Back to home",
    },
    depth: {
      label: "Depth",
      unit: "m",
      zones: ["Surface", "Sunlight zone", "Twilight zone", "Midnight zone", "Seafloor"],
    },
    footer: {
      built: "Built with React and Tailwind CSS.",
      rights: "All rights reserved.",
    },
  },
};

/**
 * Proyek. `detail` hanya memuat fakta terverifikasi dari INFO-RICHARD.md.
 */
export const projects = [
  {
    slug: "lunance",
    name: "Lunance",
    featured: true,
    role: L("AI & Full-Stack Developer", "AI & Full-Stack Developer"),
    status: L(
      "AI Lokal IndoBERT + Flutter (v2 terverifikasi)",
      "Local IndoBERT AI + Flutter (v2 verified)",
    ),
    summary: L(
      "Aplikasi manajemen keuangan pribadi berbasis AI lokal (IndoBERT fine-tuned, tanpa API eksternal) dengan backend FastAPI, analitik ML, dan aplikasi mobile Flutter.",
      "A personal finance app powered by local fine-tuned IndoBERT AI (zero external APIs), built with a FastAPI backend, local ML analytics, and a Flutter mobile app.",
    ),
    repo: "https://github.com/Richard-ruin/lunance-app",
    tech: ["Python", "IndoBERT", "PyTorch", "FastAPI", "MongoDB", "Flutter", "scikit-learn"],
    detailPending: false,
    detail: {
      id: {
        overview:
          "Lunance v2 adalah aplikasi manajemen keuangan pribadi yang sepenuhnya berjalan dengan AI lokal berbasis indobenchmark/indobert-base-p1 (tanpa API eksternal). Dua model IndoBERT di-fine-tune secara lokal di GPU (FP16) untuk klasifikasi 10 intent (val accuracy 83,75%, macro F1 0,7964) dan 18 kategori keuangan (val accuracy 95,66%, macro F1 0,9476), meraih akurasi benchmark unseen 22/22 (100%) dengan latensi median 21,25 ms. Pipeline NLU tersebut dipadukan dengan backend FastAPI, MongoDB, analitik statsmodels/scikit-learn, dan aplikasi mobile Flutter Material 3 yang terverifikasi berjalan langsung di emulator Android Pixel 6.",
        features: [
          "Chat asisten keuangan lokal (Luna) berbasis IndoBERT NLU dengan kartu konfirmasi/batal transaksi & WebSocket real-time (backend/app/ml/indobert_engine.py, backend/app/services/luna_assistant.py)",
          "Klasifikasi 10 intent & 18 kategori 50/30/20 serta ekstraktor nominal/slang rupiah & tanggal Indonesia (backend/app/ml/taxonomy.py, backend/app/ml/entity_extractor.py)",
          "Pencarian semantik transaksi berbasis cosine similarity embedding IndoBERT (backend/app/services/finance_service.py)",
          "Dashboard saldo, arus kas, alokasi 50/30/20, Financial Health Score (0–100), dan target tabungan dengan grafik fl_chart (lunance/lib/screens/home/dashboard_screen.dart)",
          "Proyeksi pengeluaran time-series (statsmodels) dan deteksi anomali transaksi (scikit-learn IsolationForest) (backend/app/services/prediction_service.py)",
          "Ekspor laporan Excel (.xlsx via openpyxl), autentikasi Argon2id + PyJWT, dan aplikasi mobile Flutter Material 3 dengan tema gelap/terang (lunance/lib/)",
        ],
        tech: [
          {
            label: "AI & ML Lokal",
            items: [
              "IndoBERT (indobert-base-p1)",
              "PyTorch (CUDA FP16)",
              "HuggingFace Transformers",
              "scikit-learn",
              "statsmodels",
            ],
          },
          {
            label: "Backend & Data",
            items: ["Python", "FastAPI", "WebSocket", "MongoDB", "Argon2id & PyJWT", "openpyxl"],
          },
          {
            label: "Aplikasi Mobile",
            items: ["Flutter", "Dart", "Provider", "fl_chart", "Material 3"],
          },
        ],
      },
      en: {
        overview:
          "Lunance v2 is a personal finance application powered entirely by local AI using fine-tuned indobenchmark/indobert-base-p1 (zero external APIs). Two IndoBERT models were fine-tuned locally on GPU (FP16) for 10-class intent classification (83.75% val accuracy, 0.7964 macro F1) and 18-class financial categorisation (95.66% val accuracy, 0.9476 macro F1), achieving 22/22 (100%) on an unseen Indonesian benchmark at 21.25 ms median latency. The NLU pipeline connects to a FastAPI backend, MongoDB, statsmodels/scikit-learn analytics, and a Flutter Material 3 mobile app verified live on a Pixel 6 Android emulator.",
        features: [
          "Local AI finance chat (Luna) powered by IndoBERT NLU with transaction confirmation/cancel cards & real-time WebSocket (backend/app/ml/indobert_engine.py, backend/app/services/luna_assistant.py)",
          "10-intent & 18-category 50/30/20 classification plus Indonesian currency slang & date entity extraction (backend/app/ml/taxonomy.py, backend/app/ml/entity_extractor.py)",
          "Semantic transaction search via IndoBERT embedding cosine similarity (backend/app/services/finance_service.py)",
          "Financial dashboard with balance, cash flow, 50/30/20 breakdown, Financial Health Score (0–100), and savings goals using fl_chart (lunance/lib/screens/home/dashboard_screen.dart)",
          "Time-series expense forecasting (statsmodels) and spending anomaly detection (scikit-learn IsolationForest) (backend/app/services/prediction_service.py)",
          "Excel (.xlsx via openpyxl) export, Argon2id + PyJWT authentication, and Flutter Material 3 mobile app with light/dark themes (lunance/lib/)",
        ],
        tech: [
          {
            label: "Local AI & ML",
            items: [
              "IndoBERT (indobert-base-p1)",
              "PyTorch (CUDA FP16)",
              "HuggingFace Transformers",
              "scikit-learn",
              "statsmodels",
            ],
          },
          {
            label: "Backend & Data",
            items: ["Python", "FastAPI", "WebSocket", "MongoDB", "Argon2id & PyJWT", "openpyxl"],
          },
          {
            label: "Mobile App",
            items: ["Flutter", "Dart", "Provider", "fl_chart", "Material 3"],
          },
        ],
      },
    },
  },
  {
    slug: "auralist-store",
    name: "Auralist Store",
    featured: false,
    role: L("Full-stack developer", "Full-stack developer"),
    status: L("E-commerce multiplatform", "Multiplatform e-commerce"),
    summary: L(
      "E-commerce multiplatform untuk produk audio, dengan katalog produk, pembayaran, dan chat komunitas.",
      "A multiplatform e-commerce app for audio products, with a product catalogue, payments, and community chat.",
    ),
    repo: "https://github.com/Richard-ruin/auralist-store",
    tech: ["React.js", "Material-UI", "Tailwind CSS", "Express.js", "MongoDB", "Socket.IO"],
    detailPending: false,
    detail: {
      id: {
        overview:
          "Auralist Store adalah e-commerce multiplatform untuk produk audio. Antarmuka dibangun dengan React, Material-UI, dan Tailwind CSS; backend memakai Express.js dan MongoDB.",
        features: [
          "Manajemen produk",
          "Pembayaran",
          "Chat komunitas",
          "Chat bot",
          "Chat admin real-time dengan Socket.IO",
        ],
        tech: [
          { label: "Frontend", items: ["React.js", "Material-UI", "Tailwind CSS"] },
          { label: "Backend", items: ["Express.js", "MongoDB"] },
          { label: "Keamanan", items: ["JWT", "Middleware Helmet"] },
        ],
      },
      en: {
        overview:
          "Auralist Store is a multiplatform e-commerce app for audio products. The interface is built with React, Material-UI, and Tailwind CSS; the backend uses Express.js and MongoDB.",
        features: [
          "Product management",
          "Payments",
          "Community chat",
          "Chat bot",
          "Real-time admin chat with Socket.IO",
        ],
        tech: [
          { label: "Frontend", items: ["React.js", "Material-UI", "Tailwind CSS"] },
          { label: "Backend", items: ["Express.js", "MongoDB"] },
          { label: "Security", items: ["JWT", "Helmet middleware"] },
        ],
      },
    },
  },
  {
    slug: "toko-monika",
    name: "Toko Monika",
    featured: false,
    role: L("Flutter developer", "Flutter developer"),
    status: L("Aplikasi manajemen toko", "Store management app"),
    summary: L(
      "Aplikasi manajemen toko berbasis Flutter untuk kasir, transaksi, inventaris, dan statistik penjualan.",
      "A Flutter-based store management app for cashiering, transactions, inventory, and sales statistics.",
    ),
    repo: "https://github.com/Richard-ruin/toko-monika",
    tech: ["Flutter", "Dart", "Hive", "Firestore"],
    detailPending: false,
    detail: {
      id: {
        overview:
          "Toko Monika adalah aplikasi manajemen toko berbasis Flutter. Data disimpan offline di Hive dan disinkronkan ke Firestore untuk integrasi cloud secara real-time.",
        features: [
          "Kasir",
          "Pencatatan transaksi",
          "Inventaris",
          "Statistik penjualan",
          "Multi-bahasa",
          "Backup data",
          "Manajemen keanggotaan",
          "Pencetakan laporan",
          "Tema dinamis dengan skema warna yang dapat disesuaikan",
        ],
        tech: [
          { label: "Aplikasi", items: ["Flutter", "Dart"] },
          { label: "Data", items: ["Hive (offline)", "Firestore (cloud)"] },
        ],
      },
      en: {
        overview:
          "Toko Monika is a Flutter-based store management app. Data is stored offline in Hive and synced to Firestore for real-time cloud integration.",
        features: [
          "Cashier",
          "Transaction records",
          "Inventory",
          "Sales statistics",
          "Multi-language",
          "Data backup",
          "Membership management",
          "Report printing",
          "Dynamic theme with customisable colour schemes",
        ],
        tech: [
          { label: "App", items: ["Flutter", "Dart"] },
          { label: "Data", items: ["Hive (offline)", "Firestore (cloud)"] },
        ],
      },
    },
  },
];

export const experience = [
  {
    company: "Primalogic",
    role: L("Magang", "Internship"),
    period: L("Februari – April 2025", "February – April 2025"),
    points: [
      L(
        "Mengerjakan migrasi CodeIgniter 3 ke CodeIgniter 4 pada web CMS dapenBIIP.",
        "Worked on migrating CodeIgniter 3 to CodeIgniter 4 on the dapenBIIP CMS website.",
      ),
    ],
    // TODO: detail tambahan (modul, masalah teknis, hasil) belum diberikan Richard.
  },
];

export const education = [
  {
    school: "Universitas Logistik dan Bisnis Internasional",
    program: L("D3 Teknik Informatika", "Applied Bachelor of Informatics Engineering"),
    period: L("2022 – 2025", "2022 – 2025"),
  },
  {
    // TODO(KONFIRMASI): nama kampus S1 (CV menulis "AMIKOM").
    school: L("AMIKOM", "AMIKOM University"),
    program: L("S1 Informatika", "Bachelor of Informatics"),
    period: L("2026 – sekarang", "2026 – present"),
  },
  {
    school: "SMA Bintang Timur 1 Balige",
    program: L("Sekolah menengah atas", "Senior high school"),
    period: L("2019 – 2022", "2019 – 2022"),
  },
];

export const skillGroups = [
  {
    id: "languages",
    title: L("Bahasa", "Languages"),
    items: ["JavaScript", "Dart", "PHP", "Python"],
  },
  {
    id: "frontend",
    title: L("Frontend & mobile", "Frontend & mobile"),
    items: ["React", "Tailwind CSS", "Flutter"],
  },
  {
    id: "backend",
    title: L("Backend & database", "Backend & database"),
    items: ["Express", "MongoDB", "MySQL", "Hive", "Firestore"],
  },
  {
    id: "tools",
    title: L("Alat", "Tools"),
    items: ["Git", "GitHub"],
  },
];

export const learningSkills = {
  title: L("Sedang dipelajari", "Currently learning"),
  items: [
    L("Python untuk AI", "Python for AI"),
    L("Integrasi LLM API", "LLM API integration"),
    L("Dasar machine learning", "Machine learning fundamentals"),
  ],
};

/** Repo yang sudah tampil di section Proyek — tidak diulang di Aktivitas GitHub. */
export const shownProjectRepos = ["lunance-app", "auralist-store", "toko-monika"];

/**
 * Opsional: isi dengan nama repo (tanpa username) untuk memilih repo yang
 * ditampilkan di Aktivitas GitHub. Kosongkan untuk memakai repo terbaru otomatis.
 */
export const githubRepos = [];

export const links = {
  email: `mailto:${profile.email}`,
  github: profile.github,
  linkedin: profile.linkedin,
};
